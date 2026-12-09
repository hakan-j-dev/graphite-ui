# Empty states — 빈 상태

- 원문: [Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)
- 원문 갱신일: 2026-08-11
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

빈 상태는 표시할 데이터가 없을 때 발생한다. 처음 사용하는 경우, 콘텐츠를 삭제한 경우, 데이터를 사용할 수 없는 경우가 대표적이다.

<a id="overview"></a>

## 개요

빈 상태는 사용자가 상황을 알고 지원받으며 생산적으로 작업을 계속하게 하는 단순하지만 매우 강력한 방법이다. 데이터가 있다면 무엇을 보게 될지 설명하고, 다음 단계에 대한 건설적인 안내를 제공할 수 있다.

상황에 맞는 안내를 적절한 양으로 제공하면, 특히 예상대로 작동하지 않을 때도 경험의 흐름을 매끄럽게 유지할 수 있다.

대부분은 평소라면 어떤 데이터가 표시될지 설명하는 기본 빈 화면에 익숙하다. 하지만 모든 상황을 같은 방식으로 해결할 수는 없다.

이 패턴은 다음 접근을 다룬다.

- 첫 사용, 사용자 행동 확인, 오류 관리를 위한 기본 빈 상태
- 인라인 문서, 온보딩, 시작용 콘텐츠처럼 첫 사용 빈 상태를 보완하거나 대체하는 더 자세한 접근

<a id="anatomy"></a>

## 구성

![주요 행동 버튼이 있는 기본 빈 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/1_Empty_state_annotation_fullpage_website_image_1120.png)

주요 행동 버튼이 있는 기본 빈 상태다.

1. **이미지 — 선택:** 상황과 관련된 비대화형 이미지를 선택적으로 제공한다.
2. **제목:** 짧고 간결하게 설명한다. 가능하면 긍정적인 문장으로 쓴다. 예를 들어 ‘데이터 자산이 없습니다’보다 ‘데이터 자산 추가부터 시작하세요’가 더 긍정적이다. ‘아직 데이터 자산이 없습니다’라고 쓸 수도 있다.
3. **본문:** 공간을 채우기 위해 다음에 무엇을 해야 하는지 명확하게 설명한다. 왜 비어 있는지, 다음 단계를 수행하면 어떤 이점이 있는지도 설명할 수 있다. 주요 행동은 다음 세 방법으로 안내할 수 있다.

- 본문 아래에 둔 주요 행동 버튼으로 안내한다.
- 본문 안에 주요 행동 링크를 포함한다.
- 아래 예시처럼 기존 UI 요소를 가리켜 안내한다. 요소의 위치와 앞으로 작업을 수행할 방법을 가르칠 수 있다는 장점이 있다.

1. **주요 행동 — 본문 링크 또는 버튼, 선택:** 앞서 본문에서 안내한 주요 행동이다.
2. **보조 행동 — 선택:** 자세한 문서 보기 같은 보조 행동이 있으면 본문 아래 링크로 제공한다.

![UI 요소를 클릭하도록 안내하는 기본 빈 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/2_Empty_state_annotation_datatable_website_image_1120.png)

UI 요소를 클릭하도록 안내하는 기본 빈 상태다.

<a id="designing-with-empty-states"></a>

## 빈 상태 설계

빈 상태는 뒤늦게 처리하는 요소로 취급되기 쉽다. 하지만 신중히 설계하면 매끄러운 사용자 경험의 핵심이 된다. 사용자가 생산적으로 작업을 계속할 수 있도록 현재 맥락에 필요한 만큼의 정보를 제공한다.

설계 과정에서 다음 질문을 검토한다.

- 페이지, 타일, 데이터 테이블, 사이드 패널에 내용이 없으면 어떻게 보일 것인가?
- 이 상황을 해결하기 위해 사용자가 취할 수 있는 단계는 무엇인가?
- 대신 보여줄 수 있는 유용한 콘텐츠가 있는가?
- 이 상황을 더 흥미롭고 도움이 되는 경험으로 바꿀 수 있는가?

