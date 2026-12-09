// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 복사와 코드 표시 부품의 공통 척도 밖 규격만 고정 원본에서 추출한다.
function block(source, selector) {
  const body = source.split(`${selector} {`)[1]?.split("}")[0];
  if (!body) throw new Error(`Copy 원본 선택자가 바뀌었습니다: ${selector}`);
  return body;
}

function rem(source, property) {
  const match = source.match(
    new RegExp(
      `(?:^|\\n)\\s*${property}:\\s*convert\\.to-rem\\(([\\d.]+)px\\);`,
    ),
  );
  if (!match) throw new Error(`Copy 원본 치수가 바뀌었습니다: ${property}`);
  return `${Number(match[1]) / 16}rem`;
}

export function extractCopyRules(snippet, mixins) {
  return {
    "--cds-code-snippet-max-inline-size": rem(mixins, "max-inline-size"),
    "--cds-code-snippet-skeleton-multi-height": rem(
      block(snippet, ".#{$prefix}--snippet--multi.#{$prefix}--skeleton"),
      "block-size",
    ),
    "--cds-code-snippet-skeleton-single-height": rem(
      block(snippet, ".#{$prefix}--snippet--single.#{$prefix}--skeleton"),
      "block-size",
    ),
  };
}

export function extractCopyTypography(source, reset) {
  const value = block(source, ".#{$prefix}--copy").match(
    /font-size:\s*(0);/,
  )?.[1];
  if (value === undefined)
    throw new Error("Copy 글자 숨김 원본이 바뀌었습니다.");
  return { ...reset, fontSize: value };
}
