# Loading — 로딩 / 접근성 (accessibility)

- 원문: [loading / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/loading/accessibility)
- 원문 갱신일: 2026-09-28
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

로딩 표시는 데이터를 가져오거나 느린 계산을 할 때 쓰며, 과정이 진행 중임을 사용자에게 알린다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

아래에 보인 특정 경우에는 디자인 주석이 필요하다. 하지만 표준 로딩 컴포넌트에는 Carbon이 이미 접근성을 반영했다.

로딩 컴포넌트는 일부러 조작하거나 이동할 수 없게 만들었으므로 키보드 접근성 고려 사항이 없다. 하지만 Carbon은 그 밖의 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="status-updates"></a>

### 상태 갱신

로딩 컴포넌트의 주된 접근성 고려 사항은 그 의미를 보조 기술에 전달하여 사용자가 상태 변화를 알게 하는 것이다. Carbon은 회전하는 바퀴 SVG 이미지의 `title` 값(보통 “loading”)을 드러내어 이를 구현한다.

![회전 아이콘이 화면에 나타나면 화면 낭독기 사용자는 “loading”을 듣는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-accessibility-1.png)

_회전 아이콘이 화면에 나타나면 화면 낭독기 사용자는 “loading”을 듣는다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

다음 경우에는 디자인 주석이 필요하다.

<a id="convey-when-loading-has-completed"></a>

### 로딩이 끝났음을 전달한다

로딩 표시가 사라지면 ‘로딩 중이 아님’ 또는 ‘완료’라는 두 번째 의미가 전달된다. 하지만 특히 로딩이 몇 초 넘게 걸릴 수 있을 때, 아이콘이 사라지는 것을 볼 수 없는 사용자에게는 시스템이 더 이상 “로딩 중”이 아니어서 쓸 수 있다는 것을 알려야 한다.

여러 방법이 있다. 로딩이 끝날 때 새 콘텐츠가 포커스를 받으면(예: 전체 페이지 로딩 뒤) 사용자는 시스템을 쓸 수 있게 되었음을 이해한다. 어떤 컴포넌트가 포커스를 받는지 주석으로 달면 제대로 구현된다.

![파일의 지우기 버튼에 '로딩이 끝나면 포커스를 받음' 주석이 있는 파일 업로더](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-accessibility-2.png)

_로딩이 끝난 뒤 포커스를 받는 제어 요소가 있으면 주석을 단다._

로딩 아이콘이 사라질 때 포커스를 옮기는 것이 알맞지 않으면, “finished”나 “loading complete” 같은 화면에 보이지 않는 상태 메시지로 정보를 드러내어 보조 기술로 사용자에게 전달할 수 있다.

!['로딩이 끝나면 보조 기술을 위한 Complete 상태 메시지를 만든다'는 주석](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-accessibility-3.png)

_개발자가 보조 기술에 프로그램상 전달해야 하는 정보를 주석으로 단다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- Carbon은 “assertive”로 설정한 `aria-live`로 로딩 상태를 보조 기술에 즉시 전달한다.
- Carbon은 로딩 아이콘에 SVG `title` 값을 제공하며, 이 값은 `aria-live` 구역으로 전달된다.
- 로딩 상태가 끝났음을 보조 기술에 전달해야 한다. “loading complete” 같은 보이지 않는 상태 메시지를 `aria-live` 구역에 넣거나 `role="status"`로 드러낼 수 있다. 또는 알맞은 요소로 포커스를 옮길 수 있다.
- Equal Access Toolkit의 [상태 메시지](https://www.ibm.com/able/toolkit/develop/dynamic-updates/#role-status) 정보를 참고한다.
