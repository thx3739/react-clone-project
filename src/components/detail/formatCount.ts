// 큰 수를 줄이는 함수
export function formatCoumnt(count: number) {
  // 1000보다 작으면 줄이지 않고 여기서 끝남
  if (count < 1000) return `${count}`;

  return `${Math.round(count / 100) / 10}k`;
}
