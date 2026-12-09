# Overflow content — 공간을 넘는 콘텐츠

- 원문: [Overflow content](https://www.carbondesignsystem.com/building-blocks/core/patterns/overflow-content)
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

공간을 넘는 콘텐츠란 사용 가능한 영역보다 긴 텍스트나 컴포넌트다. 인터페이스에 맞게 축소하거나 생략하거나 표시 범위를 제한한다.

<a id="truncation"></a>

## 말줄임

말줄임은 보통 컨테이너 크기를 넘는 정적 텍스트나 링크를 줄일 때 사용한다. 줄인 항목에는 생략 부호 ...를 표시한다. 이 부호는 원문 문자열에서 문자 세 개 이상을 생략했음을 나타내야 한다.

![말줄임에 브라우저 Tooltip을 사용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/BrowserTooltip.png)

말줄임에 브라우저 Tooltip을 사용한 예시다.

![문단의 끝부분을 생략한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Truncated-Paragraph.png)

문단의 끝부분을 생략한 예시다.

<a id="usage"></a>

### 사용 방법

말줄임은 다음 상황에 적합하다.

- Breadcrumb
- Pagination
- 긴 URL 링크
- 설명 문단 같은 텍스트 문단
- 사용자나 플랫폼이 생성한 긴 항목 이름을 줄이는 경우

페이지 헤더, 제목, 레이블, 오류 메시지, 검증 메시지, 알림에는 말줄임을 **사용하지 않는다**.

<a id="variations"></a>

### 변형

말줄임은 앞부분, 중간, 끝부분을 생략하는 세 가지 유형이 있다.

| 유형          | 목적                                                                                                                                                              |     | 기본 내용                  | 생략한 내용              |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | -------------------------- | ------------------------ |
| _앞부분 생략_ | 문자열의 시작에 사용한다. 이전 위치에서 이어지는 텍스트임을 나타낸다.                                                                                             |     | `123456789`                | `...56789`               |
| _중간 생략_   | 여러 문자열의 시작이나 끝은 서로 다르지만 중간 문자가 정확히 같을 때 사용한다. 문자열 끝에 생략 부호를 붙일 수 없는 구문이나 문자열을 줄이는 데도 사용할 수 있다. |     | `123400005678987600004321` | `1234...56789876...4321` |
| _끝부분 생략_ | 문자열이나 문단의 끝에 사용한다. 다른 위치에 내용이 더 있거나 일정한 패턴이 계속됨을 나타내거나, 긴 문자열을 줄일 때 사용한다.                                    |     | `123456789`                | `12345...`               |

<a id="ellipses-alone"></a>

#### 생략 부호만 사용하는 경우

생략 부호 하나로 축약된 콘텐츠를 나타낼 수도 있다. 이 유형은 hover 시 브라우저 Tooltip 대신 Overflow 메뉴를 제공해야 한다.

![생략 부호와 Overflow 메뉴로 Breadcrumb을 축약한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Ellipse.png)

생략 부호와 Overflow 메뉴로 Breadcrumb을 축약한 예시다.

<a id="code"></a>

### 코드

앞부분과 끝부분 말줄임을 사용하려면 아래의 해당 클래스를 지정하고, 줄인 텍스트에 hover했을 때 나타나는 브라우저 Tooltip을 채우도록 title을 추가한다. 어디부터 생략할지 계산할 수 있도록 컨테이너 또는 텍스트 요소 자체의 너비도 설정해야 한다.

| 유형          | 클래스                       |
| ------------- | ---------------------------- |
| _앞부분 생략_ | `.cds--text-truncate--front` |
| _끝부분 생략_ | `.cds--text-truncate--end`   |

<a id="example-usage"></a>

#### 사용 예시

```html
<div class="container">
  <span title="123456789" class="cds--front-line">123456789</span>
</div>
```

클립보드에 복사

```css
.container {
  width: 65px;
}
```

클립보드에 복사

```css
.cds--front-line {
  width: 100%;
  display: inline-block;
  direction: rtl;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}
```

클립보드에 복사

<a id="mid-line-truncation"></a>

#### 중간 생략

중간 생략에는 JavaScript가 필요하므로 전용 클래스가 없다. [CodePen 예제에서 구현 방법을 확인할 수 있다](https://codepen.io/team/carbon/pen/KRoBQe/).

<a id="show-more-buttons"></a>

## ‘더 보기’ 버튼

공간을 넘는 내용이 많을 때 Show more 버튼을 사용한다. 전체를 한 번에 표시하는 대신 사용자가 더 쉽게 읽을 수 있는 묶음으로 나누어 볼 수 있게 한다.

더 눈에 잘 띄고 행동을 유도할 수 있으므로 스크롤, 그라데이션, 페이드 대신 Show more 버튼을 사용한다. 필요하면 펼친 내용을 다시 숨기는 Show less도 제공할 수 있다. 성능을 고려해야 하는 경우 Load more로 제공할 수도 있다. 자세한 내용은 [Loading](https://www.carbondesignsystem.com/building-blocks/core/components/loading/guidelines)을 확인한다.

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 의견이나 질문, 기능 요청, 그 밖의 제안을 남겨 이 지침의 개선에 참여할 수 있다.