설계 단계에서 팀과 함께 가능한 선택지를 폭넓게 검토한다. 각 빈 공간에 가장 적절하고 유용한 내용을 마련해야 한다.

<a id="when-to-use"></a>

### 사용할 때

빈 상태는 여러 이유로 발생하며 이유에 따라 다른 처리가 필요할 수 있다.

상황과 제공하는 내용의 균형을 맞춘다. 내용이 많다고 더 좋은 해결책은 아니다. 페이지에 정보가 늘면 인지 부담도 늘어난다. 특히 제품의 첫 사용에서 중요하므로 자세한 교육은 주요 기능이나 더 복잡한 상황을 위해 남겨 둔다.

다음 표는 상황별 사용자 요구에 맞는 접근을 제안한다.

**기본 빈 상태**

<table>
  <tr>
    <th><p>유형</p></th>
    <th><p>사용 사례</p></th>
    <th><p>목표</p></th>
    <th><p>사용할 때</p></th>
  </tr>
  <tr>
    <td><p>데이터 없음</p></td>
    <td><p>첫 사용, 아직 데이터가 없음</p></td>
    <td><p>데이터를 추가하거나 사용할 수 있게 되면 페이지에 무엇이 나타날지 이해한다. 직접 데이터를 추가하는 방법도 이해한다.</p></td>
    <td><p>단순한 상황이나 짧은 안내가 더 적합한 보조 기능에 사용한다.</p></td>
  </tr>
  <tr>
    <td><p>사용자 행동</p></td>
    <td><p>사용자 행동에 따른 피드백을 제공한다. 예시는 다음과 같다.</p>
<ul>
<li>검색 결과 없음</li>
<li>처리 완료 확인</li>
</ul></td>
    <td><p>검색어와 필터를 조정하여 검색을 계속하는 방법을 이해한다.</p>
<p>처리가 성공적으로 완료되었음을 이해한다.</p></td>
    <td><p>처리가 성공적으로 완료되었음을 이해한다. 사용자 조작에 따른 피드백이 필요할 때 사용한다.</p></td>
  </tr>
  <tr>
    <td><p>오류 관리</p></td>
    <td><ul>
<li>권한 문제</li>
<li>시스템 문제</li>
<li>설정 필요</li>
</ul></td>
    <td><p>문제를 이해한다. 수정할 수 있다면 필요한 행동이나 해결 선택지를 알 수 있다.</p></td>
    <td><p>문제가 있거나 개입·문제 해결이 필요할 때 더 자세하고 구체적인 안내로 지원한다.</p></td>
  </tr>
</table>

<a id="where-to-use"></a>

### 표시 위치

빈 상태는 누락된 데이터의 맥락을 유지하면서 원래 데이터가 있어야 할 공간에 표시한다. 대시보드, 데이터 테이블, 타일, 전체 페이지, 사이드 패널 등 앱이 데이터를 표시하는 어디서나 발생할 수 있다.

선택할 접근과 배치는 상황, 페이지 구조, 현재 맥락에서 가장 적합한 방식에 따라 달라진다.

<a id="visual-guidelines-for-smaller-empty-spaces"></a>

### 작은 빈 공간의 시각 지침

작은 타일과 사이드 패널에는 다음 지침과 아래 배치를 사용한다.

**요소 정렬**

요소를 하나의 묶음으로 왼쪽 정렬한다. 작은 타일 안의 빈 상태는 예외다. 이때 이미지는 가운데 두고 그 아래 텍스트와 주요 행동을 왼쪽 정렬한다. 빈 상태가 일반 콘텐츠와 너무 비슷해 사용자가 지나치는 것을 막기 위한 예외다. 작은 공간의 중앙 이미지는 사용자 행동이 필요할 수 있는 상태에 주의를 끈다.

**이미지 선택 시 고려사항**

- 상황에 관련된 이미지를 선택한다.
- 빈 공간의 크기에 맞춰 이미지 크기도 정한다. 공간이 제한되면 텍스트만 사용한다.

