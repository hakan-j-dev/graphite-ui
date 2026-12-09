# Carbon 참고 자료

이 패키지의 Carbon v11 적용에 사용하는 원본 패키지와 문서를 보관한다. 문서 수집 기준일은 2026-10-24다. 앱에 연결한 Foundation과 남은 컴포넌트 작업은 [디자인 시스템](../docs/README.md)과 [적용 현황](../docs/migration.md)에서 확인한다.

| 위치                                                          | 용도                                                      |
| ------------------------------------------------------------- | --------------------------------------------------------- |
| [carbon-reference/](carbon-reference/README.md)               | 버전을 고정한 Foundation 패키지, 원본 검사와 생성 도구    |
| [pictograms/](pictograms/README.md)                           | 빈 상태 픽토그램 원본 세 개, 라이선스와 앱 자산 생성 도구 |
| [docs/](docs/README.md)                                       | 전체 문서 목록, 출처와 관리 범위                          |
| [docs/foundations/](docs/foundations/README.md)               | Foundation의 한국어 지침과 탭 목차                        |
| [docs/patterns/](docs/patterns/overview.md)                   | 폼, 대화상자, 상태와 탐색의 한국어 패턴 지침              |
| [docs/components/](docs/components/README.md)                 | 컴포넌트 42개의 사용 지침·사양·접근성과 개요              |
| [docs/data-visualization/](docs/data-visualization/README.md) | 차트·팔레트·축·범례·대시보드의 한국어 본문 10개           |
| [docs/upstream/](docs/upstream/README.md)                     | 확인일과 출처를 기록한 공식 Foundation HTML 원문 28개     |
| [프로젝트 UI 기준](../docs/foundations.md)                    | 현재 화면의 적용 기준과 현장 규격 검토                    |
| [프로젝트 컴포넌트 기준](../docs/components/README.md)        | 현재 사용하는 컴포넌트의 용도와 가공 방식                 |

본문 번역은 Foundations 28개, Patterns 18개, Components 127개, Data visualization 10개다. 목차와 범위 안내는 본문 문서 수에 포함하지 않는다. 각 번역의 공식 원문 주소와 기준일은 문서 첫머리에 기록한다.

한국어 번역의 기준일은 Foundations와 Patterns가 2026-10-22, Components와 Data visualization이 2026-10-24다. 갱신은 [Carbon 확인과 적용](../docs/README.md#carbon-확인과-적용)에 따라 공식 자료를 직접 확인해 진행한다. 기존 제외 항목은 [문서 관리 범위](docs/README.md#문서-관리-범위)에 따라 향후 갱신에서도 작업하지 않는다. 보관한 원문 HTML과 라이선스는 수정하지 않는다.

독립 참고 환경의 패키지나 CSS를 앱에서 직접 가져오지 않는다. 앱에 필요한 값은 생성한 Foundation을 통해 연결하고, 각 규칙의 적용 상태는 디자인 시스템 문서에서 관리한다. 컴포넌트의 용도와 입력 흐름은 프로젝트 문서를 함께 따른다.
