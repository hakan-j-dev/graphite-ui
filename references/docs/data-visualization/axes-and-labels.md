# Axes and labels — 축과 라벨

- 원문: [Axes and labels](https://www.carbondesignsystem.com/building-blocks/data-visualization/axes-and-labels)
- 원문 갱신일: 원문에 표시 없음
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](README.md)에서 제외한 항목 이외의 본문·제목·목록·이미지·캡션을 원문 순서대로 전체 번역했다. 코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

축과 라벨은 차트 데이터에 꼭 필요한 맥락을 준다. 차트와 축에는 명확하고 이해하기 쉬운 설명과 지표로 라벨을 붙인다.

<a id="starting-at-zero"></a>

## 0에서 시작하기

0에서 시작할 것인가, 시작하지 않을 것인가. 이는 아마 역사상 가장 오래된 논쟁일 것이다. 차트 라이브러리로서 두 방향을 모두 지원하려 한다. 권장 사항은 아래와 같다.

<a id="when-starting-at-non-zero-is-bad"></a>

### 0이 아닌 값에서 시작하면 나쁜 경우

부분-전체 차트와 비교 차트(예: 막대 차트, 영역 차트)에서는 숫자 축을 항상 0에서 시작한다. Y축을 잘라 내면 인식이 왜곡된다. 작은 차이가 크고 중요해 보일 수 있다.

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/axislabel-zero-a.png)

막대 차트에서는 숫자 축이 0에서 시작해야 한다.

![마우스를 올리면 강조되는 범례 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/axislabel-zero-b.png)

축이 0이 아닌 값에서 시작하면 막대 사이의 백분율 차이가 과장된다.

<a id="when-starting-at-non-zero-is-good"></a>

### 0이 아닌 값에서 시작해도 좋은 경우

선 차트와 산점도는 이 왜곡에 덜 민감하다. 이 차트들은 차이의 상대적 크기가 아니라 추세를 전달하기 때문이다. 이 경우 Y축을 잘라 내면 사용자가 변화의 방향을 더 쉽게 알아볼 수 있다.

![질감으로 표시한 데이터 공백](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/axislabel-zero-c.png)

_주식 시장 활동을 보여 주는 선 차트에서는 변화의 실제 크기보다 추세의 고점과 저점이 있는지가 더 중요하다._

<a id="gaps-in-data"></a>

## 데이터 공백

데이터가 없는 기간 사이를 보간하지 않는다. 데이터가 없는 기간의 시작점과 끝점에 항상 라벨을 붙인다.

![질감으로 표시한 데이터 공백](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/axislabel-gap.png)

<a id="breaks-in-axes"></a>

## 축 끊김

축의 일부를 건너뛰면 양 끝의 데이터를 왜곡 없이 보여 줄 수 있어 유용할 때가 있다. 축에 끊김이 있으면 곧은 축선 대신 사인 곡선을 사용한다.

X축에서는 끊김의 폭이 그래프 영역 크기에 따라 유동적일 수 있으며 최소 폭은 16px이다. Y축에서는 끊김에 고정 거리 16px를 사용하기를 권장한다.

축 끊김 구간에 데이터가 있으면 선 구간을 0.5px 선으로 바꾸고 데이터 점을 나타내는 원을 숨긴다.

![데이터 공백 막대 차트](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/axislabel-break-1.png)

축 끊김 지점 사이에 데이터가 없으면 그 영역을 비워 둔다.

![질감으로 표시한 데이터 공백](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/axislabel-break-2.png)

<a id="time-series"></a>

## 시계열

<a id="consistent-increments"></a>

### 일정한 간격

데이터가 있는지에 맞추어 축 눈금 간격을 바꾸지 않는다. 축을 압축해야 하면 제공된 [축 끊김 스타일](#breaks-in-axes)로 압축을 시각적으로 표시한다.

<a id="localization"></a>

### 지역화

시계열에서 X축 라벨은 데이터의 시간 간격을 반영한다. 가능하면 지역화된 날짜·시간 형식이나 사용자 설정을 사용한다. 그렇지 않으면 차트는 아래에 제시한 형식을 기본값으로 사용한다.

<a id="landmark-labels"></a>

### 기준 라벨

데이터가 새 날, 새 달, 새해처럼 새로운 시간 주기로 넘어갈 때마다 그 라벨을 세미볼드로 표시한다. 이 “기준” 라벨은 뒤따르는 라벨에 추가 맥락을 준다.

![질감으로 표시한 데이터 공백](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/axislabel-timeseries.png)

_15초 간격으로 표시한 시계열의 예_
