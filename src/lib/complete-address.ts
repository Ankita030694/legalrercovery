/**
 * Lender sheets keep the pincode and state in their own columns, so the address text may lack them.
 * Appends whichever of the two is missing, and never repeats one the address already has.
 */
export function completeAddress(address: unknown, state: unknown, pincode: unknown): string {
  const text = typeof address === "string" ? address.trim().replace(/[,\s]+$/, "") : "";
  if (!text) return "";

  const stateText = typeof state === "string" ? state.trim() : "";
  const pin = String(pincode ?? "").replace(/\D/g, "");
  const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

  let result = text;
  if (stateText && !normalise(result).includes(normalise(stateText))) {
    result = `${result}, ${stateText}`;
  }
  if (pin.length === 6 && !result.replace(/\D/g, "").includes(pin)) {
    result = `${result} ${pin}`;
  }
  return result;
}
