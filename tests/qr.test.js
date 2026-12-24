import assert from "node:assert/strict";
import test from "node:test";
import { parseQrPayload } from "../src/utils/qr.js";

test("extracts payment details from a UPI QR payload", () => {
  const result = parseQrPayload("upi://pay?pa=shop%40icici&pn=%20Shop&am=25");

  assert.equal(result.recipientId, "shop@icici");
  assert.equal(result.recipientName, " Shop");
  assert.equal(result.amount, "25");
});

test("keeps other readable QR values as local recipient details", () => {
  const result = parseQrPayload("https://.invalid/recipient");

  assert.equal(result.recipientType, "qr");
  assert.equal(result.recipientName, "QR recipient");
  assert.equal(result.recipientId, "https://.invalid/recipient");
});

test("rejects empty QR payloads clearly", () => {
  assert.throws(
    () => parseQrPayload("  "),
    /did not contain readable information/,
  );
});
