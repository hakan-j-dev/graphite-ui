# File uploader — 파일 업로더 / 접근성 (accessibility)

- 원문: [file-uploader / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

파일 업로더로 사용자는 파일을 하나 이상 골라 특정 위치에 올릴 수 있다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

파일 업로더에는 접근성 주석이 필요 없다. 하지만 Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

파일 업로더의 두 변형 모두 파일을 올리고 지우는 버튼을 제공한다. 놓기 대상 “Drag and drop files here…”도 일반 버튼과 같은 키보드 상호작용을 제공한다(`Tab`으로 이동, `Enter`나 `Space`로 실행). 파일을 더하면 각 파일 이름 뒤의 삭제(“x”) 버튼을 실행하여 지울 수 있다.

![파일 업로더 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-accessibility-1.png)

_놓기 영역도 표준 키보드 상호작용에 반응하는 버튼이다._

![파일 두 개를 첨부한 파일 업로더](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-accessibility-2.png)

_올린 파일은 각 “x” 버튼으로 탭 이동하여 실행하면 지울 수 있다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- ‘Drag files’ 영역은 키보드 조작을 지원하도록 버튼으로 만든다.
- 파일 업로드에 관한 오류 메시지는 보조 기술에 전달되어야 한다.
- 사용자가 어떤 파일이 지워질지 알도록 Delete 버튼에 올린 파일 이름을 프로그램상 연결해야 한다.
