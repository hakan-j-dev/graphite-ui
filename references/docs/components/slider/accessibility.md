# Slider — 슬라이더 / 접근성 (accessibility)

- 원문: [slider / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/slider/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

슬라이더는 트랙을 따라 손잡이를 움직여 값을 시각적으로 조정하며, 정해진 범위 안에서 정확하게 선택하게 한다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions-default-slider"></a>

### 키보드 상호작용(기본 슬라이더)

탭 순서는 슬라이더에서 숫자 입력으로 간다. 화살표 키로 슬라이더 값을 바꾼다. `Shift` + `Arrow`는 슬라이더 값을 더 큰 폭으로 바꾼다(예: 1 대신 10씩). 사용자는 입력에 값을 직접 입력할 수도 있다.

![슬라이더 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-accessibility-1.png)

_슬라이더와 입력 모두 탭 순서에 있고 키보드로 조작할 수 있다._

<a id="labeling-and-updates-default-slider"></a>

### 라벨과 갱신(기본 슬라이더)

![슬라이더 라벨은 슬라이더 제어와 숫자 입력에 연결된다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-accessibility-2.png)

_입력 값과 슬라이더 위치는 동기화된다. 어느 쪽을 바꾸든 다른 쪽도 바뀐다._

<a id="keyboard-interactions-range-slider"></a>

### 키보드 상호작용(범위 슬라이더)

범위 슬라이더에서 탭 순서는 첫 번째 숫자 입력, 손잡이 두 개를 차례로, 그다음 두 번째 숫자 입력으로 간다. 손잡이의 키보드 조작은 기본 슬라이더와 같다. 사용자는 최솟값·최댓값 입력에 숫자를 직접 입력할 수도 있다.

![슬라이더와 입력 모두 탭 순서에 있고 키보드로 조작할 수 있다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-accessibility-4.png)

_슬라이더와 입력 모두 탭 순서에 있고 키보드로 조작할 수 있다._

<a id="labeling-and-updates-range-slider"></a>

### 라벨과 갱신(범위 슬라이더)

슬라이더 라벨은 범위 슬라이더에서 어떤 값을 고를지 설명한다. 공간 제약 때문에 최솟값과 최댓값에는 min, max 자리 표시 글로 라벨을 단다.

![입력 값과 슬라이더 위치는 동기화된다. 어느 쪽을 바꾸든 다른 쪽도 바뀐다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-accessibility-5.png)

_입력 값과 슬라이더 위치는 동기화된다. 어느 쪽을 바꾸든 다른 쪽도 바뀐다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- `step` 값은 포인터나 키보드로 슬라이더를 움직일 때 바뀌는 폭을 정한다. `"1"` 값을 권장한다.
- `stepMultiplier`는 `Shift`+화살표 키로 슬라이더를 바꿀 때 바뀌는 값을 정한다. 전체 범위의 10분의 1을 값으로 권장한다. 예를 들어 0-100 슬라이더에서는 `"10"`이다.
- 추가 고려 사항은 [ARIA 작성 지침](https://www.w3.org/TR/wai-aria-practices-1.2/#slider)을 참고한다.

<a id="error-handling"></a>

### 오류 처리

입력한 값이 허용 범위를 벗어나면 슬라이더는 가장 가까운 허용 숫자로 자동 수정한다. 입력한 값이 오류가 되면 해당 텍스트 입력 옆에 오류를 보여 준다.

범위 슬라이더에서 입력한 값이 논리적으로 맞지 않으면(예: 최솟값이 최댓값보다 크면) 값을 가장 가까운 허용 숫자로 자동 수정했다고 알리는 경고 메시지가 생긴다.
