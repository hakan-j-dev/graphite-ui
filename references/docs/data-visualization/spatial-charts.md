# Spatial charts — 공간 차트

- 원문: [Spatial charts](https://www.carbondesignsystem.com/building-blocks/data-visualization/spatial-charts)
- 원문 갱신일: 원문에 표시 없음
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](README.md)에서 제외한 항목 이외의 본문·제목·표·이미지·캡션·링크를 원문 순서대로 전체 번역했다. 코드·스타일 주소·수치는 원문을 유지했다. 원문의 실시간 차트 데모와 프레임워크별 코드 버튼은 옮기지 않았다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

트리 맵, 원 묶음, 지리 공간 차트 같은 시각화로 데이터의 공간 관계와 계층 구조를 발견한다.

> **참고:** 아래 차트 일부는 아직 carbon-charts 저장소에 포함되어 있지 않다.

<a id="heat-maps"></a>

## 히트 맵

히트 맵은 행렬에 담긴 개별 값을 색으로 나타내는 2차원 시각화다. 이 기법을 쓰면 복잡한 데이터를 한눈에 쉽게 시각화할 수 있다. 히트 맵에서 가장 흔한 색 범위는 나타내는 데이터 유형에 따라 순차 색 척도나 발산 색 척도로 표현한다.

<a id="sequential-scales"></a>

### 순차 척도

순차 척도는 보통 한 색을 섞어 가며 진행한다. 가장 낮은 대비에서 가장 높은 대비까지 진행하며 낮은 값에서 높은 값을 나타낸다. 값이 모두 양수이거나 모두 음수일 때 순차 척도를 쓰는 것이 모범 사례다. 순차 히트 맵은 팔레트의 전체 범위(10–100)를 활용하여 대비를 최대로 높일 수 있다. 히트 맵에는 최소 3:1 대비 요구 사항이 적용되지 않는다.

