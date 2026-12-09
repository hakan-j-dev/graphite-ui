# Icons — 아이콘 / 사용 지침 (guidelines)

- 원문: [icons / guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/icons/guidelines.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

아이콘은 개념, 사물 또는 동작을 나타내는 시각적 기호다. 의미를 전달하고, 상호작용할 수 있음을 알리고, 주의를 끄는 데 도움이 된다.

<a id="resources"></a>

## 참고 자료

### [IBM® UI 아이콘 라이브러리](https://www.figma.com/design/J5c0d85dSJn9JnBhSYYLmD/IBM%C2%AE-UI-Icon-Library?m=auto)

### [Elements 패키지: 아이콘](https://github.com/carbon-design-system/carbon/tree/main/packages/icons)

### [Carbon 움직이는 아이콘 모음](https://carbon-design-system.github.io/icons-motion/#/)

<a id="designing-with-icons"></a>

## 아이콘을 사용한 디자인

<a id="sizing"></a>

### 크기

Carbon 컴포넌트는 일반적으로 16px 아트보드의 아이콘을 사용한다. UI에는 20px, 24px, 32px 아트보드의 아이콘도 사용할 수 있다. 제품 전체에서 아이콘 크기를 일관되게 사용한다.

![아이콘 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/iconography_usage_sizing-alt.svg)

![아이콘 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Sizing%20alignment%20example%20comp.svg)

16px와 20px 아이콘은 14px와 16px IBM Plex와 함께 배치했을 때 균형이 맞도록 최적화되어 있다. 더 큰 아이콘이 필요하면 24px와 32px를 사용한다.

#### 올바른 예

![올바른 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/iconography-usage-sizing-3.svg)

IBM Plex와 함께 사용할 때는 올바른 아이콘 크기를 사용한다.

#### 잘못된 예

![잘못된 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/iconography-usage-sizing-4.svg)

아이콘 크기와 글자 크기의 비율을 바꾸지 않는다.

<a id="touch-targets"></a>

### 터치 영역

상호작용할 수 있는 모든 아이콘의 터치 영역은 44px 이상이어야 한다. 개발자는 CSS로 터치 영역에 안쪽 여백을 추가하여 44px 요건을 충족할 수 있다.

![터치 영역의 안쪽 여백](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/iconography-usage-padding-6.png)

48px 터치 영역의 가운데에 배치한 22px 아이콘.

<a id="color"></a>

### 색상

아이콘에는 항상 단일한 불투명 색상을 사용하며, 글자와 같은 색상 대비 기준인 4.5:1을 충족해야 한다. 아이콘의 색상은 해당 아이콘이 실행하는 동작의 중요도를 나타내야 한다. 이 동작은 항상 사용자를 안내하는 데 도움이 되어야 한다. 색상에 관한 자세한 내용은 [색상 지침](../color/overview.md)을 참고한다.

Carbon v10에서는 아이콘 자체에 상호작용 상태가 없고 배경에만 상태가 있다는 점도 알아두어야 한다.

#### 올바른 예

![올바른 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/iconography-color-01.png)

아이콘과 글자를 함께 배치할 때는 색상을 일치시킨다.

#### 잘못된 예

![잘못된 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/iconography-color-02.png)

글자와 아이콘에 서로 다른 색상을 사용하지 않는다.

<a id="alignment"></a>

### 정렬

글자 옆에 배치하는 아이콘은 가운데를 기준으로 정렬한다.

#### 올바른 예

![올바른 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/iconography-usage-sizing-5.svg)

아이콘을 글자 옆에 배치할 때는 가운데를 기준으로 정렬한다.

#### 잘못된 예

![잘못된 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/iconography-usage-sizing-6.svg)

아이콘을 글자의 기준선에 맞춰 정렬하지 않는다.
