// 일부 입력기는 조합 종료 직후 isComposing을 내린 채 229를 보낸다.
const IME_COMMIT_KEY_CODE = 229;
export function isCompositionKey(event: KeyboardEvent) {
  return event.isComposing || event.keyCode === IME_COMMIT_KEY_CODE;
}