- [추가 데모 4개](https://charts.carbondesignsystem.com/introduction)

칸이 매우 작아지면 흰 테두리가 의도한 효과를 방해할 수 있다.

<a id="heat-map-behaviors"></a>

### 히트 맵 동작

축 눈금과 범례로 차트의 잠재력을 살려 사용자에게 추가 정보와 전용 상호작용을 줄 수 있다.

![히트 맵 마우스 올림 세부](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/04a_adv_heatmap_detail_288.png)

_정의역 축 마우스 올림 동작의 탐색_

<a id="divergent-scales"></a>

### 발산 척도

발산 척도는 두 방향으로 색이 진행한다. 첫 번째 색조의 대비를 한쪽 끝에서 가운데의 중립색까지 낮추고, 다시 두 번째 색조의 대비를 반대쪽 끝까지 높인다. 중립 가운데 지점을 흔히 “변곡점”이라고 한다. 예를 들어 -100과 +100 사이의 0 값이다.

[발산 척도](color-palettes.md#diverging-palettes)에는 해당 값(최솟값, 최댓값, 변곡점)에 대응하는 색 세 개가 필요하다. Carbon은 발산 시각화에 승인된 팔레트 두 개를 제공한다. 여기의 예시는 Carbon 팔레트의 “단계형”(계단식 척도)을 사용한다. 하지만 값이 10개보다 많이 필요한 상황에서는 발산 히트 맵이 “연속형” 값(그라데이션)을 활용하는 경우가 많다.

<a id="inflection-points"></a>

### 변곡점

최솟값과 최댓값은 데이터에서 자동으로 찾을 수 있다. 하지만 변곡점은 데이터 유형에 따라 다를 수 있다. 가장 흔한 경우를 수용하려고 기본값을 0으로 두고, 코드 안에 예외를 지정하는 기능 플래그를 넣는다. 발산 히트 맵의 데이터는 변곡점 양쪽이 대칭일 필요가 없다. 예를 들어 데이터 집합이 -20과 +100 사이에 0 값을 가질 수도 있다.

<a id="tree-maps"></a>

## 트리 맵

트리 맵은 많은 범주 사이의 부분-전체 관계를 시각화하는 데 쓸 수 있다. 단, 데이터가 계층 구조이고 범주 사이의 정확한 비교가 주된 관심사가 아니어야 한다.

좁은 공간에서 많은 데이터를 다룰 때 트리 구조의 노드-링크 도표(위의 네트워크 도표처럼)는 너무 복잡해져 쓸모가 없다. 트리 맵은 계층 구조를 유지하면서 각 범주와 하위 범주의 양을 직사각형 면적으로 보여 주므로 좋은 대안이 된다.

<a id="divergent-tree-maps"></a>

### 발산 트리 맵

발산 트리 맵은 Carbon의 발산 색상 팔레트와 트리 맵의 계층 구조를 결합한다. 각 직사각형의 면적은 데이터의 지정한 차원에 비례한다. 동시에 직사각형은 추가 지표에 따라 따로 색을 칠할 수도 있다.

[히트 맵](#heat-maps)과 마찬가지로 발산 팔레트는 변곡점에서 양쪽으로 색이 진행한다. 예를 들어 -10과 +10 사이의 0 값이다. 아래 예시에서 변곡점은 단순히 평균이다. 관광은 특정 국가의 방문자 수로 나타낼 수 있다. 하지만 이 시각화는 그 데이터를 연평균과 비교할 수도 있다. 예를 들어 어떤 국가는 다른 국가보다 방문자가 많아도 그 국가의 관광이 연평균보다 낮을 수 있다.

![기본 트리 맵](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/new_adv_treemap_02_928.png)

_기본 트리 맵 구조에 색을 두 번째 변수로 더한 발산 트리 맵의 예_

![기본 트리 맵 툴팁 세부](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/new_adv_treemap_a_288.png)

_기본 트리 맵의 툴팁 세부_

![툴팁 세부](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/new_adv_treemap_b_288.png)

_발산 트리 맵의 비교 툴팁 세부_

<a id="circle-packs"></a>

## 원 묶음

원 묶음(circle pack)은 데이터의 계층 구조 시각화다. 트리 맵이나 덴드로그램과 같다. 트리의 각 노드를 원으로 나타내고, 하위 노드는 부모 원 안의 원으로 나타낸다. 각 원의 크기로 인구나 파일 크기 같은 추가 값을 나타낼 수도 있다. 색으로 범주를 지정하거나 추가 변수를 나타낼 수도 있다. 공간 효율은 트리 맵보다 낮지만 원 묶음은 트리 맵보다 계층 구조를 더 잘 드러낸다.

계층이 두 단계보다 많은 원 묶음에서는 확대 기능으로 차트의 대비 접근성을 해치지 않고 데이터를 탐색할 수 있다. 미리 보기 차트나 차트와 함께 전체 화면으로 펼쳐지는 카드 같은 경우를 제외하고는 확대 기능을 끄지 않기를 권장한다.

- [추가 데모 4개](https://charts.carbondesignsystem.com/introduction)

<a id="geospatial-charts"></a>

## 지리 공간 차트

<a id="geographic-overlays"></a>

### 지리 겹침

<a id="choropleth-map"></a>

#### 단계 구분도

단계 구분도(choropleth map)는 미리 정한 지역 안에서 음영, 색, 기호 배치의 차이로 그 지역의 속성이나 양의 평균값을 나타내는 지도다.

![단계 구분도](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/09_adv_geo_choropleth_928.png)

<a id="proportional-symbol-map"></a>

### 비례 기호 지도

데이터에 따라 정해진 기호를 지리 영역 위에 겹쳐 표시한다. 이때 가장 흔히 쓰는 기호는 거품이다. 원의 면적은 데이터 집합에서 그 값에 비례한다.

![비례 기호 지도](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/10_adv_geo_prop_sym_928.png)

<a id="connection-map"></a>

### 연결 지도

연결 지도는 지도 위의 점을 곧은 선이나 곡선으로 이어 그린다.

연결 지도는 지리적 연결과 관계를 보여 주는 데 뛰어나다. 또한 연결 하나의 사슬로 지도 경로를 보여 주는 데도 쓸 수 있다. 연결의 분포나 연결이 지도에 얼마나 집중되어 있는지로 공간 패턴을 드러내는 데도 유용하다.

![공간 지도 위의 연결선](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/11_adv_geo_connections_928.png)

<a id="geospatial-distortions"></a>

### 지리 공간 왜곡

<a id="density-equalizing-cartograms"></a>

#### 밀도 균등 카르토그램

밀도 균등 카르토그램은 가장 흔한 카르토그램 유형이다. 이 경우 지도 변수가 지도의 땅 면적이나 거리를 대신한다. 그래서 지도는 대체 변수에 비례하여 왜곡된다.

카르토그램은 민족, 정당, 종교 같은 여러 관점에서 인구를 시각화할 때 유용하다. Carbon에는 카르토그램용 코드 컴포넌트가 없다. 하지만 [go-cart.io](https://go-cart.io/) 같은 온라인 생성기에 자신의 데이터 집합을 올리고 .svg 파일을 내려받을 수 있다.

![등적 지도](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/12a_adv_cartogram_448.png)

![인구 카르토그램](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/12b_adv_cartogram_448.png)

<a id="dorling-cartograms"></a>

#### 도링 카르토그램

도링(Dorling) 카르토그램은 지리 대신 단위 지역을 나타내는 기하 도형(보통)으로 지역 데이터를 나타내는 기법이다. 원은 깔끔하게 배치할 수 있어 주로 원을 고른다.

위의 밀도 균등 카르토그램처럼 전체 인구가 많을수록 국가를 크게 나타낸다.

![사각형을 사용한 도링 카르토그램](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/13_adv_geo_dorling_a_448.png)

![원을 사용한 도링 카르토그램](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/14_adv_geo_dorling_b_448.png)

<a id="mapbox"></a>

### Mapbox

더 동적인 실시간 지도를 위해 Carbon은 [Mapbox](https://www.mapbox.com/)로 테마 네 개를 만들었다. Mapbox는 여러 산업에서 쓰는 개발자 플랫폼이다. 웹사이트와 앱에 쉽게 통합할 수 있는 맞춤 지도를 만든다. 이 테마는 그대로 쓰거나 Carbon 스타일의 데이터 점과 함께 쓸 수 있다.

이 스타일은 그대로 쓰거나 다른 지리 공간 데이터 집합의 배경으로 쓸 수 있다. Carbon 차트 팔레트 전체가 필요한 더 복잡한 데이터 집합에는 White나 Gray 100 스타일을 쓰기를 권장한다. 그래야 접근성이 가장 좋다.

![Mapbox White 스타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/15_adv_geo_mapbox_a_928.jpg)

_Mapbox에서 Carbon White 테마 스타일의 예_

![Mapbox g10 스타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/16_adv_geo_mapbox_b_288.png)

_Mapbox에서 Carbon Gray 10 테마 스타일의 예_

![Mapbox g90 스타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/17_adv_geo_mapbox_c_288.png)

_Mapbox에서 Carbon Gray 90 테마 스타일의 예_

![Mapbox g100 스타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/18_adv_geo_mapbox_d_288.png)

_Mapbox에서 Carbon Gray 100 테마 스타일의 예_

<a id="applying-the-carbon-mapbox-themes"></a>

#### Carbon Mapbox 테마 적용

Mapbox GL JS 사용법은 [Mapbox 빠른 시작 문서](https://docs.mapbox.com/mapbox-gl-js/api/#quickstart)를 읽는다.

위 안내에 더해, 새 지도를 초기화할 때 라이브러리에 스타일시트 위치를 주면 Carbon 테마 네 개 중 하나를 적용할 수 있다.

| 테마       | 스타일시트 위치                                                |
| ---------- | -------------------------------------------------------------- |
| _White_    | `mapbox://styles/carbondesignsystem/ck7c8cfpp08h61irrudv7f1xg` |
| _Gray 10_  | `mapbox://styles/carbondesignsystem/ck7c8ce1y05h61ipb2fixfe76` |
| _Gray 90_  | `mapbox://styles/carbondesignsystem/ck7c8ccac08jj1imhvd2g4qfb` |
| _Gray 100_ | `mapbox://styles/carbondesignsystem/ck7c89g8708gy1imlz9g5o6h9` |

<a id="example"></a>

#### 예시

```javascript
<script>
  mapboxgl.accessToken = 'YOUR_MAPBOX_ACCESS_TOKEN';
  var map = new mapboxgl.Map({
    // Applying the G100 theme below
    style: 'mapbox://styles/carbondesignsystem/ck7c89g8708gy1imlz9g5o6h9',
    // Include existing options below
    // ...
    // ...
    // ...
  });
</script>
```
