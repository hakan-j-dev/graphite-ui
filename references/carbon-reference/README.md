# Carbon 원본 참고 환경

Carbon v11의 배포 원본과 기초 토큰을 검토하는 독립 npm 환경이다. 이 폴더는 루트 npm workspace에 포함하지 않으며, 자체 `package-lock.json`과 `node_modules/`를 사용한다. 고정한 `carbon-components-svelte`는 독립 비교 화면과 검사의 참고 원본이며 앱 실행 코드에서 직접 import하지 않는다.

기초 패키지 확인일은 2026-10-24이며 Svelte 원본은 2026-10-28에 추가했다. 다음 버전은 이 폴더의 `package.json`과 `package-lock.json`에 고정한다. 최신 버전을 자동으로 따라가지 않는다.

| 패키지                     | 고정 버전 | 참고 범위                                        |
| -------------------------- | --------- | ------------------------------------------------ |
| `carbon-components-svelte` | 0.113.1   | 전체 공개 Svelte API·타입·동작과 Svelte 전용 CSS |
| `@carbon/styles`           | 1.118.0   | Carbon v11 스타일, 상태와 컴포넌트 SCSS          |
| `@carbon/themes`           | 11.84.0   | white, g10, g90, g100 테마와 버튼 색상           |
| `@carbon/type`             | 11.70.0   | 고정 글자와 유동 글자 스타일, 글꼴 계열과 굵기   |
| `@carbon/layout`           | 11.62.0   | 간격, 크기, 컨테이너, 아이콘과 breakpoint        |
| `@carbon/grid`             | 11.65.0   | 열 수, gutter와 breakpoint의 SCSS 기본값         |

## 설치와 검사

저장소 루트에서 실행한다. 설치에는 인터넷 또는 npm 캐시가 필요하며, 설치 후 검사는 로컬 파일만 읽는다.

```sh
npm --prefix references/carbon-reference ci
npm --prefix references/carbon-reference run check
```

`.npmrc`의 `workspaces=false`, `save-exact=true`, `ignore-scripts=true`는 workspace 결합, 느슨한 버전 저장, 패키지 설치 스크립트 실행을 막는다. 패키지에서 제공하는 telemetry 설치 스크립트도 실행하지 않는다. npm은 `ci` 과정에서 내려받은 배포 파일을 lock의 integrity와 대조한다.

`check`는 다음 세 검사를 실행한다.

1. `check:packages`: 선언 버전, lock 버전, 실제 설치 패키지 버전을 대조한다. 루트 lock과 npm 설치 lock의 배포 주소 및 SHA-512 integrity 일치, 공식 npm 배포 주소, 원본 저장소와 커밋, 보존한 Apache-2.0 라이선스도 확인한다. 이 검사는 설치된 모든 파일의 바이트가 npm 배포 파일과 같은지 재검증하는 명령은 아니다. 배포 파일의 integrity를 다시 검증하며 복원하려면 `ci`를 실행한다.
2. `check:tokens`: `node export-tokens.mjs --check`로 현재 원본에서 다시 계산한 값과 저장된 기준값을 비교한다. 누락이나 값 변경은 실패하며, JSON 공백과 객체 키 순서만 다른 경우는 통과한다.
3. `test`: 기준값 변조와 누락, 패키지 버전 및 integrity 불일치, 해석할 수 없는 Grid 원본 변경을 잡는 회귀 검사를 실행한다.

## 토큰 기준값

```sh
npm --prefix references/carbon-reference run export:tokens
```

위 명령은 이 폴더의 [carbon-tokens.json](carbon-tokens.json)과 [src/styles/](../../src/styles/)의 `colors.css`, `type.css`, `foundations.css`를 함께 생성한다. 앱은 생성 CSS 세 개를 실제로 연결하며 JSON은 출처와 원본 값 기록으로만 쓴다. `check:tokens`는 JSON과 CSS를 모두 다시 계산해 일치 여부를 검사한다.

| 구역                                     | 기록 내용                                                                      |
| ---------------------------------------- | ------------------------------------------------------------------------------ |
| `sources`                                | 6개 원본 패키지의 버전, 커밋 고정 URL, npm 배포 주소와 integrity, 라이선스     |
| `generation`                             | 생성 명령, lock 파일 SHA-256, 런타임 생성 파일과 적용 상태                     |
| `themes.values`                          | 테마별 234개 색상, 15개 버튼 색상, `colorScheme`                               |
| `typography.fixed`                       | 원본 `styles` 중 `breakpoints`가 없는 36개 스타일                              |
| `typography.fluid`                       | 원본 `styles` 중 `breakpoints`가 있는 22개 스타일과 각 전환점 값               |
| `typography.fontFamilies`, `fontWeights` | 원본 글꼴 계열과 굵기                                                          |
| `typography.components`                  | UI shell과 각 부품 SCSS에서 읽은 고유 글자 규격과 원본 경로                    |
| `componentStyles`                        | 원본 숨김·그림자·모션·고유 치수·선택적 속성·전환점과 해당 경로                 |
| `layout`                                 | 간격, 유동 간격, 크기, 컨테이너, 아이콘, 기본 글자 크기, mini unit, breakpoint |
| `grid`                                   | SCSS의 기본 열 수, gutter, condensed gutter, breakpoint                        |