**여러 빈 상태**

여러 빈 상태가 동시에 보일 수 있으면 주요 행동에 Tertiary 버튼을 권장한다. UI에 주요 버튼이 여러 개 나타나는 상황을 피할 수 있다.

![작은 타일의 빈 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/3_Empty_state_small_tile_website_image_736.png)

작은 타일의 빈 상태다.

![사이드 패널의 빈 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/4_Empty_state_sidepanel_mock_website_image_736.png)

사이드 패널의 빈 상태다.

<a id="visual-guidelines-for-larger-empty-spaces"></a>

### 큰 빈 공간의 시각 지침

큰 공간에서는 배치 선택에 여유가 있다. 아래 지침과 예시를 참고하고 상황에 가장 적합한 방식을 판단한다.

**요소 정렬**

요소를 묶어 왼쪽 정렬한다. 선택한 이미지에 따라 다양한 배치를 사용할 수 있다.

![빈 상태의 배치 선택지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/5_Layout_types_website_image_736.png)

**배치·위치 선택**

큰 빈 상태에서 요소 묶음의 위치는 두 가지 방식이 있다.

- 왼쪽 여백을 더 넓게 둔다.
- 왼쪽 정렬한 묶음 전체를 빈 공간 중앙에 둔다.

**이미지 위치 선택**

큰 빈 상태의 이미지는 두 위치에 둘 수 있다.

- 제목 위: 일반적으로 가로가 긴 이미지에 더 적합하다.
- 요소 묶음 왼쪽: 일반적으로 세로가 긴 이미지에 더 적합하다.

**이미지 선택 시 고려사항**

- 상황에 관련된 이미지를 선택한다.
- 빈 공간의 크기에 맞춰 이미지 크기도 정한다. 공간이 제한되면 텍스트만 사용한다.

![큰 타일에서 넓은 여백 또는 묶음 중앙 배치를 사용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/6_large_tile_blocked_out_website_image_736.png)

큰 타일의 빈 상태 배치다. 넓은 여백이나 묶음 중앙 배치를 사용한다.

![테이블에서 넓은 여백 또는 묶음 중앙 배치를 사용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/7_data_table_blocked_out_website_image_736.png)

테이블의 빈 상태 배치다. 넓은 여백이나 묶음 중앙 배치를 사용한다.

![전체 페이지에서 넓은 여백 또는 묶음 중앙 배치를 사용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/8_full_page_blocked_out_website_image_736.png)

전체 페이지의 빈 상태 배치다. 넓은 여백이나 묶음 중앙 배치를 사용한다.

<a id="best-practices"></a>

#### 모범 사례

- **빈 상태는 평소 표시할 요소를 대체해야 한다.** 예를 들어 테이블의 빈 상태는 테이블 전체를 대체하며 열 헤더와 푸터도 표시하지 않는다. 화면 읽기 프로그램이 ‘내용이 없다’는 안내에 도달하기 전에 빈 테이블 전체를 읽는 것을 피할 수 있다. 검색 결과가 없는 경우에도 아래 콘텐츠를 빈 상태 메시지로 대체한다.
- **한 공간에 동시에 표시될 빈 상태의 수를 고려한다.** 여러 위젯이 있는 대시보드에서 여러 위젯의 로딩이 실패하면, 일러스트 아이콘을 반복한 빈 상태가 같은 효과를 내지 못할 수 있다. 이때는 텍스트만 있는 빈 상태가 더 적합할 수 있다.

<a id="types-of-empty-states"></a>

## 빈 상태 유형

<a id="no-data-empty-states"></a>

### 데이터 없음

첫 사용에서 가장 익숙한 유형이다. 데이터를 채우면 공간에 무엇이 나타날지 설명하고 사용자가 데이터를 채우기 위해 취할 다음 단계를 안내한다.

![주요 행동 버튼이 있는 기본 빈 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/9_Empty_state_full_page_real_content_website_image_1120.png)

