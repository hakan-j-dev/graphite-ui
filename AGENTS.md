# Graphite UI 작업 기준

Graphite UI(`graphite-ui`)는 IBM Carbon Design System 기반의 독립 Svelte 5 파생 패키지입니다. 런타임과 개발 자료를 함께 소유하며 상위 저장소·앱·업무 API·경로 별칭에 의존하지 않습니다.

- 소비자는 [설치 안내](README.md#설치)에 따라 GitHub Release 또는 로컬에서 만든 `.tgz`를 설치하고, 공개 export와 `graphite-ui check`, `graphite-ui/eslint`를 사용합니다.
- [개발 기준](docs/README.md), [기초 규격](docs/foundations.md), [이식 범위](docs/component-parity.md), 해당 컴포넌트 문서를 먼저 읽습니다.
- Carbon의 디자인·행동·접근성은 IBM Carbon 공식 웹의 해당 변형 지침·규격·접근성으로 판정합니다. 다른 구현·소비 앱·픽셀 비교는 판정 근거에서 제외합니다. 웹에 근거가 없거나 서로 충돌하면 검토한 범위와 결론을 기록합니다.
- 직접 관리하는 주석과 문서는 한글로 작성합니다. 외부 원본·라이선스는 수정하지 않으며 생성 파일은 생성기로 갱신합니다.
- 컴포넌트별 파일은 같은 군에 모으고 내부 import는 상대 경로를 사용합니다. 소비자의 업무 조합과 사용처 목록은 패키지에 넣지 않습니다.
- 변경 영향에 맞는 검사만 선택하며 범위는 [개발 기준의 검증](docs/README.md#검증)을 따릅니다. 단순 문서·주석·표시 문구 변경에 전체 `npm run format`과 `npm run verify`를 요구하지 않습니다.
- 화면 변경은 개발 기준의 실제 브라우저 검증을 수행합니다. CLI와 편집기 진단, 실제 기기 검증은 구분합니다.
- Storybook은 사용하지 않습니다.
