export const passwordRequirement = "Use at least 12 characters (up to 72)."

export function validPassword(password: string) {
  return typeof password === "string" && password.length >= 12 && new TextEncoder().encode(password).length <= 72
}