주요 행동 버튼이 있는 기본 빈 상태다.

![UI 요소를 클릭하도록 안내하는 기본 빈 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/10_Empty_state_data_table_real_content_website_image_1120.png)

UI 요소를 클릭하도록 안내하는 기본 빈 상태다.

<a id="do"></a>

#### 권장 사항

- 단순한 상황이나 짧은 안내가 적합한 보조 기능에 기본 빈 상태를 사용한다.
- 데이터가 있을 때 공간에 무엇이 표시될지 구체적으로 설명한다.
- 빠르게 읽고 행동할 수 있도록 짧게 쓴다.
- 실행 가능한 다음 단계가 있으면 본문에 직접 링크를 넣거나 주요 행동 버튼을 제공한다. 또는 클릭해야 할 UI 요소를 안내한다.

<a id="dont"></a>

#### 피할 사항

- 한 빈 상태에서 여러 선택지를 다루지 않는다. 가능한 행동이 여러 개면 가장 중요한 것을 골라 집중한다.
- 사용자가 아직 이해하지 못할 제품 전용 용어를 쓰지 않는다.
- 앱의 다른 영역에 관한 내용을 넣지 않는다. 현재 맥락을 유지한다.
- 사용자를 막다른 곳으로 안내하지 않는다. 도움이 되는 다음 단계가 있으면 포함한다.

<a id="user-action-empty-states"></a>

### 사용자 행동

사용자 행동의 결과로 생기는 빈 상태다. 예시는 다음과 같다.

- 검색 결과가 없음을 알리는 메시지
- 처리나 과제 묶음이 성공적으로 완료되었음을 알리는 확인

이 메시지가 나타난 이유와 이후의 단계를 설명한다. 예를 들어 검색 결과가 없으면 검색어와 필터를 조정하도록 제안한다. 보조 행동으로 문서 링크를 제공하는 것도 적합할 수 있다.

![검색 결과가 없음을 알리는 메시지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/11_Empty_state_search_no_results_website_image_736.png)

검색 결과가 없음을 알리는 메시지의 예시다.

다음 단계가 없거나 추가 설명이 필요하지 않은 상황도 있으므로 어떤 내용이 유용할지 판단한다. 예를 들어 사용자가 경보를 설정했지만 발생한 경보가 없다면 설정이 안 된 것이 아니라 주의가 필요한 일이 없는 것이다. 이런 경우에는 추가 설명이 필요하지 않다.

![다음 단계가 필요하지 않은 기본 빈 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/12_Empty_state_tabs_website_image_736.png)

다음 단계가 필요하지 않은 기본 빈 상태다.

<a id="error-management-empty-states"></a>

### 오류 관리

데이터가 있지만 어떤 이유로 표시할 수 없을 때도 빈 상태가 발생한다. 사용자가 스스로 편안하게 해결할 수 있도록 더 구체적인 안내를 제공하는 것이 도움이 된다.

왜 데이터가 없는지, 사용자가 이를 해결하려면 무엇을 할 수 있는지, 어떤 조건에서 데이터가 나타나는지 설명한다. 쉬운 말을 쓴다. 이는 Jakob Nielsen의 아홉 번째 사용성 원칙인 *사용자가 오류를 인식하고 진단하고 복구하도록 돕기*에 해당한다.

오류 메시지는 코드가 아닌 쉬운 말로 표현하고, 문제를 정확하게 알리며, 해결책을 건설적으로 제안해야 한다.

— Jakob Nielsen, 사용자 인터페이스 설계를 위한 10가지 사용성 원칙

다음은 기본 빈 상태로 다룰 수 있는 오류 관리 상황이다.

