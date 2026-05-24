export function formatTimeElapsed(timeElapsed: number): string {
  const minutes = Math.floor(timeElapsed / 60);
  const seconds = timeElapsed % 60;

  const minutesStr = minutes < 10 ? `0${minutes}` : `${minutes}`;
  const secondsStr = seconds < 10 ? `0${seconds}` : `${seconds}`;

  return `${minutesStr}:${secondsStr}`;
}
