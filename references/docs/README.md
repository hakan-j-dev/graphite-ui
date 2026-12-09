# Carbon 문서 보관 현황

Carbon 공식 문서의 한국어 번역과 보관 원문을 모은다. 작업과 갱신은 [Carbon 확인과 적용](../../docs/README.md#carbon-확인과-적용)을 따른다.

## 보관한 문서

| 영역                                               | 본문 문서 수 | 구성                                         |
| -------------------------------------------------- | -----------: | -------------------------------------------- |
| [Foundations](foundations/README.md)               |           28 | 기초 지침과 영역별 탭 목차                   |
| [Patterns](patterns/overview.md)                   |           18 | 개요와 업무 화면 패턴                        |
| [Components](components/README.md)                 |          127 | 컴포넌트 42개의 사용 지침·사양·접근성과 개요 |
| [Data visualization](data-visualization/README.md) |           10 | 차트·팔레트·축·범례·대시보드                 |
| 합계                                               |          183 | 목차와 범위 안내는 본문 수에서 제외          |

각 번역의 공식 원문 주소, 원문 갱신일(제공되는 경우), 번역 기준일은 문서 첫머리에 기록한다. 실제 사용하는 컴포넌트의 기준은 [프로젝트 컴포넌트 문서](../../docs/components/README.md)를 따른다.

## 문서 관리 범위

기존 번역의 제외 항목은 앞으로도 문서 수집·갱신 대상에서 제외한다. 사용자가 명시적으로 범위를 바꾸기 전에는 추가 수집·번역·보완·재검증하지 않으며, 누락이나 미완료 작업으로 등록하지 않는다.

제외 항목은 [Foundations](foundations/README.md#제외한-범위), [Components](components/README.md#제외한-범위), [Data visualization](data-visualization/README.md#제외한-범위)에 짧게 기록한다. 기존 링크와 보관 원문은 유지한다.

## 출처와 확인 범위

- 번역 기준일은 Foundations와 Patterns가 2026-10-22, Components와 Data visualization이 2026-10-24다. 기준일 이후 변경은 해당 공식 페이지에서 직접 확인한다.
- 공식 Foundation HTML 원문 28개는 [upstream/](upstream/README.md)에 보관한다. 2026-10-24 수집 당시의 URL, 파일 크기와 SHA-256은 [원문 출처 목록](upstream/manifest.json)에 있다.
- Carbon 원문 저작권과 [Apache License 2.0](LICENSE-carbon-website)을 함께 보관한다. 원문 HTML과 라이선스는 직접 편집하거나 자동 포맷하지 않는다.
- 설치 패키지의 버전과 원본 출처는 [독립 참고 환경](../carbon-reference/README.md), 앱의 적용 상태는 [디자인 시스템](../../docs/README.md)에서 관리한다.
