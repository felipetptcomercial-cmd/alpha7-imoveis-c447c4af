const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function genRefCode(): string {
  let value = "";
  const numbers = new Uint32Array(4);
  crypto.getRandomValues(numbers);
  for (const number of numbers) value += ALPHA[number % ALPHA.length];
  return `A7-${value}`;
}