| 오류 유형            | 데이터가 없는 이유                                       | 사용자가 할 수 있는 일                                                |
| -------------------- | -------------------------------------------------------- | --------------------------------------------------------------------- |
| _권한 문제_          | 데이터를 볼 권한이 없다.                                 | 접근 권한을 요청하는 단계나 절차를 제안한다.                          |
| _시스템 문제_        | 관련 시스템의 문제 때문에 데이터를 제공할 수 없다.       | 무슨 일이 생겼는지 확인하는 방법을 설명한다. 활동 로그 조회가 예시다. |
| _설정 필요_          | 데이터에 접근하기 위한 추가 설정이 필요할 수 있다.       | 필요한 설정을 설명하고 사용자가 시작할 첫 단계를 제공한다.            |
| _지원하지 않는 행동_ | 예를 들어 지원하지 않는 파일 형식을 업로드하려는 경우다. | 지원하는 파일 형식을 설명한다.                                        |

![시스템 문제를 빈 상태로 안내하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/13_Empty_state_system_error_website_image_1120.png)

시스템 문제를 빈 상태로 안내하는 예시다.

<a id="do-2"></a>

#### 권장 사항

- 어떤 정보를 제공할 수 있는지 팀과 함께 검토한다.
- 수정할 수 있다면 실행 가능한 다음 단계를 제공한다. 본문에 직접 링크를 넣거나 주요 행동 버튼을 제공하여 빠르게 실행하게 한다. 또는 클릭해야 할 요소를 안내한다.
- 직접적이고 쉬운 말로 상황을 설명한다.
- 사용자를 존중한다. 농담하거나 가볍게 취급하는 표현을 쓰지 않는다.
- 이미지는 상황을 반영해야 한다. 심각한 문제일 수 있다는 점을 고려하여 선택한다.

<a id="dont-2"></a>

#### 피할 사항

- 앱의 다른 영역에 관한 내용을 넣지 않는다. 현재 맥락을 유지한다.
- 막다른 곳으로 안내하지 않는다. 항상 해결 경로를 제공하려고 한다.
- 여러 해결 방법이 있으면 위계를 만들어 무엇이 주요 행동인지 분명히 한다.

