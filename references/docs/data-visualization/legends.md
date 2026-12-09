# Legends — 범례

- 원문: [Legends](https://www.carbondesignsystem.com/building-blocks/data-visualization/legends)
- 원문 갱신일: 원문에 표시 없음
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](README.md)에서 제외한 항목 이외의 본문·제목·목록·이미지·캡션을 원문 순서대로 전체 번역했다. 코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

범례는 색상과 질감 같은 시각 속성을 요약한다. 사용자가 차트 요소를 이해하고 데이터를 정확하게 해석하도록 돕는다.

<a id="usage"></a>

## 사용법

**가능하면 범례를 사용하지 말고 데이터 표현에 직접 라벨을 붙인다.** 범례는 시각적 연결에 의존하므로 차트를 이해하기 더 어렵게 만들 수 있다.

**데이터 범주가 하나뿐인 차트에는 범례가 필요 없다.** 라벨을 직접 붙일 공간이 충분하다고 확신할 수 없을 때만 범례를 사용한다.

**범례에는 명확한 말을 쓰고 약어를 피한다.** 이는 제목과 축 라벨에도 적용된다.

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-usage-1.png)

_데이터 범주가 하나만 필요하거나 색을 하나만 쓰면 범례를 없애 차트를 단순하게 만든다._

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-usage-2.png)

_차트 안 라벨은 데이터를 예측할 수 있고 빈 공간이 넉넉한 차트에 알맞다._

<a id="color-and-texture"></a>

### 색상과 질감

차트 범례는 데이터 집합과 값을 구분하는 기본 속성으로 색을 사용한다. 시각 장애가 있는 사용자도 차트를 이용할 수 있도록 색 대신, 또는 색과 함께 질감을 사용할 수 있다.

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-usage-3.png)

_질감은 접근성을 높일 수 있다. 승인된 질감 전체는 접근성 페이지에서 본다._

<a id="position"></a>

## 위치

범례는 기본적으로 차트의 `bottom`(아래)에 둔다. 페이지의 레이아웃과 맥락에 따라 범례를 차트 제목 아래인 `top`(위)에 두거나, [그래프 프레임](chart-anatomy.md)을 기준으로 `left`(왼쪽)나 `right`(오른쪽)에 둘 수 있다.

<a id="bottom-default-and-top"></a>

### 아래(기본)와 위

대시보드처럼 공간이 부족한 상황에서는 범례를 차트의 아래나 위에 둔다.

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-pos-1.png)

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-pos-2.png)

<a id="left"></a>

### 왼쪽

글자 정렬을 더 잘 맞추어야 하면 범례를 차트 왼쪽에 둔다. 차트 주변 요소가 너무 빽빽하게 모이지 않도록 한다.

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-pos-4.png)

<a id="right"></a>

### 오른쪽

공간이 넉넉하거나 최대한 많은 맥락을 주고 싶으면 범례를 차트 오른쪽에 둔다. 모바일에서는 범례를 세로로 쌓는 형태로 되돌릴 수 있다.

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-pos-3.png)

<a id="overlay-geospatial-only"></a>

### 겹침(지리 공간 차트 전용)

지리 공간 차트에서는 범례 배경의 불투명도가 차트 배경색의 80%이면 범례를 그래프 프레임 위에 겹쳐 둘 수 있다. 지리 공간 차트는 모양이 크게 다를 수 있다. 그래서 범례는 차트의 어느 쪽에나, 위나 아래에 맞추어 둘 수 있다. 내용에 가장 잘 맞는 위치를 고른다.

범례의 배경 불투명도를 보여 주려고 아래 차트에서는 범례를 왼쪽 위에 두었다. 지리 공간 범례의 자세한 내용은 Master data visualization 디자인 파일을 참고한다.

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-pos-5.png)

<a id="interactions"></a>

## 상호작용

<a id="hover-to-highlight"></a>

### 마우스를 올려 강조

한 범주의 범례에 마우스를 올리면 차트의 다른 모든 범주의 불투명도를 30퍼센트로 낮춘다.

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-behavior-1.png)

<a id="click-to-isolate"></a>

### 클릭하여 분리

한 범주의 범례를 클릭하면 그 정보만 남기고 다른 모든 범주를 숨긴다. 클릭한 범례에는 체크 표시가 나타나고 선택 상태로 바뀐다.

![범례 동작 2](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-behavior-2.png)

![범례 동작 3](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-behavior-3.png)

모든 범주가 선택되면 범례의 체크 표시가 사라지고 범례가 기본 상태로 돌아간다.

![범례 동작 4](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-behavior-4.png)

<a id="hidden-legends"></a>

### 숨긴 범례

데이터 범주가 하나만 표시되는 경우가 아니면 데이터 시각화에서 범례를 숨기지 않기를 권장한다. 이 디자인은 범례를 한눈에 보여 주는 것이 덜 중요한 모바일 화면을 위한 것이다. 일반적으로 범례를 숨기면 시각화가 덜 명확해지고 접근성이 떨어진다.

![모바일에서 범례를 숨기고 탭하면 보여 주기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-hidden-1.png)

_범례를 숨기면 “View legends” 버튼을 추가한다. 사용자는 탭하여 범례를 볼 수 있다._

![숨긴 범례를 모달로 보여 주기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-hidden-2.png)

_“View legends”를 클릭하면 범례 목록이 있는 모달이 나타난다. 모달에서 각 데이터 범주를 켜고 끌 수 있다._

<a id="legend-overflow"></a>

### 범례 넘침

기본적으로 범례는 두 줄까지 표시한다. **View more**를 클릭하면 범례 영역이 펼쳐져 모든 범례를 보여 준다. 범례는 차트 높이의 30퍼센트보다 높으면 안 된다.

![범례는 기본적으로 최대 두 줄이다. “View more”를 누르면 차트의 30퍼센트까지 펼칠 수 있다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-overflow-1a.png)

![범례는 기본적으로 최대 두 줄이다. “View more”를 누르면 차트의 30퍼센트까지 펼칠 수 있다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-overflow-1b.png)

범례가 차트의 30퍼센트를 넘으면 내용을 넘치게 두고 세로로 스크롤한다.

![넘치는 범례에는 세로 스크롤을 적용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-overflow-2a.png)

![넘치는 범례에는 세로 스크롤을 적용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/legends-overflow-2b.png)
