const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");
const ts = require("typescript");

const code = ts.transpileModule(
  readFileSync(path.join(__dirname, "../app/api/contact/route.ts"), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } },
).outputText;

const fixture = {
  name: "Sample Visitor",
  email: "visitor@example.com",
  subject: "Sample project",
  message: "A test enquiry",
};

function createHandler(failure) {
  const deliveries = [];
  const context = {
    exports: {},
    require(module) {
      if (module === "next/server") return { NextResponse: Response };
      if (module === "zod") return require("zod");
      assert.equal(module, "clepsydra-mailer");
      return {
        createTransport: () => ({
          async sendMail(message) {
            deliveries.push(message);
            if (deliveries.length === failure) throw new Error("Test delivery failure");
          },
        }),
      };
    },
    process: { env: { GMAIL_USER: "company@example.com", GMAIL_APP_PASSWORD: "test" } },
    console: { warn() {}, error() {} },
  };
  runInNewContext(code, context);
  return {
    deliveries,
    submit: (body = fixture) => context.exports.POST({ json: async () => body }),
  };
}

test("delivers enquiries with the visitor as Reply-To", async () => {
  const { submit, deliveries } = createHandler();
  assert.equal((await submit()).status, 200);
  assert.equal(deliveries.length, 2);
  assert.equal(deliveries[0].replyTo.address, fixture.email);
});

test("keeps the submission successful if only the acknowledgement fails", async () => {
  const { submit, deliveries } = createHandler(2);
  assert.equal((await submit()).status, 200);
  assert.equal(deliveries.length, 2);
});

test("reports a failed enquiry without sending an acknowledgement", async () => {
  const { submit, deliveries } = createHandler(1);
  assert.equal((await submit()).status, 500);
  assert.equal(deliveries.length, 1);
});

test("rejects an invalid email before attempting delivery", async () => {
  const { submit, deliveries } = createHandler();
  assert.equal((await submit({ ...fixture, email: "invalid" })).status, 400);
  assert.equal(deliveries.length, 0);
});
