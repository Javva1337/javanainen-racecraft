import { afterEach, expect, test, vi } from "vitest";
import { POST } from "./route";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
const submit = (subject: string, email = "test@example.org") =>
  POST(
    new Request("http://localhost/api/kontakt", {
      method: "POST",
      body: JSON.stringify({ name: "Test", email, subject, message: "Test message" }),
    }),
  );

test("editable subject is included in the outgoing mail without line breaks", async () => {
  const send = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
  vi.stubGlobal("fetch", send);
  vi.stubEnv("RESEND_API_KEY", "test");
  expect((await submit("VM 2026\r\nVandel")).status).toBe(200);
  expect(JSON.parse(send.mock.calls[0][1].body).subject).toBe("VM 2026 Vandel");
});
test("invalid address and unconfigured server do not send", async () => {
  const send = vi.fn();
  vi.stubGlobal("fetch", send);
  vi.stubEnv("RESEND_API_KEY", "");
  expect((await submit("VM", "invalid")).status).toBe(400);
  expect((await submit("VM")).status).toBe(503);
  expect(send).not.toHaveBeenCalled();
});
