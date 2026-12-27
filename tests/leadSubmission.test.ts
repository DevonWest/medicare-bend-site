import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test, type TestContext } from "node:test";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import type { LeadPayload } from "../lib/leads";

const require = createRequire(import.meta.url);
const receiptId = "sub_cc6053ffbd9bec793fdc999e";

function testEnv(t: TestContext, settings: Record<string, string>) {
  for (const [key, value] of Object.entries(settings)) {
    const old = process.env[key];
    t.after(() => {
      if (old === undefined) delete process.env[key];
      else process.env[key] = old;
    });
    process.env[key] = value;
  }
}

function mockServerOnlyModule() {
  const serverOnlyPath = require.resolve("server-only");
  require.cache[serverOnlyPath] = {
    exports: {},
    filename: serverOnlyPath,
    id: serverOnlyPath,
    loaded: true,
  } as never;
}

async function loadLeadModules() {
  mockServerOnlyModule();

  const [
    { handleLeadPost },
    { CRM_PUBLIC_FORM_SUBMISSION_PATH },
    { CRM_SYNC_STATUS },
    { submitLeadWithDeps },
    { submitCrmLeadForm, isCrmConfigured },
  ] = await Promise.all([
    import("../app/api/leads/route"),
    import("../lib/crmPaths"),
    import("../lib/leadConstants"),
    import("../lib/leads"),
    import("../lib/crm"),
  ]);

  return {
    CRM_PUBLIC_FORM_SUBMISSION_PATH,
    CRM_SYNC_STATUS,
    handleLeadPost,
    submitLeadWithDeps,
    submitCrmLeadForm,
    isCrmConfigured,
  };
}

function makeLeadPayload(): LeadPayload {
  return {
    fullName: "Jane Doe",
    email: "jane@example.com",
    phone: "541-555-0100",
    zip: "97701",
    message: "Please call me.",
    source: "contact",
    sourcePath: "/contact",
    referrer: "https://example.com/",
    utm: { source: "google", medium: "cpc" },
    clientSubmittedAt: "2026-05-01T03:18:00.000Z",
  };
}

