import { relative } from "node:path";

// 검사 규칙의 기준 경로와 소스 목록의 키는 운영체제에 관계없이 슬래시로 비교한다.
export function sourcePath(base, file) {
  return relative(base, file).replaceAll("\\", "/");
}
