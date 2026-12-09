// 여러 모달과 모바일 탐색 패널이 같은 문서 스크롤 잠금을 나눈다.
const locks = new Set<symbol>();
let previousOverflow = "";
let previousClass = false;

export function lockBodyScroll() {
  const token = Symbol();
  if (!locks.size) {
    previousOverflow = document.body.style.overflow;
    previousClass = document.body.classList.contains(
      "bx--body--with-modal-open",
    );
  }
  locks.add(token);
  document.body.style.overflow = "hidden";
  document.body.classList.add("bx--body--with-modal-open");
  return () => {
    if (!locks.delete(token) || locks.size) return;
    document.body.style.overflow = previousOverflow;
    document.body.classList.toggle("bx--body--with-modal-open", previousClass);
  };
}