고정/유동 분류는 원본 데이터 구조에 따른다. 원본에 남아 있는 이전 스타일 명칭도 포함하며, 모든 이름을 모든 소비자의 글자 역할로 쓰겠다는 뜻은 아니다. 유동 글자 스타일은 화면 폭에 따라 달라지는 글자 규칙이고 현장용 큰 글씨 설정과 같은 개념이 아니다. 소비자는 업무 목적에 맞는 역할과 크기를 선택한다.

`@carbon/grid`에는 JavaScript 진입점이 없으므로 `scss/_config.scss`의 기본 설정을 읽는다. 원본 형식이 달라지면 추측하지 않고 실패하며, 추출된 breakpoint는 `@carbon/layout`의 JavaScript 값과 같아야 한다. 생성 CSS는 이 전환점과 열 수를 제공하며 앱의 모바일 배치는 672px, 상시 메뉴는 1056px에서 전환한다.

## 원본과 라이선스

원본은 `node_modules/@carbon/<패키지>/`와 `node_modules/carbon-components-svelte/`에서 읽는다. Svelte 배포 package.json에는 gitHead가 없어, 공식 npm의 해당 버전 metadata에서 확인한 커밋을 [svelte-source.json](svelte-source.json)에 기록했다. 설치 버전·npm integrity·공식 저장소 주소·원본 라이선스를 함께 대조한다. 배포본의 `README.md`, `scss/`, `lib/`, `LICENSE`를 그대로 사용하므로 별도의 대량 원본 복사본은 만들지 않는다. 각 패키지의 정확한 커밋 링크는 기준값의 `sources`에 남긴다.

앱 쉘의 상태·이벤트를 대조한 React 코드와 공식 예시는 [ui-shell-sources.json](ui-shell-sources.json)에 원본 URL, 기준 커밋과 Git blob SHA를 기록한다. 코드 사본은 보관하지 않으며 필요할 때 고정 URL에서 확인한다. 이 파일의 React 1.119.0과 styles 1.118.0은 같은 커밋의 패키지 표기다. 구현의 선택과 요청한 예외는 [앱 쉘 점검](../../docs/components/ui-shell-audit.md)에 기록한다.

Carbon 원본의 저작권은 IBM Corp.에 있으며 Apache-2.0으로 배포된다. 5개 패키지에 들어 있는 동일한 원본 LICENSE를 [licenses/Apache-2.0.txt](licenses/Apache-2.0.txt)에 내용 변경 없이 보존했다. Svelte 배포본의 LICENSE는 형식과 저작권 고지가 달라 [별도 원본](licenses/carbon-components-svelte-Apache-2.0.txt)으로 보존했다. 생성 JSON과 CSS는 원본 토큰을 추출하고 역할과 유틸리티로 연결한 파생 자료이며 토큰 값은 바꾸지 않는다. 유동 글자 계산은 `@carbon/type`의 공식 `fluid` 함수를 사용한다. 원본 코드나 글꼴을 앱으로 옮길 때는 해당 파일의 라이선스와 고지 사항을 별도로 확인한다.

공식 설명은 [Carbon 저장소](https://github.com/carbon-design-system/carbon), [Themes 패키지](https://github.com/carbon-design-system/carbon/tree/main/packages/themes), [Type 패키지](https://github.com/carbon-design-system/carbon/tree/main/packages/type), [2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)를 참고한다. 온라인 최신 설명과 이 폴더의 고정 패키지가 다르면 고정 버전의 실제 원본을 기준값으로 삼고 차이는 별도로 기록한다.

Tabs·FileUploader·Portal·Tooltip 계열의 고유 치수는 각 `*-rules.mjs`가 고정 SCSS와 Svelte CSS에서 추출한다. v11에 없는 이전 상호작용 Tooltip과 Svelte 포털 caret의 계산은 해당 고정 CSS와 함께 유지하며, 일반 Toggletip의 글자·색상·상태는 v11을 적용한다. 원본 값과 파싱 구조의 변경은 `tests/component-rules.test.mjs`에서 검출한다.

TextInput·Toggle·Checkbox·RadioButton·CopyButton·CodeSnippet의 고유 치수와 복사 버튼 글자 규격도 같은 방식으로 추출한다. `tests/input-choice-copy-rules.test.mjs`는 해당 원본 형식과 생성값을 대조하며, 런타임 생성기는 중첩 객체처럼 CSS 속성값이 아닌 추출 결과를 거부한다.
