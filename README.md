# Graphite UI

Graphite UI(`graphite-ui`)는 IBM Carbon Design System을 기반으로 한 Apache-2.0 오픈소스 파생 패키지입니다. 독립적인 Svelte 5 컴포넌트, CSS와 검사 도구를 제공합니다.

## 설치

[GitHub Releases](https://github.com/hakan-j-dev/graphite-ui/releases)에서 원하는 버전의 `.tgz`를 내려받거나 자산 URL을 복사합니다. 로컬 소스에서 설치하려면 이 저장소에서 의존성을 설치한 뒤 `npm pack`으로 같은 형식의 파일을 만듭니다. 아래 명령 중 하나를 사용하는 앱 디렉터리에서 실행합니다.

```sh
npm install '<GitHub Release의 .tgz 자산 URL>'
npm install /경로/graphite-ui-0.1.0.tgz
```

## 사용

```svelte
<script lang="ts">
  import { Button, TextInput } from "graphite-ui";
  import "graphite-ui/styles.css";

  let value = $state("");
</script>

<TextInput labelText="이름" bind:value />
<Button layout="inline" onclick={() => console.log(value)}>확인</Button>
```

`styles.css`는 토큰, 컴포넌트 유틸리티와 Tailwind 기본 reset을 포함한 완성 CSS입니다. 소비자에게 Tailwind 설치나 소스 탐색 설정을 요구하지 않습니다. reset과 유틸리티는 전역에 적용되므로 앱에서 한 번 불러옵니다. 기본 글꼴의 첫 후보는 IBM Plex Sans입니다. 패키지에 웹폰트 파일은 포함하지 않습니다. 설치하거나 불러오지 않으면 다음 후보로 표시합니다. 앱에서 `--font-family-sans`로 글꼴을 바꿀 수 있습니다. 테마는 루트의 `data-theme`으로 지정합니다.

Tailwind 4를 쓰는 앱은 완성 CSS 대신 `@import "graphite-ui/theme.css";`와 설치한 패키지의 `dist` 디렉터리를 가리키는 `@source`를 사용합니다. 앱과 패키지의 유틸리티를 한 번에 생성하며, 기초 CSS와 reset도 중복되지 않습니다. 컴포넌트는 루트 named export 또는 `graphite-ui/Button.svelte`처럼 가져옵니다. 개별 컴포넌트의 타입과 공용 함수는 해당 하위 경로에서 내보냅니다.

아이콘은 `graphite-ui/icons/Add.js`, 모션은 `graphite-ui/motion.js`, 픽토그램은 `graphite-ui/pictograms/calendar.svg`에서 가져옵니다.

## 소비자 검사

설치한 CLI는 `npm exec -- graphite-ui check`로 실행합니다. ESLint 설정에서는 `graphite-ui/eslint`를 플러그인으로 불러와 `layout-spacing`·`component-width`·`form-width` 규칙을 사용할 수 있습니다. 두 검사 도구를 사용하는 앱은 패키지의 선택적 개발 peer 의존성을 설치합니다.

## 패키지 개발

`src/lib/`는 컴포넌트군별 본체, 하위 컴포넌트, Skeleton, 타입과 상태를 관리합니다. 여러 군이 공유하는 내부 보조 기능은 `internal/`에 둡니다. 원본과 생성 환경은 `references/`에 있으며 저작권과 라이선스는 `NOTICE`와 `LICENSE`에 있습니다.

```sh
npm install
npm run setup
npm run format
npm run verify
npm run preview
```

`setup`은 버전을 고정한 비교 원본을 설치하고 `export:tokens`는 기초 CSS·모션 계약·픽토그램을 생성합니다. `verify`는 포맷, 생성물 재현성, 공개 API, lint, 상태·SSR 테스트, 타입과 빌드를 확인합니다. `npm run verify:release`는 tarball 소비자 설치와 [브라우저 조작 검사](docs/README.md#검증)도 실행합니다. 별도의 고정 구현 비교는 미리보기를 끄고 `npm run test:carbon`을 사용합니다. `npm run test:browser -- <이름>`은 실행 중인 독립 미리보기에서 컴포넌트를 조작합니다. `npm run test:consumer -- --browser`는 tarball을 설치한 일반 Svelte 앱을 Chromium과 WebKit에서 확인합니다.

`npm run test:sveltekit -- --project /대상/앱 --browser`는 대상 SvelteKit 앱의 npm lockfile과 Vite·TypeScript 설정을 읽어 임시 앱에서 설치·타입·빌드·SSR·브라우저 호환성을 확인합니다. 대상 앱의 파일이나 설치 상태는 변경하지 않습니다.

개발과 원본 갱신 기준은 [패키지 문서](docs/README.md)를 따릅니다.