function makeLeadRequest(body: LeadPayload | Record<string, unknown>): Request {
  return new Request("http://localhost/api/leads", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function createFakeFirestore(options: { addError?: Error; matches?: Record<string, unknown>[] } = {}) {
  const updates: Array<Record<string, unknown>> = [];
  const addedDocs: Array<Record<string, unknown>> = [];
  const ref = {
    id: "lead_123",
    async update(data: Record<string, unknown>) {
      updates.push(data);
    },
  };

  const emptyQuery = {
    where() {
      return emptyQuery;
    },
    async get() {
      return { docs: (options.matches ?? []).map(saved => ({ id: ref.id, ref, data: () => saved })) };
    },
  };

  const collection = {
    where() {
      return emptyQuery;
    },
    doc() { return ref; },
  };
  const transaction = {
    get: emptyQuery.get,
    update(_ref: typeof ref, data: Record<string, unknown>) { updates.push(data); },
    create(_ref: typeof ref, doc: Record<string, unknown>) {
      if (options.addError) throw options.addError;
      addedDocs.push(doc);
      return ref;
    },
  };

  return {
    db: {
      runTransaction: (run: (tx: typeof transaction) => unknown) => run(transaction),
      collection() {
        return collection;
      },
    },
    addedDocs,
    ref,
    updates,
  };
}

test("submitLeadWithDeps returns ok true and records failed CRM sync after Firestore save", async () => {
  const { CRM_PUBLIC_FORM_SUBMISSION_PATH, CRM_SYNC_STATUS, submitLeadWithDeps } = await loadLeadModules();
  const fakeFirestore = createFakeFirestore();

  const result = await submitLeadWithDeps(makeLeadPayload(), {
    submitCrmLeadForm: async () => ({
      ok: false,
      error: "Upstream CRM unavailable.",
      path: CRM_PUBLIC_FORM_SUBMISSION_PATH,
      status: 503,
    }),
    getFirestoreAdmin: () => fakeFirestore.db as never,
    now: () => Date.parse("2026-05-01T20:00:00.000Z"),
    useDevFallback: () => false,
  });

  assert.deepEqual(result, {
    ok: true,
    id: "lead_123",
    crmSyncStatus: CRM_SYNC_STATUS.failed,
  });
  assert.equal(fakeFirestore.addedDocs.length, 1);
  assert.equal(fakeFirestore.updates.length, 1);
  assert.equal(fakeFirestore.updates[0]?.crmSyncStatus, CRM_SYNC_STATUS.failed);
  assert.equal(fakeFirestore.updates[0]?.crmSyncErrorSafe, "Upstream CRM unavailable.");
  assert.equal(fakeFirestore.updates[0]?.crmResponseStatus, 503);
  assert.equal(fakeFirestore.updates[0]?.crmEndpointPath, CRM_PUBLIC_FORM_SUBMISSION_PATH);
  assert.equal(fakeFirestore.updates[0]?.crmContactId, null);
  assert.equal(fakeFirestore.updates[0]?.crmSyncedAt, null);
  assert.ok("crmSyncFailedAt" in (fakeFirestore.updates[0] ?? {}));
});

test("submitLeadWithDeps returns ok true and records synced CRM state after Firestore save", async () => {
  const { CRM_PUBLIC_FORM_SUBMISSION_PATH, CRM_SYNC_STATUS, submitLeadWithDeps } = await loadLeadModules();
  const fakeFirestore = createFakeFirestore();

  const result = await submitLeadWithDeps(makeLeadPayload(), {
    submitCrmLeadForm: async () => ({
      ok: true,
      submissionId: receiptId,
      contactId: "crm_456",
      path: CRM_PUBLIC_FORM_SUBMISSION_PATH,
      status: 201,
    }),
    getFirestoreAdmin: () => fakeFirestore.db as never,
    now: () => Date.parse("2026-05-01T20:00:00.000Z"),
    useDevFallback: () => false,
  });

  assert.deepEqual(result, {
    ok: true,
    id: "lead_123",
    crmSyncStatus: CRM_SYNC_STATUS.synced,
  });
  assert.equal(fakeFirestore.addedDocs.length, 1);
  assert.equal(fakeFirestore.updates.length, 1);
  assert.equal(fakeFirestore.updates[0]?.crmSyncStatus, CRM_SYNC_STATUS.synced);
  assert.equal(fakeFirestore.updates[0]?.crmSubmissionId, receiptId);
  assert.equal(fakeFirestore.updates[0]?.crmContactId, "crm_456");
  assert.equal(fakeFirestore.updates[0]?.crmSyncErrorSafe, null);
  assert.equal(fakeFirestore.updates[0]?.crmResponseStatus, 201);
  assert.equal(fakeFirestore.updates[0]?.crmEndpointPath, CRM_PUBLIC_FORM_SUBMISSION_PATH);
  assert.ok("crmSyncedAt" in (fakeFirestore.updates[0] ?? {}));
  assert.equal(fakeFirestore.updates[0]?.crmSyncFailedAt, null);
});

test("submitLeadWithDeps returns ok true when CRM submission throws after Firestore save", async () => {
  const { CRM_PUBLIC_FORM_SUBMISSION_PATH, CRM_SYNC_STATUS, submitLeadWithDeps } = await loadLeadModules();
  const fakeFirestore = createFakeFirestore();

  const result = await submitLeadWithDeps(makeLeadPayload(), {
    submitCrmLeadForm: async () => {
      throw new Error("CRM timeout");
    },
    getFirestoreAdmin: () => fakeFirestore.db as never,
    now: () => Date.parse("2026-05-01T20:00:00.000Z"),
    useDevFallback: () => false,
  });

  assert.deepEqual(result, {
    ok: true,
    id: "lead_123",
    crmSyncStatus: CRM_SYNC_STATUS.failed,
  });
  assert.equal(fakeFirestore.addedDocs.length, 1);
  assert.equal(fakeFirestore.updates.length, 1);
  assert.equal(fakeFirestore.updates[0]?.crmSyncStatus, CRM_SYNC_STATUS.failed);
  assert.equal(fakeFirestore.updates[0]?.crmEndpointPath, CRM_PUBLIC_FORM_SUBMISSION_PATH);
  assert.equal(fakeFirestore.updates[0]?.crmSyncErrorSafe, "CRM request failed after the lead was saved.");
});

test("POST returns 200 with ok true when CRM sync fails after Firestore save", async () => {
  const { CRM_SYNC_STATUS, handleLeadPost } = await loadLeadModules();
  const response = await handleLeadPost(makeLeadRequest(makeLeadPayload()), {
    submitLead: async () => ({
      ok: true,
      id: "lead_123",
      crmSyncStatus: CRM_SYNC_STATUS.failed,
    }),
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    ok: true,
    id: "lead_123",
    crmSyncStatus: CRM_SYNC_STATUS.failed,
  });
});

test("POST returns 400 when request validation fails", async () => {
  const { handleLeadPost } = await loadLeadModules();
  const response = await handleLeadPost(
    makeLeadRequest({
      fullName: "Jane Doe",
      email: "jane@example.com",
      phone: "541-555-0100",
      source: "contact",
    }),
  );

  assert.equal(response.status, 400);
  assert.equal((await response.json()).ok, false);
});

test("POST returns 200 with ok true when email notification fails after Firestore save", async () => {
  const { handleLeadPost } = await loadLeadModules();
  const response = await handleLeadPost(makeLeadRequest(makeLeadPayload()), {
    submitLead: async () => ({
      ok: true,
      id: "lead_123",
      emailStatus: "failed",
    }),
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    ok: true,
    id: "lead_123",
    emailStatus: "failed",
  });
});

test("POST returns 500 when Firestore save fails", async () => {
  const { handleLeadPost } = await loadLeadModules();
  const response = await handleLeadPost(makeLeadRequest(makeLeadPayload()), {
    submitLead: async () => ({
      ok: false,
      error: "We couldn't submit your request. Please call us at 541-555-0100.",
      errorType: "server",
    }),
  });

  assert.equal(response.status, 500);
  assert.equal((await response.json()).ok, false);
});

test("submitCrmLeadForm skips (not fails) when CRM is not configured", async () => {
  const { submitCrmLeadForm, isCrmConfigured } = await loadLeadModules();

  assert.equal(isCrmConfigured(), false);

  const result = await submitCrmLeadForm({
    fullName: "Jane Doe",
    email: "jane@example.com",
    phone: "541-555-0100",
    source: "contact",
  });

  assert.equal(result.ok, false);
  assert.equal(result.skipped, true);
});

test("submitLeadWithDeps marks CRM skipped (ok true) when CRM is not configured", async () => {
  const { CRM_SYNC_STATUS, submitLeadWithDeps } = await loadLeadModules();
  const fakeFirestore = createFakeFirestore();

  // No submitCrmLeadForm dep -> uses the real one, which is unconfigured in tests.
  const result = await submitLeadWithDeps(makeLeadPayload(), {
    getFirestoreAdmin: () => fakeFirestore.db as never,
    now: () => Date.parse("2026-05-01T20:00:00.000Z"),
    useDevFallback: () => false,
  });

  assert.deepEqual(result, {
    ok: true,
    id: "lead_123",
    crmSyncStatus: CRM_SYNC_STATUS.skipped,
  });
  assert.equal(fakeFirestore.addedDocs.length, 1);
  assert.equal(fakeFirestore.updates.length, 1);
  assert.equal(fakeFirestore.updates[0]?.crmSyncStatus, CRM_SYNC_STATUS.skipped);
  assert.equal(fakeFirestore.updates[0]?.crmSyncFailedAt, null);
  assert.equal(fakeFirestore.updates[0]?.crmSyncedAt, null);
  assert.equal(fakeFirestore.updates[0]?.crmContactId, null);
});

test("submitLeadWithDeps records CRM 404 as failed after Firestore save", async () => {
  const { CRM_PUBLIC_FORM_SUBMISSION_PATH, CRM_SYNC_STATUS, submitLeadWithDeps } = await loadLeadModules();
  const fakeFirestore = createFakeFirestore();

  const result = await submitLeadWithDeps(makeLeadPayload(), {
    submitCrmLeadForm: async () => ({
      ok: false,
      status: 404,
      path: CRM_PUBLIC_FORM_SUBMISSION_PATH,
      error: "Form not found.",
    }),
    getFirestoreAdmin: () => fakeFirestore.db as never,
    now: () => Date.parse("2026-05-01T20:00:00.000Z"),
    useDevFallback: () => false,
  });

  assert.deepEqual(result, {
    ok: true,
    id: "lead_123",
    crmSyncStatus: CRM_SYNC_STATUS.failed,
  });
  assert.equal(fakeFirestore.updates[0]?.crmSyncStatus, CRM_SYNC_STATUS.failed);
  assert.equal(fakeFirestore.updates[0]?.crmResponseStatus, 404);
});

test("POST returns 200 ok true with crmSyncStatus skipped when CRM is not configured", async () => {
  const { CRM_SYNC_STATUS, handleLeadPost } = await loadLeadModules();
  const response = await handleLeadPost(makeLeadRequest(makeLeadPayload()), {
    submitLead: async () => ({ ok: true, id: "lead_123", crmSyncStatus: CRM_SYNC_STATUS.skipped }),
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    ok: true,
    id: "lead_123",
    crmSyncStatus: CRM_SYNC_STATUS.skipped,
  });
});

test("POST coerces a non-allowlisted source to unknown and preserves valid Bend sources", async () => {
  const { handleLeadPost } = await loadLeadModules();
  const captured: string[] = [];
  const deps = {
    submitLead: async (payload: LeadPayload) => {
      captured.push(payload.source);
      return { ok: true, id: "lead_123" };
    },
  };

  await handleLeadPost(makeLeadRequest({ ...makeLeadPayload(), source: "medicare-spokane" }), deps);
  await handleLeadPost(makeLeadRequest({ ...makeLeadPayload(), source: "medicare-bend" }), deps);

  assert.deepEqual(captured, ["unknown", "medicare-bend"]);
});

test("distinct household requests, changed messages and corrections are never swallowed as retries", async () => {
  const { submitLeadWithDeps } = await loadLeadModules();
  const { buildLeadFirestoreDocument } = await import("../lib/leadFirestore");
  const original = makeLeadPayload();
  for (const update of [
    { fullName: "John Doe" }, { message: "Another request" }, { zip: "99203" },
    { email: "other@example.com" }, { phone: "5095550123" }, { sourcePath: "/medicare-faq" },
  ]) {
    const store = createFakeFirestore({ matches: [buildLeadFirestoreDocument(original, Date.now())] });
    const result = await submitLeadWithDeps({ ...original, ...update }, {
      getFirestoreAdmin: () => store.db as never,
      submitCrmLeadForm: async () => ({ ok: true, submissionId: receiptId }),
    });
    assert.equal(result.duplicate, undefined);
    assert.equal(store.addedDocs.length, 1);
  }
});

test("only an explicit success for this saved website receipt marks it synced", async (t) => {
  const { submitLeadWithDeps } = await loadLeadModules();
  testEnv(t, { CRM_API_BASE_URL: "https://test.invalid", CRM_API_KEY: "synthetic" });
  let response: Response;
  t.mock.method(globalThis, "fetch", async () => response);
  for (const body of [
    "html", { success: true }, { success: true, submissionId: " " },
    { success: true, submissionId: "sub_wrong" }, { success: false, submissionId: receiptId },
    { contactId: "crm_456" }, { success: "true", submissionId: receiptId },
    { success: true, submissionId: receiptId },
  ]) {
    const store = createFakeFirestore();
    response = new Response(typeof body === "string" ? body : JSON.stringify(body));
    const result = await submitLeadWithDeps(makeLeadPayload(), { getFirestoreAdmin: () => store.db as never });
    const accepted = typeof body === "object" && body.success === true && body.submissionId === receiptId;
    assert.equal(result.ok, true);
    assert.equal(result.crmSyncStatus, accepted ? "synced" : "failed");
    assert.equal(store.updates[0].crmSubmissionId, accepted ? receiptId : undefined);
  }
});

test("retries reuse a verified, original receipt and keep unrelated or uncertain records untouched", async (t) => {
  testEnv(t, { CRM_API_KEY: "synthetic" });
  const { submitLeadWithDeps } = await loadLeadModules();
  const first = createFakeFirestore();
  const payload: LeadPayload = { ...makeLeadPayload(), referrer: "https://example.com/test" };
  const now = Date.now();
  let input;
  await submitLeadWithDeps(payload, {
    getFirestoreAdmin: () => first.db as never,
    now: () => now,
    submitCrmLeadForm: async lead => {
      input = lead;
      return { ok: false, status: 503 };
    },
  });
  const doc = first.addedDocs[0];
  assert.equal(doc.crmPayloadVersion, 1);
  assert.equal(doc.crmIdempotencyKey, "bend-lead_123");
  assert.equal(doc.crmSubmissionId, null);
  assert.match(String(doc.crmPayloadFingerprint), /^[a-f0-9]{64}$/);
  assert.ok(doc.createdAt instanceof FieldValue);
  assert.ok(doc.submittedAt instanceof Timestamp);
  assert.equal(doc.submittedAt.toMillis(), now);
  const failed = { ...doc, ...first.updates[0] };
  for (const changed of [
    { crmPayloadVersion: undefined }, { crmPayloadFingerprint: null }, { crmIdempotencyKey: "other" },
    { crmSubmissionId: receiptId }, { crmSyncStatus: "synced" }, { crmSyncStatus: "pending" },
    { crmSyncStatus: "skipped" }, { referrer: "https://other.invalid/" }, {},
  ]) {
    const store = createFakeFirestore({ matches: [{ ...failed, ...changed }] });
    let retry;
    const result = await submitLeadWithDeps({
      ...payload, referrer: "https://later.invalid/", utm: { source: "bing" },
      clientSubmittedAt: new Date(now).toISOString(),
    }, {
      getFirestoreAdmin: () => store.db as never,
      submitCrmLeadForm: async lead => {
        retry = lead;
        return { ok: true, submissionId: receiptId };
      },
    });
    const eligible = Object.keys(changed).length === 0;
    assert.equal(result.duplicate, true);
    assert.equal(store.addedDocs.length, 0);
    assert.equal(store.updates.length, eligible ? 2 : 0);
    assert.deepEqual(retry, eligible ? input : undefined);
  }
});

test("server replay sends the identical body only for a verified backup and classifies failures", async (t) => {
  const { submitLeadWithDeps } = await loadLeadModules();
  const { replayWebsiteLead } = await import("../lib/agencyForgeReplay");
  const settings = {
    CRM_API_BASE_URL: "https://crm-prod-910764532297.us-west1.run.app",
    CRM_API_KEY: "synthetic",
    FIREBASE_PROJECT_ID: "site-fixture",
    NEXT_PUBLIC_SITE_ENV: "production",
    LEADS_COLLECTION: "website_leads",
  };
  testEnv(t, settings);
  const calls: RequestInit[] = [];
  let status = 503;
  let responseBody = "upstream text that must never be stored";
  t.mock.method(globalThis, "fetch", async (_url: unknown, options: RequestInit) => {
    calls.push(options);
    return new Response(responseBody, { status });
  });
  const store = createFakeFirestore();
  await submitLeadWithDeps({ ...makeLeadPayload(), referrer: "https://example.com/test" }, { getFirestoreAdmin: () => store.db as never });
  assert.equal(calls.length, 1);
  assert.equal(JSON.stringify(store.updates).includes(responseBody), false);
  assert.equal(JSON.parse(String(calls[0].body)).idempotencyKey, "bend-lead_123");
  const saved = Object.freeze({ ...store.addedDocs[0], ...store.updates[0], utm: { medium: "cpc", source: "google" } });
  for (const change of [
    { siteSource: "other.invalid" }, { siteEnv: "beta" }, { crmPayloadVersion: 2 }, { crmIdempotencyKey: "other" },
    { message: "edited" }, { fullName: "Updated Name" }, { source: "other" }, { phoneNorm: null },
    { crmSyncStatus: "synced" }, { crmSyncStatus: "skipped" }, { crmSubmissionId: receiptId },
    { clientSubmittedAt: "invalid" }, { submittedAtIso: "2026-01-01T00:00:00.000Z" }, { utm: { source: "bing" } },
  ]) {
    assert.deepEqual(await replayWebsiteLead("lead_123", { ...saved, ...change }), { status: "review" });
  }
  for (const [key, value] of Object.entries(settings)) {
    process.env[key] = key === "CRM_API_BASE_URL" ? "https://other.invalid" : key === "CRM_API_KEY" ? "rotated" : "other";
    assert.deepEqual(await replayWebsiteLead("lead_123", saved), { status: "review" });
    process.env[key] = value;
  }
  assert.equal(calls.length, 1);
  for (status of [503, 429, 404, 302, 200]) {
    assert.deepEqual(await replayWebsiteLead("lead_123", saved), {
      status: status === 429 || status === 503 ? "retry" : "review",
    });
  }
  responseBody = JSON.stringify({ success: true, submissionId: receiptId });
  assert.deepEqual(await replayWebsiteLead("lead_123", saved), { status: "accepted", submissionId: receiptId });
  assert.equal(calls.length, 7);
  for (const call of calls) {
    assert.equal(call.redirect, "manual");
    assert.equal(call.body, calls[0].body);
  }

  // Even a validly signed backup from a different CRM deployment cannot be replayed.
  process.env.CRM_API_BASE_URL = "https://other.invalid";
  const other = createFakeFirestore();
  await submitLeadWithDeps(makeLeadPayload(), {
    getFirestoreAdmin: () => other.db as never,
    submitCrmLeadForm: async () => ({ ok: false, status: 503 }),
  });
  assert.deepEqual(await replayWebsiteLead("lead_123", other.addedDocs[0]), { status: "review" });
  assert.equal(calls.length, 7);
});

test("a transaction retry delivers only the committed receipt", async () => {
  const { submitLeadWithDeps } = await loadLeadModules();
  const store = createFakeFirestore();
  const transact = store.db.runTransaction;
  let committed = false;
  let deliveries = 0;
  store.db.runTransaction = async run => {
    await transact(run);
    store.addedDocs.length = 0; // simulate an aborted attempt
    const result = await transact(run);
    committed = true;
    return result;
  };
  const result = await submitLeadWithDeps(makeLeadPayload(), {
    getFirestoreAdmin: () => store.db as never,
    submitCrmLeadForm: async () => {
      deliveries++;
      assert.equal(committed, true);
      return { ok: true, submissionId: receiptId };
    },
  });
  assert.equal(deliveries, 1);
  assert.equal(store.addedDocs.length, 1);
  assert.equal(result.crmSyncStatus, "synced");
});
