# Motion — 움직임 / 움직임 구성 (choreography)

- 원문: [motion / choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/motion/choreography.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

Carbon의 움직임은 디지털 경험에 생동감을 더하고, 사용자가 상호작용하도록 안내하며, 여러 경험에 걸쳐 일관된 움직임과 시간 조절을 제공한다.

<a id="paths"></a>

## 경로

Carbon의 요소는 그리드 위에서 춤추듯 움직인다. 이동 경로는 그리드의 선을 따라가며 대각선으로는 이동하지 않는다.

[![경로 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_jgoaaek6)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_jgoaaek6)

화면에서 요소를 확장하거나 이동할 때 가로 애니메이션과 세로 애니메이션의 시작 시간에 차이를 두어 모서리가 둥근 경로를 만든다.

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_jgoaaek6)

[![경로 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_mn5rj9pw)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_mn5rj9pw)

그리드에서 항목을 제거할 때 가장자리의 썸네일이 컨테이너 밖으로 나갔다가 다시 들어오면 부드러운 전환이 만들어진다.

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_mn5rj9pw)

[![경로 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_3en5b830)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_3en5b830)

그리드의 항목을 정렬하거나 섞을 때는 항상 모서리가 둥근 경로를 사용하여 움직임을 시각적으로 정돈한다.

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_3en5b830)

<a id="composition"></a>

## 구성

한 화면에서 애니메이션이 있는 여러 요소가 함께 있거나 서로 상호작용한다면, 이 요소들이 함께 작동하고 일관된 경험을 이루도록 해야 한다. 그래야 사용자가 위치와 경로를 더 잘 파악하고 집중할 수 있다.

<a id="consistency"></a>

### 일관성

<a id="semantic-consistency"></a>

#### 의미의 일관성

요소가 같은 의미를 전달하거나 같은 기능을 수행하면 같은 움직임을 사용한다. 반대로 의미나 기능이 다르면 움직임도 다르게 한다. 이렇게 하면 움직임의 의미가 강화되고 사용자가 인터페이스에 더 능숙해진다.

아래 예에서 데이터 표의 행 확장과 드롭다운 열기는 모두 꺾쇠 아이콘을 사용하며, 틈에 숨겨진 콘텐츠를 보여 준다는 비슷한 의도가 있다. 따라서 같은 움직임 스타일인 업무용 움직임과 같은 가속·감속 방식인 등장·표준 가속·감속을 사용해야 한다. 다만 크기가 다르므로 지속 시간에는 약간의 차이가 있어야 한다.

[![의미의 일관성 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_sagqi4ai)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_sagqi4ai)

데이터 표 확장과 드롭다운 비교

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_sagqi4ai)

<a id="spatial-consistency"></a>

#### 공간의 일관성

요소와 화면 사이의 공간적 관계와 정보 계층에 주의한다. 시각적으로 비슷한 요소도 각각의 공간적 위치를 명확히 하려면 서로 다른 움직임이 필요할 수 있다.

[![공간의 일관성 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_y12c3w2u)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_y12c3w2u)

새 콘텐츠 패널이 더 높은 층에 있으면 ‘미끄러지는’ 움직임으로 패널과 그 안의 콘텐츠가 함께 이동한다. 위에 새 층이 생길 때는 항상 아래의 콘텐츠를 어둡게 한다.

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_y12c3w2u)

[![공간의 일관성 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_3neh7v17)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_3neh7v17)

새 콘텐츠 패널이 같은 층에 있으면 ‘밀어내는’ 움직임으로 마스크를 통해 내부 콘텐츠를 드러낸다.

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_3neh7v17)

<a id="intentional-inconsistency"></a>

#### 의도적인 불일치

시각적으로 비슷한 동작에 서로 다른 움직임을 신중하게 사용하면 의미나 의도의 차이를 강조할 수 있다. 일반적으로 등장 방향으로 계속 전진하는 움직임은 긍정을 뜻하고, 등장 움직임을 반대로 되돌리는 움직임은 취소를 뜻한다.

[![의도적인 불일치 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_nezauvly)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_nezauvly)

의미를 강화하는 데 움직임을 사용한다. 이 예에서 긍정 동작은 부정 동작과 다른 모달 퇴장 움직임을 실행한다.

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_nezauvly)

<a id="continuity"></a>

### 연속성

움직임은 화면과 경험 사이에 연속성을 만드는 데 도움이 된다. 자연스러운 전환을 만들 수 있도록 제목 패널이나 버튼처럼 여러 화면이 공유하는 요소에 주의한다.

[![연속성 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_79e8hspk)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_79e8hspk)

여러 화면이 공유하는 요소는 여러 층으로 이루어진 정보 구조에서 사용자를 효과적으로 안내할 수 있다.

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_79e8hspk)

<a id="sequence-and-stagger"></a>

### 순서와 시간차

여러 요소에 애니메이션을 적용해야 한다면 모든 요소를 한 번에 표시하지 말고 시간에 차이를 두어 등장시킨다. 그러면 사용자가 콘텐츠와 배치를 이해하는 데 도움이 된다.

예를 들어 표의 콘텐츠가 20 ms의 시간차로 등장하도록 하면 인지 부담이 크게 줄어든다. 시간차를 두는 요소의 수에 따라 지연 시간을 조절하여 전체 시간이 500 ms 이내가 되도록 한다.

가능하다면 페이지 콘텐츠의 로딩에 순서를 둔다. 정적 콘텐츠와 헤더처럼 가장 안정적인 콘텐츠부터 시작한다. 기본 버튼이나 계산 결과처럼 가장 중요한 정보로 마무리하여 사용자의 주의를 해당 정보에 모은다.

콘텐츠의 등장을 구성할 때는 다음과 같은 콘텐츠 유형별 권장 순서를 따른다. 모든 경험에 모든 범주가 있는 것은 아니다.

| 순서 | 범주              | 예                                         |
| ---- | ----------------- | ------------------------------------------ |
| 1    | 정적 콘텐츠       | UI 셸, 상단 탐색과 측면 탐색               |
| 2    | 정적 콘텐츠(본문) | 제목, 텍스트 콘텐츠, 이미지                |
| 3    | 동적 콘텐츠       | 데이터 표의 콘텐츠, 데이터베이스 쿼리 결과 |
| 4    | 기본 작업         | 기본 작업 버튼                             |
| 5    | 애니메이션 콘텐츠 | 데이터 시각화                              |
