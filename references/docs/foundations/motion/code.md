# Motion — 움직임 / 코드 참고 (code)

- 원문: [motion / code](https://www.carbondesignsystem.com/building-blocks/foundations/motion/code)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/motion/code.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

Carbon의 움직임은 디지털 경험에 생동감을 더하고, 사용자가 상호작용하도록 안내하며, 여러 경험에 걸쳐 일관된 움직임과 시간 조절을 제공한다.

<a id="usage"></a>

## 사용법

`@carbon/motion` 패키지를 사용하면 Sass에서 IBM Design Language를 위해 만든 움직임 곡선과 지속 시간에 접근할 수 있다.

<a id="api"></a>

### API

| 이름                    | 유형      |
| ----------------------- | --------- |
| `$duration-fast-01`     | 지속 시간 |
| `$duration-fast-02`     | 지속 시간 |
| `$duration-moderate-01` | 지속 시간 |
| `$duration-moderate-02` | 지속 시간 |
| `$duration-slow-01`     | 지속 시간 |
| `$duration-slow-02`     | 지속 시간 |
| `$easings`              | 맵        |
| `@mixin motion`         | 믹스인    |
| `@function motion`      | 믹스인    |

<a id="javascript"></a>

### JavaScript

`@carbon/motion`을 JavaScript 의존성으로 사용한다면, 내보내는 가속·감속 값과 `motion`이라는 함수를 사용할 수 있다.

<a id="configuration"></a>

### 설정

Sass 모듈로 `@carbon/motion` 패키지의 일부를 설정할 수 있다.

설정할 수 있는 전체 옵션은 아래 표를 참고한다.

| 옵션      | 설명                                               | 기본값  |
| --------- | -------------------------------------------------- | ------- |
| `$prefix` | 선택자, CSS 사용자 정의 속성 등에 사용하는 접두사. | `'cds'` |

<a id="resources"></a>

## 참고 자료

### [IBM motion 생성기](https://ibm.github.io/motion/)
