// 호출자의 CSS 문자열에서 원본 Content의 style directive가 소유하는 선언만 제거한다.
// 문자열·함수·주석 안의 세미콜론은 선언의 끝으로 취급하지 않는다.
export function contentCallerStyle(style: string | null | undefined) {
  const value = style ?? "";
  const declarations: string[] = [];
  let start = 0,
    quote = "",
    depth = 0,
    comment = false;
  function append(end: number) {
    const declaration = value.slice(start, end);
    const key = declaration
      .replace(/\/\*[^]*?\*\//g, "")
      .split(":")[0]
      .trim();
    if (key.toLowerCase() !== "margin-left" && key !== "--ccs-side-nav-width")
      declarations.push(declaration);
  }
  for (let index = 0; index < value.length; index++) {
    const character = value[index],
      next = value[index + 1];
    if (comment) {
      if (character === "*" && next === "/") {
        comment = false;
        index++;
      }
      continue;
    }
    if (quote) {
      if (character === "\\") index++;
      else if (character === quote) quote = "";
      continue;
    }
    if (character === "/" && next === "*") {
      comment = true;
      index++;
    } else if (character === '"' || character === "'") quote = character;
    else if (character === "(") depth++;
    else if (character === ")") depth--;
    else if (character === ";" && depth === 0) {
      append(index);
      start = index + 1;
    }
  }
  append(value.length);
  return declarations.filter((entry) => entry.trim()).join(";");
}
