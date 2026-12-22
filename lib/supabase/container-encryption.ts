import "server-only"
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto"
import { parseSavedSlips } from "@/lib/saved-container-data"
import type { PaperSlip } from "@/components/container-exercise/container-state"

function encryptionKey() {
  const key = process.env.CONTAINER_ENCRYPTION_KEY
  if (!key || !/^[a-f0-9]{64}$/i.test(key)) throw new Error("Saved container encryption is not configured.")
  return Buffer.from(key, "hex")
}

export function containerEncryptionAvailable() {
  return /^[a-f0-9]{64}$/i.test(process.env.CONTAINER_ENCRYPTION_KEY ?? "")
}

function associatedData(ownerId: string, containerId: string, revision: number) {
  return Buffer.from(`psypalette:container:v1:${ownerId}:${containerId}:${revision}`)
}

export function encryptContainer(slips: PaperSlip[], ownerId: string, containerId: string, revision: number) {
  const iv = randomBytes(12)
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(), iv)
  cipher.setAAD(associatedData(ownerId, containerId, revision))
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(slips), "utf8"), cipher.final()])
  return ["v1", iv.toString("base64url"), cipher.getAuthTag().toString("base64url"), ciphertext.toString("base64url")].join(".")
}

export function decryptContainer(payload: string, ownerId: string, containerId: string, revision: number) {
  const [version, encodedIv, encodedTag, encodedContent, extra] = payload.split(".")
  if (version !== "v1" || !encodedIv || !encodedTag || !encodedContent || extra || payload.length > 160000) throw new Error("Invalid saved container.")
  const iv = Buffer.from(encodedIv, "base64url")
  const tag = Buffer.from(encodedTag, "base64url")
  if (iv.length !== 12 || tag.length !== 16) throw new Error("Invalid saved container.")
  const decipher = createDecipheriv("aes-256-gcm", encryptionKey(), iv)
  decipher.setAAD(associatedData(ownerId, containerId, revision))
  decipher.setAuthTag(tag)
  const plaintext = Buffer.concat([decipher.update(Buffer.from(encodedContent, "base64url")), decipher.final()]).toString("utf8")
  const slips = parseSavedSlips(JSON.parse(plaintext))
  if (!slips) throw new Error("Invalid saved container.")
  return slips
}
