# Carbon Foundations — 한국어 문서

[Carbon Design System의 Foundations](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)를 탭별로 번역했다. 확인·번역 기준일은 **2026-10-22**다. 각 문서 위에 원문 주소와 원문의 갱신일을 기록했다.

선택한 범위의 본문·제목·목록·표·이미지·대체 텍스트·캡션을 원문 순서대로 옮겼다. 아래에 적은 제외 범위는 번역하지 않았다. 문서 28개, 영역별 탭 목차 9개, 이 안내 파일로 구성한다.

**문서의 규칙은 검토 근거이며, 패키지에 적용한 규칙 목록은 아니다.** 실제 상태는 [Carbon 규칙 적용 현황](../../../docs/migration.md)을 따른다.

기존 번역에서 제외한 내용은 아래 범위대로 유지한다. 이미 보관한 [공식 Foundation HTML 원문 28개](../upstream/README.md)는 그대로 둔다.

## 읽는 순서와 탭

| 영역          | 한국어 문서                                 | 보관한 탭                                                                                                                                                           |
| ------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2x Grid       | [2x 그리드](2x-grid/README.md)              | [개요](2x-grid/overview.md) · [사용 지침](2x-grid/guidelines.md) · [코드 참고](2x-grid/code.md)                                                                     |
| Accessibility | [접근성](accessibility/README.md)           | [개요](accessibility/overview.md) · [색상](accessibility/color.md) · [개발자 지침](accessibility/developers.md) · [키보드](accessibility/keyboard.md)               |
| Carbon for AI | [AI를 위한 Carbon](carbon-for-ai/README.md) | 단일 페이지                                                                                                                                                         |
| Color         | [색상](color/README.md)                     | [개요](color/overview.md) · [사용 지침](color/guidelines.md) · [토큰](color/tokens.md) · [코드 참고](color/code.md)                                                 |
| Content       | [콘텐츠](content/README.md)                 | 단일 페이지                                                                                                                                                         |
| Icons         | [아이콘](icons/README.md)                   | [사용 지침](icons/guidelines.md) · [코드 참고](icons/code.md)                                                                                                       |
| Pictograms    | [픽토그램](pictograms/README.md)            | [사용 지침](pictograms/guidelines.md) · [코드 참고](pictograms/code.md)                                                                                             |
| Motion        | [움직임](motion/README.md)                  | [개요](motion/overview.md) · [움직임 구성](motion/choreography.md) · [코드 참고](motion/code.md)                                                                    |
| Spacing       | [간격](spacing/README.md)                   | [개요](spacing/overview.md) · [코드 참고](spacing/code.md)                                                                                                          |
| Themes        | [테마](themes/README.md)                    | [개요](themes/overview.md) · [코드 참고](themes/code.md)                                                                                                            |
| Typography    | [타이포그래피](typography/README.md)        | [개요](typography/overview.md) · [스타일 선택 전략](typography/style-strategies.md) · [글자 스타일 세트](typography/type-sets.md) · [코드 참고](typography/code.md) |

## AI를 포함한 범위

[AI를 위한 Carbon](carbon-for-ai/README.md)의 공개 지침을 포함한다. AI 표시, 설명 가능성, AI 채팅, 테마별 표현과 AI 스타일을 지원하는 컴포넌트를 다룬다. 밝은 테마와 어두운 테마의 예시도 모두 보관했다.

[색상 토큰](color/tokens.md)은 일반 토큰, 컴포넌트 토큰, AI 토큰을 포함한다. 원문의 선택 탭을 펼쳐 **19개 그룹·294개 토큰**의 역할과 네 가지 테마 값을 표로 옮겼다. 원문 사이트에서 White·Gray 10·Gray 90·Gray 100을 각각 선택하여 값을 대조했다.

## 제외한 범위

번역에서 제외한 범위는 다음과 같다. [문서 관리 범위](../README.md#문서-관리-범위)에 따라 이후에도 작업하지 않는다.

- 아이콘·픽토그램의 검색형 Library, 외부 문서와 미디어의 별도 사본.
- 패키지 설치·import·프레임워크 예제, IE11·Legacy 안내.
- Figma 도구 조작, IBM.com 전용 사례·브랜드 문체 안내, 직원 전용 자료와 지원·피드백.
- AI·색상·콘텐츠·글자의 일부 도구·자료·다운로드 안내, 유동 제목·디스플레이·토큰의 세부 규격.

## 표·이미지·영상의 보관 방식

- 표 55개를 Markdown 표로 옮겼다. 간격 척도의 예시 SVG 13개는 표의 해당 셀에 원래 크기로 넣었다.
- 본문·표의 이미지 201개를 원문 공개 주소로 연결했다. 대체 텍스트와 원문의 캡션도 번역했다. 이미지 안에 포함된 글자는 원본 그대로다.
- 영상 32개는 원문 썸네일, 재생 링크와 원문에 있는 캡션을 연결했다. 영상을 재제작하거나 음성을 번역하지 않았다.
- 이미지와 영상은 원격 주소를 사용한다. 오프라인 사본은 이 폴더에 포함하지 않는다. 리소스 카드의 GitHub·IBM 등 장식 로고와 같은 이미지의 화면 크기별 중복 파일은 별도 자료로 보관하지 않았다.
- 사이트의 선택형 표는 모든 보관 대상 값을 펼쳤다. 색상 견본은 색상 값과 HTML 견본으로, 글꼴 미리 보기는 원래 스타일 이름·규격과 예시를 담은 표로 옮겼다.
- 토큰, 코드, 수치와 단위는 원문을 유지했다. Foundations와 Patterns 내부는 로컬 파일로 연결한다. 별도 문서는 공식 사이트로 연결한다.

## 원문 오류와 번역 표시

- 픽토그램 사용 지침의 로고 금지 예시 두 개는 원문에 `Do`로 표시되어 있다. 캡션은 로고 사용을 금지한다. 원문 표시와 캡션을 모두 보존하고 해당 위치에 번역 주를 붙였다.
- AI 페이지의 `Use the AI label` 링크는 원문 주소가 `https://`로 끝나 연결되지 않았다. 같은 AI label 컴포넌트의 공식 사용 지침 주소로 연결했다.
- 간격 표의 일부 이미지 대체 텍스트는 원문에서 반복된다. 예를 들어 `$spacing-10`도 `spacing-3xl`로 표시된다. 토큰·실제 크기·대체 텍스트를 임의로 고치지 않았다.
- 원문에 남아 있는 이전 버전 언급과 예제 속성은 그대로 번역했다. 이 문서에 있다는 이유만으로 운영 앱의 현재 규칙으로 확정하지 않는다.

## 출처와 사용 경계

온라인 문서는 Carbon v11 기준의 디자인 참고 자료다. 패키지의 이식본과 구분한다. Foundation 패키지의 고정 버전과 소스는 [독립 참고 환경](../../carbon-reference/README.md)에서 확인하고, 이식한 컴포넌트의 계약은 [패키지 컴포넌트 문서](../../../docs/components/README.md)를 읽는다.

독립 참고 환경을 앱에서 직접 가져오지 않는다. 필요한 항목은 [Carbon UI 개발 기준](../../../docs/README.md)에 따라 적용하고 검증한다.

IBM Carbon Design System 자료를 한국어로 번역하고 문서 형식을 바꿨다. 원문 저작권과 [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. IBM·Carbon 이름과 로고에 대한 상표 권한은 소프트웨어 라이선스와 별개다.
