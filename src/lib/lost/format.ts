/** "2026-11-29" → "2026. 11. 29.(일)" */
export function formatFoundDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const day = "일월화수목금토"[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${y}. ${m}. ${d}.(${day})`;
}
