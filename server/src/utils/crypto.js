import crypto from "crypto";

const KEY_HEX = process.env.FIELD_ENCRYPTION_KEY || "";
const KEY = Buffer.from(KEY_HEX, "hex");
if (KEY.length !== 32) {
  console.warn("FIELD_ENCRYPTION_KEY missing or invalid length (32 bytes hex required). Journal encryption will fail.");
}

export function encrypt(plaintext) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", KEY, iv);
  const enc = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  const cipherText = Buffer.concat([enc, tag]).toString("base64");
  return { cipherText, iv: iv.toString("base64") };
}

export function decrypt(cipherText, ivB64) {
  const iv = Buffer.from(ivB64, "base64");
  const buf = Buffer.from(cipherText, "base64");
  const data = buf.slice(0, buf.length - 16);
  const tag = buf.slice(buf.length - 16);
  const decipher = crypto.createDecipheriv("aes-256-gcm", KEY, iv);
  decipher.setAuthTag(tag);
  const dec = Buffer.concat([decipher.update(data), decipher.final()]);
  return dec.toString("utf8");
}