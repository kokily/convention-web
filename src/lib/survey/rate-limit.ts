import "server-only";

// 같은 IP에서 짧은 시간에 너무 많이 제출하는 것을 막음 (서버 메모리, 서버 1대 기준)
const WINDOW = 10 * 60 * 1000; // 10분
const LIMIT = 3; // 10분에 3번까지
const hits = new Map<string, number[]>();

export function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);

  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return true;
  }

  recent.push(now);
  hits.set(ip, recent);

  // 오래된 기록 정리
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW)) hits.delete(key);
    }
  }
  return false;
}
