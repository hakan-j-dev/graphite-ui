import { motion, resolveDuration } from "@carbon/motion";

// Carbon 원본의 패널 전환을 본문에도 함께 적용합니다. 본문 동기화는 사용자가 요청한 변경입니다.
export function navigationMotion() {
  return {
    duration: resolveDuration("fast-02"),
    easing: motion("exit", "productive"),
  };
}
