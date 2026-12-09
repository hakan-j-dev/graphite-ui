# Common actions — 공통 행동

- 원문: [Common actions](https://www.carbondesignsystem.com/building-blocks/core/patterns/common-actions)
- 원문 갱신일: 2026-08-11
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

공통 행동은 여러 컴포넌트와 작업 흐름에서 반복해서 나타난다. 플랫폼 전체의 일관성을 유지하려면 아래에 설명한 방식으로만 각 행동을 적용해야 한다.

<a id="add"></a>

## 추가(Add)

추가는 기존 대상을 목록, 집합 또는 시스템에 넣는 행동이다. 예를 들어 폴더에 문서를 추가하는 경우가 이에 해당한다.

![데이터 테이블에서 아이콘이 있는 버튼으로 추가 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-7.png)

<a id="hierarchy-and-placement"></a>

### 계층 구조 및 배치

페이지에서 추가 행동이 얼마나 중요한지에 따라 강조 수준을 높음, 중간, 낮음으로 정할 수 있다. 예를 들어 강조 수준이 높은 행동에는 주요 버튼 하나를 사용하고, 나머지 행동에는 보조 버튼을 사용한다.

<a id="considerations"></a>

### 고려사항

안내 문구를 조금만 조정해도 사용자의 불확실성을 줄일 수 있다. 다음 사항을 검토한다.

- 추가 행동은 사용자에게 어떤 영향을 미치는가? 비용, 접근 권한 또는 법률에 관한 고려사항이 있는가?
- 사용자에게 이 행동을 수행할 올바른 권한이 있는가?
- 이 행동의 결과는 영구적인가?
- 처리에는 얼마나 걸리는가? 초, 분, 시간, 일 중 어느 수준인가?
- 행동이 실패하면 사용자는 무엇을 해야 하는가?
- 단일 대상을 처리하는가, 여러 대상을 일괄 처리하는가?

<a id="cancel"></a>

## 취소(Cancel)

취소는 현재 행동을 중단하고 해당 컴포넌트나 항목을 닫는다. 처리를 계속하지 않을 때 데이터 손상이나 손실과 같은 부정적인 결과가 생길 수 있다면 사용자에게 경고한다.

취소 행동에는 보조 버튼이나 링크를 사용한다.

![모달에서 취소 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-1.png)

<a id="clear"></a>

## 비우기(Clear)

비우기는 필드의 데이터를 지우거나 선택을 해제한다. 로그처럼 문서의 내용을 지우는 데도 사용할 수 있다. 라디오 버튼처럼 기본 선택이나 기본값이 있는 컨트롤은 해당 기본 선택이나 기본값으로 돌아간다.

필드, 항목 또는 값의 오른쪽에 `close` 아이콘을 사용한다.

![다중 선택 드롭다운과 검색 필드에서 비우기 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-2.png)

<a id="close"></a>

## 닫기(Close)

닫기는 현재 페이지, 창 또는 메뉴를 닫는다. 알림 같은 정보를 화면에서 없애는 데도 사용한다.

`close` 아이콘을 사용한다. 보통 요소의 오른쪽 위에 배치한다. 닫기를 버튼 안에서 사용하지 않는다.

![토스트 알림에서 닫기 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-3.png)

<a id="copy"></a>

## 복사(Copy)

복사는 선택한 대상과 동일한 새 사본을 만든다.

`copy` 아이콘을 사용한다. 클릭하거나 탭한 뒤에는 복사가 완료되었다는 “복사됨” 툴팁을 표시한다.

![코드 조각에서 복사 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-8.png)

<a id="delete"></a>

## 삭제(Delete)

삭제는 대상 자체를 없앤다. 삭제 행동은 쉽게 되돌릴 수 없으며, 일반적으로 결과가 영구적이다. 대상을 삭제할 때 데이터 손실 같은 부정적인 결과가 생길 수 있다면 사용자에게 경고한다. `delete` 또는 `trash can` 아이콘, 위험 버튼, 메뉴의 위험 행동 항목 중 하나를 사용한다. 행동을 확인하기 위한 경고가 필요하면 위험 모달을 사용한다.

![모달과 넘침 메뉴에서 삭제 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-4.png)

<a id="low-impact-deletion"></a>

### 영향이 낮은 삭제

삭제를 쉽게 되돌리거나 데이터를 쉽게 다시 만들 수 있을 때 사용한다. 이 경우에는 클릭하거나 탭하면 추가 경고 없이 데이터를 삭제한다.

<a id="moderate-impact-deletion"></a>

### 영향이 중간인 삭제

행동을 되돌릴 수 없거나 데이터를 쉽게 다시 만들 수 없을 때 사용한다. 여러 항목을 삭제할 때도 유용한 패턴이다.

삭제하면 어떤 일이 생기는지 설명하고 삭제 여부를 확인받는다.

<a id="high-impact-deletion"></a>

### 영향이 높은 삭제

데이터를 다시 만드는 데 비용이나 시간이 많이 들 때 사용한다. 많은 데이터를 삭제하거나, 삭제에 따라 다른 중요한 항목도 함께 없어지는 경우에도 사용한다.

대화상자를 표시하는 것에 더해, 삭제할 리소스의 이름을 사용자가 직접 입력하도록 한다. 이는 수동 확인 절차다.

<a id="post-deletion"></a>

### 삭제 후 처리

삭제가 끝나면 삭제한 데이터가 속해 있던 목록 화면으로 돌아간다. 목록이나 페이지에서 해당 데이터가 사라지는 것을 애니메이션으로 표현하고 성공 알림을 표시한다.

삭제에 실패하면 실패 사실을 알리는 알림을 표시한다. 가능하면 이메일 같은 다른 전달 경로로 두 번째 알림도 보낸다. 가능하면 데이터가 페이지에 다시 나타나는 것도 애니메이션으로 표현한다.

<a id="edit"></a>

## 편집(Edit)

편집은 데이터나 값을 변경할 수 있게 한다. 보통 편집 대상이나 입력 항목의 상태를 바꾼다.

메뉴 항목, 버튼 또는 `edit` 아이콘으로 편집 행동을 제공한다.

![데이터 테이블 셀에서 편집 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-9.png)

![넘침 메뉴에서 편집 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-10.png)

<a id="errors"></a>

## 오류(Errors)

오류는 행동이나 처리가 성공하지 못했을 때 발생한다. 오류 안내는 전체 페이지, 폼 필드, 알림 또는 모달에 표시할 수 있다. 무슨 일이 생겼는지 맥락을 설명하고, 작업을 계속할 수 있는 명확한 경로를 제공해야 한다.

![인라인 알림으로 오류를 안내하는 폼의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification-usage-3.png)

사용자를 이전 상태나 지원 페이지로 안내하거나 해결 방법을 제안하는 방식을 검토한다. 사실에 맞고 도움이 되는 안내를 제공한다.

텍스트 입력이나 폼 필드 오류처럼 공간이 작은 컴포넌트에서는 오류 처리의 공간과 배치를 더 신중하게 정해야 한다. 이런 경우에는 인라인 오류 안내를 검토한다.

<a id="content-guidelines"></a>

### 내용 작성 지침

짧고 사실에 맞으며 사용자를 돕는 표현을 쓴다. 무슨 일이 생겼고 사용자가 어떻게 해결할 수 있는지 설명한다.

전체 페이지와 큰 모달의 오류 메시지는 세 줄 이내로 작성한다. 폼 오류 메시지는 두 줄 이내로 작성한다.

<a id="next"></a>

## 다음(Next)

다음은 단계별 안내 화면처럼 순서가 있는 작업에서 다음 단계로 이동하는 행동이다.

[아이콘이 있는 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines#button-with-icon) 또는 단독 `forward` 아이콘으로 표현한다.

![아이콘이 있는 버튼으로 다음 단계 이동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-11.png)

<a id="refresh"></a>

## 새로 고침(Refresh)

화면에 표시된 내용이 원본과 더 이상 일치하지 않을 때 대상, 목록 또는 데이터 집합의 표시 내용을 다시 불러오는 행동이다.

`refresh` 아이콘이나 버튼을 사용한다.

![데이터 테이블 셀에서 편집 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-12.png)

<a id="remove"></a>

## 목록에서 제거(Remove)

이 행동은 목록이나 항목에서 대상을 뺀다. 대상 자체를 없애지 않는다는 점에서 삭제와 다르다. 여러 대상을 한 번에 제거할 수 있다.

![구조화된 목록에서 제거 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-5.png)

<a id="hierarchy-and-placement-2"></a>

### 계층 구조 및 배치

버튼, `subtract` 아이콘 또는 기호로 표현한다. 제거는 페이지의 주요 행동인 경우가 드물다. 따라서 지나치게 강조하지 않는다.

<a id="considerations-2"></a>

### 고려사항

- 제거 행동은 사용자에게 어떤 영향을 미치는가? 비용, 접근 권한 또는 법률에 관한 고려사항이 있는가?
- 사용자가 이 행동을 삭제와 혼동할 수 있다.
- 사용자에게 올바른 권한이 없을 수 있다.
- 결과가 영구적이라면 사용자에게 알린다.
- 처리에는 얼마나 걸리는가? 초, 분, 시간, 일 중 어느 수준인가?
- 제거에 실패하면 사용자는 무엇을 해야 하는가?
- 단일 대상을 처리하는가, 여러 대상을 일괄 처리하는가?

<a id="reset"></a>

## 재설정(Reset)

재설정은 값을 마지막 저장 상태로 되돌린다. 마지막 저장 상태에는 사용자가 가장 최근에 **적용(Apply)**을 클릭하거나 실행했을 때 저장된 값도 포함된다.

재설정은 일반적으로 링크로 제공한다.

![필터에서 재설정 행동을 제공하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/common-action-6.png)

<a id="feedback"></a>

## 피드백

[GitHub](https://github.com/carbon-design-system/carbon/issues/new/choose)에 피드백, 질문 또는 그 밖의 의견을 남겨 이 패턴의 개선에 참여할 수 있다.
