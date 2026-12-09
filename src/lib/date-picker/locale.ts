// 공용 달력은 임의 locale의 월·연도 표시 순서만 확인하며 업무 시간대나 입력값은 바꾸지 않습니다.
export function isMonthBeforeYear(locale: string): boolean {
  const ORDER_PROBE_YEAR = 2000;
  const JANUARY = 0;
  const FIRST_DAY = 1;
  try {
    const parts = new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
    }).formatToParts(new Date(ORDER_PROBE_YEAR, JANUARY, FIRST_DAY));
    return (
      parts.findIndex((part) => part.type === "month") <
      parts.findIndex((part) => part.type === "year")
    );
  } catch {
    return true;
  }
}