오류 메시지 작성의 자세한 지침은 Nielsen Norman Group의 [오류 메시지 지침](https://www.nngroup.com/articles/error-message-guidelines/)을 확인한다.

오류 상태를 위한 패턴 지침은 현재 계획 중이다. 기여하려면 [기여 지침](https://www.carbondesignsystem.com/getting-started/contributing/overview)을 확인한다.

<a id="in-depth-alternatives"></a>

## 더 자세한 대안

교육용 콘텐츠는 첫 사용자가 방향을 잡고 시작하도록 도울 수 있다. 빈 공간을 긍정적이고 생산적인 경험으로 바꾸는 또 다른 방법이다.

페이지의 주요 리소스에는 더 교육적인 접근이 도움이 되고, 보조 리소스에는 기본 빈 상태만으로 충분할 수 있다는 점을 기준으로 접근을 선택한다.

**대안적 접근**

<table>
  <tr>
    <th><p>유형</p></th>
    <th><p>사용 사례</p></th>
    <th><p>목표</p></th>
    <th><p>사용할 때</p></th>
  </tr>
  <tr>
    <td><p>인라인 문서</p></td>
    <td><ul>
<li>앱이나 기능의 첫 사용</li>
<li>데이터 비우기 또는 삭제 후</li>
<li>설정이 필요한 경우</li>
</ul></td>
    <td><p>기능을 이해할 수 있도록 페이지를 자세히 소개하고, 시작을 위한 행동을 적어도 하나 제공한다.</p></td>
    <td><p>주요 기능을 소개할 때 사용 이점을 보여줄 수 있다. 자세한 교육 정보가 참여를 유도하는 데 도움이 될 수 있다.</p></td>
  </tr>
  <tr>
    <td><p>온보딩</p></td>
    <td><p>첫 사용</p></td>
    <td><p>빈 상태에서 현재 맥락의 온보딩 흐름을 시작하여 앱의 해당 영역을 더 깊이 이해하게 한다.</p></td>
    <td><p>개념의 자세한 설명이나 작업 순서 안내 등 생산성을 높이는 정보가 필요한 주요 기능을 소개할 때 사용한다.</p>
<p>온보딩은 보통 선택 사항이므로 기본 빈 상태와 함께 제공해야 한다.</p></td>
  </tr>
  <tr>
    <td><p>시작용 콘텐츠</p></td>
    <td><p>첫 사용</p></td>
    <td><p>사용자가 데이터를 직접 조작하고 시험하면서 시스템을 배울 수 있다.</p>
<p>기본 설정 작업을 미리 처리하여 빠르게 생산적인 작업을 시작하게 한다.</p></td>
    <td><p>복잡한 상황에서 학습과 설정에 드는 시간을 크게 줄일 수 있으므로 좋은 선택이다.</p></td>
  </tr>
</table>

<a id="in-line-documentation"></a>

### 인라인 문서

인라인 문서는 첫 사용을 위한 기본 빈 상태를 확장한 것이다. 주요 기능을 처음 소개할 때 자세한 설명과 이점을 제공하면 특히 유용하다. 데이터로 채워진 공간의 이미지를 포함하면 관심과 사용을 유도할 수 있다. 점진적 정보 공개 방식으로 더 자세한 문서 링크를 제공할 수도 있다.

**인라인 문서의 고려사항**

- 테스트에서 기능이나 개념을 이해하지 못하는 것으로 나타나면 더 자세한 설명으로 사용을 유도할 수 있다.
- 제품 이미지를 사용하면 최신 상태로 유지해야 하므로 기본 빈 상태보다 유지관리가 더 필요할 수 있다. 앱을 번역한다면 현지화 이미지도 추가로 관리해야 할 수 있다.
- 한 기능으로 내용을 한정한다. 앱의 다른 영역을 설명하지 않는다. 여러 행동이 가능하면 가장 중요한 것을 선택해 집중한다.

![인라인 빈 상태의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/14_Empty_state_inline_doc_website_image_1120.png)

인라인 빈 상태의 예시다.

<a id="onboarding"></a>

### 온보딩

온보딩 서비스는 빈 상태를 보완하거나 사용자를 안내하는 여러 상황별 앱 내부 안내 방법을 제공한다.

빈 상태 메시지를 보충하면서 작업 흐름을 단계별로 안내하면 사용자가 빠르게 익숙해질 수 있다. 투어는 기능 위치, 주요 작업의 세부 정보, 사용 이점을 알려줄 수 있다. 온보딩은 선택 사항이므로 기본 빈 상태와 함께 제공해야 한다.

![온보딩 안내의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/15_Empty_state_onboarding_website_image_1120.png)

온보딩 안내의 예시다.

<a id="considerations-for-onboarding"></a>

#### 온보딩의 고려사항

- 빈 상태가 있어도 사용자가 기능을 시도하지 않는다고 지표에 나타나면 추가 정보가 필요할 수 있다. 빈 상태를 온보딩의 시작점으로 활용하여 작업 과정을 안내할 수 있다.
- 외부 온보딩 서비스를 사용하면 언제든 지표를 확인하고 내용을 바로 수정하여 배포할 수 있다.
- 온보딩은 보통 선택 사항이므로 기본 빈 상태와 함께 제공해야 한다.
- 유지관리와 이를 지속하는 데 필요한 책임과 노력도 고려한다.

  온보딩 패턴 지침은 현재 계획 중이다. 사용자 요구에 맞는 설계 방법을 고르는 기준, 문구 작성 요령, 일반적인 모범 사례를 포함할 예정이다. 기여하려면 [기여 지침](https://www.carbondesignsystem.com/getting-started/contributing/overview)을 확인한다.

<a id="starter-content"></a>

### 시작용 콘텐츠

새 사용자가 빠르고 부담 없이 시작할 수 있도록 미리 만든 콘텐츠를 제공하는 것도 빈 공간을 다루는 방법이다.

<a id="pre-built-content-for-apps"></a>

#### 앱용 사전 제작 콘텐츠

예제 데이터로 주요 기능을 직접 다루고 배울 기회를 제공한다. 심각한 결과 없이 내용을 살펴보고 수정하거나 삭제해 볼 수 있다. 개인화가 가능하다면 더 긍정적인 경험을 만들 수 있다.

![미리 만든 콘텐츠가 있으면 챗봇 만들기를 쉽게 시작할 수 있다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/16_Empty_state_prebuilt_content_website_image_736.png)

미리 만든 콘텐츠가 있으면 챗봇 만들기를 쉽게 시작할 수 있다.

인터페이스를 탐색해도 심각한 결과가 생기지 않는다고 느끼면, 탐색하지 않는 사람보다 더 많이 배우고 더 긍정적으로 받아들일 가능성이 높다. 좋은 소프트웨어는 낯선 것을 시도하고, 되돌아가고, 다시 다른 것을 시도하는 과정을 스트레스 없이 할 수 있게 한다.

— Jenifer Tidwell, Designing Interfaces, O’Reilly Media, 2011년, 9쪽

<a id="pre-configured-kits-and-workflows"></a>

#### 미리 구성한 키트와 작업 흐름

시작용 콘텐츠에는 미리 구성한 키트와 작업 흐름도 포함된다. 코드와 API 자격 증명이 포함된 키트는 빠르게 시작하는 경로를 제공할 수 있다.

서비스 설정을 자동화한 작업 흐름으로 제공하여 길고 반복적인 설정의 번거로움을 줄일 수도 있다.

<a id="considerations-for-starter-content"></a>

#### 시작용 콘텐츠의 고려사항

- 사용자에게 가장 유익한 작업 흐름 사전 구성이 무엇인지 제품 팀 전체가 미리 계획해야 한다.
- 사용자가 시작용 콘텐츠를 삭제할 수 있다면 그 이후를 위한 기본 빈 상태도 준비해야 한다.

<a id="accessibility"></a>

## 접근성

빈 상태의 일러스트는 대부분 장식 이미지로 간주되므로 화면 읽기 프로그램이 건너뛰도록 한다.

장식 이미지는 실용적이거나 정보적인 목적 없이 시각적 빈 공간을 채우기 위해 포함한 이미지다. 장식 이미지 안에 정보를 넣지 않는다.

[웹 콘텐츠 접근성 지침](https://www.w3.org/WAI/tutorials/images/decorative/)은 장식 이미지에 빈 `alt`를 제공하거나 `role`을 `presentation`으로 지정하도록 요구한다. 빈 `alt`의 지원 범위가 더 넓으므로 WCAG 지침에 맞추고, 지원이 더 보편화되기 전까지 `role`을 `presentation`으로 지정하는 방식은 피할 것을 권장한다.

<a id="related"></a>

## 관련 문서

<a id="components"></a>

### 컴포넌트

- [Button — 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- [Data table — 데이터 테이블](https://www.carbondesignsystem.com/building-blocks/core/components/data-table)
- [Tile — 타일](https://www.carbondesignsystem.com/building-blocks/core/components/tile)

<a id="patterns"></a>

### 패턴

- 오류 상태 — 향후 제공
- 온보딩 — 향후 제공

<a id="references"></a>

## 참고 자료

- Jakob Nielsen, [오류 메시지 지침](https://www.nngroup.com/articles/error-message-guidelines/), Nielsen Norman Group, 2001년
- Jakob Nielsen·Page Labuheimer, [앱 설계의 대표적인 실수 10가지](https://www.nngroup.com/articles/top-10-application-design-mistakes/), Nielsen Norman Group, 2019년
- Jenifer Tidwell, Designing Interfaces, O’Reilly Media, 제2판, 2011년
- [웹 콘텐츠 접근성 지침](https://www.w3.org/WAI/standards-guidelines/wcag/), W3C, 2018년
- Kathryn Whitenton, [검색 결과 없음 페이지의 세 가지 지침](https://www.nngroup.com/articles/search-no-results-serp/), Nielsen Norman Group, 2014년

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 의견이나 질문, 기능 요청, 그 밖의 제안을 남겨 이 지침의 개선에 참여할 수 있다.
