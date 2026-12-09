# Gantt charts — 간트 차트

- 원문: [Gantt charts](https://www.carbondesignsystem.com/building-blocks/data-visualization/gantt-charts)
- 원문 갱신일: 원문에 표시 없음
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](README.md)에서 제외한 항목 이외의 본문·제목·이미지를 원문 순서대로 전체 번역했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

간트 차트는 프로젝트 작업을 시간 축 위에 시각화한다. 정해진 기간의 계획된 작업, 일정, 진행 상황을 보여 준다.

> **참고:** 아래 차트는 carbon-charts 라이브러리에 포함되어 있지 않다. 간트 차트는 오픈 소스 자산도 아니다.

<a id="card-component"></a>

## 카드 컴포넌트

카드는 간트 차트의 Y축에 놓인다. 카드는 작업 막대에 대한 추가 정보를 보여 준다. 카드는 펼쳐서 하위 작업의 세부 정보가 담긴 하위 카드를 포함할 수 있다.

![간트 - 카드 컴포넌트](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/card-component.png)

<a id="task-component"></a>

## 작업 컴포넌트

간트 차트에서 시간에 따라 추적하는 행동을 시각적으로 나타낸다. 행동을 완료하는 데 걸리는 시간과 시작 시점을 시간 기준으로 보여 준다.

![간트 - 카드 컴포넌트](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/task-component.png)

<a id="design-recommendations"></a>

## 디자인 권장 사항

간트 차트를 설계할 때는 대비가 강한 색의 작업 막대를 서로 이웃하게 두고, 비슷한 색은 서로 떨어지게 둔다. 작업에는 명확한 제목이 있어야 하며, 배정된 사용자를 모두 카드에 적는다.

![간트 - 카드 컴포넌트](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/design-recs.png)
