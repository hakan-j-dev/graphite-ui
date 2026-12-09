# File uploader — 파일 업로더 / 사용 지침 (guidelines)

- 원문: [file-uploader / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

파일 업로더로 사용자는 파일을 하나 이상 골라 특정 위치에 올릴 수 있다.

<a id="overview"></a>

## 개요

파일 업로더로 사용자는 자기 콘텐츠를 올릴 수 있다. 파일 업로더는 흔히 폼에 있지만 독립 요소로도 있을 수 있다. 파일 업로더 변형은 두 가지다. 기본 파일 업로더와 끌어 놓기 파일 업로더다.

<a id="variants"></a>

### 변형

| 변형                       | 작동 방식                                                                   |
| -------------------------- | --------------------------------------------------------------------------- |
| [파일 업로더](README.md)   | 행동 버튼을 클릭하면 파일 선택 대화 상자가 열리고, 파일을 하나 이상 올린다. |
| [끌어 놓기 파일 업로더](#) | 선택한 파일을 놓기 영역으로 바로 끌어 놓아 올린다.                          |

<a id="when-to-use"></a>

### 사용할 때

- 파일을 하나 이상 올릴 때
- 끌어 놓아 파일을 올릴 때
- 업로드 과정을 보여 줄 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

여러 파일을 올리면 올린 파일이 세로로 쌓이므로 모달 안에서 업로드를 쓰지 않는다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![파일 업로더 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-1.png)

_파일 업로더 구조_

1. **제목:** 업로드 구역을 설명하는 글이다.
2. **설명:** 사용자가 충분히 알고 선택하도록 돕는 글이다.
3. **버튼이나 놓기 영역 라벨:** 올릴 파일을 고르는 행동이다.
4. **올린 파일:** 업로드에 성공한 파일이다.
5. **x:** 삭제 `x` 아이콘은 올린 파일을 지운다.

<a id="sizing"></a>

### 크기 지정

버튼과 올린 파일은 높이가 같아야 한다. 파일 업로더가 다른 입력과 함께 폼에 있으면 일관성을 위해 폼 입력과 파일 업로더에 같은 높이를 쓴다.

![파일 업로더 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-2.png)

_파일 업로더 크기 지정_

| 파일 업로더 크기 | 높이(px/rem) | 사용 사례                                                |
| ---------------- | ------------ | -------------------------------------------------------- |
| Large            | 48/3         | 쓸 수 있는 공간이 넉넉할 때 이 크기를 고른다.            |
| Medium           | 40/2.5       | 기본 크기이며 가능하면 언제나 이 크기를 쓴다.            |
| Small            | 32/2         | 공간이 좁거나 길고 복잡한 폼에 파일 업로더를 둘 때 쓴다. |

<a id="alignment"></a>

### 정렬

버튼이나 놓기 영역을 올린 파일과 왼쪽 정렬한다. 여러 파일은 세로로 쌓인다.

![파일 업로더 왼쪽 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-3.png)

_파일 업로더 정렬_

<a id="placement"></a>

### 배치

파일을 올리는 행동으로 버튼을 넣을 때는 사용 사례에 따라 Primary나 Tertiary 버튼을 쓴다. 페이지에 이미 Primary 버튼이 있으면 주 행동과 충돌하지 않도록 파일 업로더에 Tertiary 버튼을 쓴다.

![파일 업로더 버튼 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-4.png)

_파일 업로더 버튼 배치_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="heading"></a>

#### 제목

- 사용자에게 업로드 구역의 목적을 알린다. “Upload files”가 파일 업로더에 나타나는 기본 글이다.
- 제목은 한 줄로 제한하여 짧고 간결하게 유지한다.

<a id="description"></a>

#### 설명

설명은 파일 크기나 형식의 제한을 사용자에게 알리는 데 도움이 된다.

<a id="button-or-drop-zone-label"></a>

#### 버튼이나 놓기 영역 라벨

- 버튼 라벨은 간결해야 하며 클릭할 때 일어날 행동을 설명해야 한다. “Add files”가 파일 업로더에 나타나는 기본 글이다.
- 놓기 영역 라벨은 파일을 놓기 영역으로 끌어 놓거나 버튼을 클릭하여 파일을 올릴 수 있다고 설명해야 한다.

<a id="uploaded-file-text"></a>

#### 올린 파일 글

올린 파일의 이름이다.

<a id="overflow"></a>

### 넘침

파일 이름이 상위 요소의 너비를 넘으면 줄임표(…)를 쓴다. 마우스를 올리면 툴팁이 나타나 파일 이름 전체를 보여 주어야 한다.

![파일 업로더 넘침 글](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-5.png)

_파일 업로더 넘침 글_

<a id="buttons"></a>

### 버튼

파일 업로더 버튼에 아이콘을 쓰는 것은 선택 사항이다. 버튼 라벨의 동사에 맞추어 아이콘을 고른다. 예를 들어 동사 “Add”에는 “Add” 아이콘을, 동사 “Upload”에는 “Upload” 아이콘을 쓴다.

![아이콘을 쓴 파일 업로더 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-4b.png)

_아이콘을 쓴 파일 업로더 버튼_

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="loading-states"></a>

### 로딩 상태

올리는 중인 파일에는 세 가지 상태가 있다. **로딩**, **성공**, **업로드 완료**다.

![파일 업로더 로딩 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-6.png)

_파일 업로더 로딩 상태_

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

파일을 붙잡은 채 마우스를 놓기 영역 경계 안 어디로든 끌고 오면 그 영역 안에 놓아 업로드를 시작할 수 있다.

![파일 업로더 놓기 영역 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-7a-1.png)

_파일 업로더 놓기 영역 클릭 대상_

올린 파일을 지우려면 “x”(삭제) 아이콘을 클릭한다.

![파일 업로더의 올린 파일 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-7b-1.png)

_파일 업로더의 올린 파일 클릭 대상_

<a id="keyboard"></a>

#### 키보드

**업로드 버튼이나 놓기 영역:**

- 파일 업로더 버튼이나 놓기 영역은 `Space`나 `Enter`를 눌러 실행할 수 있다.
- 파일 선택 대화 상자가 닫히면 포커스는 사용자가 보던 지점을 유지하며 대화 상자를 연 요소로 돌아가야 한다.

**올린 파일:**

- `Tab`을 누르면 포커스가 “x” 아이콘으로 옮겨 간다.
- “x” 아이콘에 포커스가 있을 때 `Space`나 `Enter`를 누르면 파일이 지워진다.

추가 키보드 상호작용은 [접근성 탭](accessibility.md)을 참고한다.

<a id="validation"></a>

### 유효성 검사

특정 파일을 올리지 못하면 오류 상태를 보여 준다. 메시지를 얼마나 자세히 써야 하는지에 따라 한 줄이나 여러 줄 오류 상태를 고를 수 있다. 오류 메시지는 사용자가 오류를 해결하도록 명확한 안내를 주어야 한다.

오류가 개별 파일이 아니라 파일 업로더 전체와 관련되면 인라인 오류 알림을 대신 쓸 수 있다.

![파일 업로더 유효하지 않음 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-8.png)

_파일 업로더 유효하지 않음 상태_

<a id="file-uploader"></a>

## 파일 업로더

파일 업로더는 전통적으로 행동 버튼을 클릭하여 파일 선택 대화 상자를 열고 파일을 하나 이상 올린다. 대화 상자에서 파일을 하나 이상 고르면 고른 파일이 페이지의 파일 업로더 아래에 채워진다. 업로드가 완료되기 전에 파일에 잠시 로딩 상태가 보일 수 있다.

![맥락 속 파일 업로더 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-10.png)

_맥락 속 파일 업로더 예시_

<a id="drag-and-drop-file-uploader"></a>

## 끌어 놓기 파일 업로더

끌어 놓기 파일 업로더는 파일을 놓기 영역으로 끌어 놓아 바로 올리는 데 쓴다. 또는 놓기 영역 안의 글 링크 설명을 클릭하여 파일 선택 대화 상자로 파일을 열 수도 있다.

놓기 영역 컴포넌트로 사용자는 페이지의 한 영역에 파일을 끌어 놓거나 버튼을 실행하여 파일을 올릴 수 있다. 기본적으로 끌어 놓기 파일 업로더는 놓기 영역에 여러 파일을 놓을 수 있다. 하지만 파일 하나만 올리도록 제한하는 기능도 제공한다.

![맥락 속 끌어 놓기 파일 업로더 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-10a.png)

_맥락 속 끌어 놓기 파일 업로더 예시_

<a id="uploading-multiple-files"></a>

### 여러 파일 올리기

파일을 놓기 영역으로 끌어 오면 놓기 영역 테두리의 색과 두께가 바뀌어 영역이 활성화되어 파일을 받을 준비가 되었음을 나타낸다. 또한 커서가 놓기 영역에 닿으면 올리려는 파일의 미리 보기로 바뀐다. 커서 변화 스타일은 사용하는 브라우저가 그린다.

![맥락 속 끌어 놓기 파일 업로더 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-10b.png)

_놓기 영역으로 끌어 오는 파일_

![맥락 속 끌어 놓기 파일 업로더 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-10c.png)

_여러 파일을 올릴 수 있을 때 업로드에 성공한 파일_

<a id="uploading-a-single-file"></a>

### 파일 하나 올리기

끌어 놓기 파일 업로더에서 요구 사항이 파일 하나만 허용하면 그 파일을 놓기 영역으로 끌어 와 올린다. 올리면 파일 하나를 올렸음을 보여 주도록 놓기 영역이 사라진다. 올린 파일을 지우려면 그 파일의 닫기 아이콘을 클릭한다.

![맥락 속 끌어 놓기 파일 업로더 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-usage-10d.png)

_파일 하나만 올릴 수 있을 때 업로드에 성공한 파일_
