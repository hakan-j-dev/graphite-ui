# Code snippet — 코드 조각 / 접근성 (accessibility)

- 원문: [code-snippet / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet/accessibility)
- 원문 갱신일: 2026-09-09
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

코드 조각은 복사하여 코드 파일에 넣을 수 있는 문자열이나 재사용 가능한 작은 코드 블록이다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작과 그 밖의 여러 접근성 고려 사항을 내장한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

세 변형 모두 `Space`나 `Enter`로 코드 조각을 복사할 수 있다. 화살표 키로 스크롤 막대를 조작할 수 있다.

![인라인 코드 조각 키보드 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-accessibility-6.png)

기본적으로 각 인라인 코드 조각은 `Tab`으로 이동하고 `Space`나 `Enter`로 복사한다.

![탭 정지 위치가 2개인 한 줄 코드 조각 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-accessibility-7.png)

한 줄 코드 조각의 탭 정지 위치에서는 왼쪽·오른쪽 화살표 키로 스크롤할 수 있다.

![여러 줄 코드 조각 키보드 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-accessibility-8.png)

여러 줄 코드 조각의 버튼은 `Tab`으로 이동하고 `Space`나 `Enter`로 실행한다.

<a id="labeling-and-updates"></a>

### 라벨과 갱신

Carbon은 복사 버튼의 기본 라벨과 툴팁 동작을 제공한다. 복사 성공 안내와 더 보기 기능의 갱신도 Carbon이 처리한다.

![버튼에 마우스를 올리면 'copy to clipboard' 툴팁이 나타난다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-accessibility-9.png)

코드 조각의 버튼은 마우스 올림이나 포커스 때 라벨을 드러낸다.

![실행한 버튼에 'copied!' 메시지가 보인다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-accessibility-10.png)

버튼 실행 결과는 글로 제공한다.

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 이 점을 기억한다.

- the inline code text is implemented as a button so its text can be copied
- single line snippets take an additional tabstop to support arrow key scrolling
