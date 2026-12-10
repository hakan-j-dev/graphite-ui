# 컴포넌트 사용 기준

패키지가 제공하는 UI의 용도, 동작, 접근성과 컴포넌트별 예외를 모은다. 공통 높이, 글자 역할, 아이콘, 간격, 색상과 화면 전환점은 [기초 규칙](../foundations.md)을 따른다. 입력 순서와 업무 규칙은 소비자에서 정한다.

## 읽고 갱신하는 방법

- 컴포넌트를 쓰거나 고칠 때 해당 문서에서 용도, 현재 동작과 예외를 확인한다. 문서의 `Carbon 원본 규격`은 확인한 버전의 참고 기록이며 소비자의 채택 결정과 구분한다. 실제 공통 규격은 기초 규칙 한곳에서 관리한다.
- 원본 확인과 적용은 [Carbon 확인과 적용](../README.md#carbon-확인과-적용)을 따른다. 문서가 없으면 확인한 범위로 새로 작성한다. 현재 Carbon Svelte 구현을 고칠 때는 `https://svelte.carbondesignsystem.com/components/<컴포넌트명>.md`도 읽고 설치 버전에 맞는 API와 동작을 확인한다.
- 원본 버전이 달라지거나 기록과 실제 동작이 다르면 해당 출처와 구현을 다시 확인한다. 참고 문서 전체는 [references/docs](../../references/docs/README.md)에 있고, 제품의 채택 결정과 원문은 별도로 관리한다.
- 문서는 공통 규격을 다시 적지 않고 역할 이름과 링크를 쓴다. 컴포넌트 고유의 크기나 예외는 이유와 함께 이곳에 남긴다.

## 정리된 컴포넌트

| 컴포넌트(코드)                                                                                                | 문서                                               | 확인한 범위                                            |
| ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------ |
| Accordion, AccordionItem, AccordionSkeleton                                                                   | [accordion.md](accordion.md)                       | 전체 공개 계약, 단일·다중 열기, lazy, 중첩과 Skeleton  |
| AILabel, AILabelContent, AILabelActions                                                                       | [ai-label.md](ai-label.md)                         | 기본·inline·7크기·설명·작업·되돌리기와 원본 배치       |
| Loading                                                                                                       | [loading.md](loading.md)                           | 기본·작은 크기, 오버레이, 지연과 원본 모션             |
| OrderedList, UnorderedList, ListItem                                                                          | [list.md](list.md)                                 | 기본·네이티브 번호와 중첩·expressive·이벤트            |
| Breadcrumb, BreadcrumbItem, BreadcrumbSkeleton                                                                | [breadcrumb.md](breadcrumb.md)                     | 현재 위치·슬롯 링크·슬래시·반응형과 Skeleton           |
| Link                                                                                                          | [link.md](link.md)                                 | 전체 링크 API, 상태·아이콘·네이티브 전달               |
| ProgressBar                                                                                                   | [progress-bar.md](progress-bar.md)                 | 진행률·불확정 모션·완료·오류와 도움말                  |
| ProgressIndicator, ProgressStep, ProgressIndicatorSkeleton                                                    | [progress-indicator.md](progress-indicator.md)     | 단계 상태·선택 바인딩·동적 등록·키보드와 Skeleton      |
| StructuredList, Body, Cell, Head, Input, Row, Skeleton                                                        | [structured-list.md](structured-list.md)           | 구조 목록·단일/다중 선택·폼·상태와 Skeleton            |
| Slider, RangeSlider, SliderSkeleton, RangeSliderSkeleton                                                      | [slider.md](slider.md)                             | 수치·범위·눈금·세로 방향·폼과 전체 상태                |
| TreeView                                                                                                      | [tree-view.md](tree-view.md)                       | 선택·체크·가상화·키보드·명령과 내부 노드               |
| SkeletonText, SkeletonPlaceholder, SkeletonIcon                                                               | [skeleton.md](skeleton.md)                         | 문단·제목·사용자 치수와 원본 로딩 모션                 |
| Tabs, Tab, TabContent, TabsVertical, TabsSkeleton, TabsVerticalSkeleton                                       | [tabs.md](tabs.md)                                 | 전체 선택·동적 목록·키보드·스크롤·세로 탭              |
| PageHeader, Box, Text, Heading, Section, Stack                                                                | [page-header.md](page-header.md)                   | 전체 슬롯·배치·의미 수준·본문 탭 문맥과 네이티브 전달  |
| Portal, FloatingPortal                                                                                        | [portal.md](portal.md)                             | 렌더 대상·위치·방향 잠금·리스너 수명                   |
| Popover                                                                                                       | [popover.md](popover.md)                           | 정렬·caret·표면·외부 클릭·Escape                       |
| TooltipIcon                                                                                                   | [tooltip-icon.md](tooltip-icon.md)                 | 아이콘 설명·지연·인계·포털                             |
| Tooltip, TooltipFooter                                                                                        | [tooltip.md](tooltip.md)                           | 상호작용 설명·트리거·포커스·포털                       |
| Toggletip, ToggletipFooter                                                                                    | [toggletip.md](toggletip.md)                       | 클릭 설명·내용 행동·포털·역상 문맥                     |
| FileUploader, Filename, FileUploaderButton, FileUploaderDropContainer, FileUploaderItem, FileUploaderSkeleton | [file-uploader.md](file-uploader.md)               | 파일 선택·드롭·검증·상태·네이티브 폼과 전체 버튼 변형  |
| TextArea, TextAreaSkeleton, FluidTextAreaSkeleton                                                             | [text-area.md](text-area.md)                       | 전체 여러 줄 API, 글자 수·상태·Fluid와 폼              |
| Select, SelectItem, SelectItemGroup, SelectSkeleton, FluidSelectSkeleton                                      | [select.md](select.md)                             | 네이티브 선택·타입 바인딩·그룹·AI·복원·Fluid와 폼      |
| Button, ButtonSet, ButtonSkeleton, ActionSet, BadgeIndicator, ButtonGroup                                     | [button.md](button.md)                             | 전체 API·상태·배지·Skeleton·묶음과 배치 문맥           |
| Modal, ComposedModal, ModalHeader, ModalBody, ModalFooter                                                     | [modal.md](modal.md)                               | 전체 계약·하위 부품·서비스 어댑터와 포커스·스크롤      |
| ActionSheet, ActionSheetHeader, ActionSheetItem                                                               | [action-sheet.md](action-sheet.md)                 | 하단 작업 선택·취소·두 표면과 키보드 조작              |
| StatusIndicator·DefinitionTooltip                                                                             | [status-indicator.md](status-indicator.md)         | 상태 표시 패턴, 모양·이름과 접근성                     |
| Search, SearchSkeleton, FluidSearchSkeleton                                                                   | [search.md](search.md)                             | 전체 API·크기·확장·이벤트·폼·Fluid와 서비스 검색 조합  |
| Checkbox, CheckboxGroup, CheckboxSkeleton                                                                     | [checkbox.md](checkbox.md)                         | 전체 선택·혼합·그룹·AI 설명·폼·키보드와 Skeleton       |
| Toggle, ToggleSkeleton                                                                                        | [toggle.md](toggle.md)                             | 전체 스위치 계약·폼·상태와 Skeleton                    |
| RadioButton, RadioButtonGroup, RadioButtonSkeleton                                                            | [radio-button.md](radio-button.md)                 | 단일 선택·AI 설명·폼·키보드·동적 이름과 Skeleton       |
| Tile, ClickableTile, RadioTile, TileGroup, SelectableTile, SelectableTileGroup, ExpandableTile                | [tile.md](tile.md)                                 | 전체 API·AI·대비·아이콘 flag·선택·펼침·업무 조합       |
| CopyButton                                                                                                    | [copy-button.md](copy-button.md)                   | 복사·비동기 결과·오류·피드백·포커스 복구               |
| CodeSnippet, CodeSnippetSkeleton                                                                              | [code-snippet.md](code-snippet.md)                 | 코드 표현·펼침·스크롤·복사와 Skeleton                  |
| CopyInput, CopyInputSkeleton, FluidCopyInputSkeleton                                                          | [copy-input.md](copy-input.md)                     | 읽기 전용 값·가림·복사·Fluid와 Skeleton                |
| TextInput, PasswordInput, TextInputSkeleton, FluidTextInputSkeleton, PasswordInputSkeleton                    | [text-input.md](text-input.md)                     | 전체 입력·AI·되돌리기·Fluid 도움말·글자 수·입력 조합   |
| NumberInput, NumberInputSkeleton, FluidNumberInputSkeleton                                                    | [number-input.md](number-input.md)                 | 전체 숫자 API·AI·복원·로케일·증감·검증과 Fluid         |
| Dropdown, DropdownSkeleton, FluidDropdownSkeleton                                                             | [dropdown.md](dropdown.md)                         | 전체 단일 선택 API, 가상 목록·읽기 전용·Fluid와 상태   |
| ComboBox, ComboBoxSkeleton, FluidComboBoxSkeleton                                                             | [combo-box.md](combo-box.md)                       | 검색·선택·키보드·가상 목록·폼과 AI 설명                |
| ListBox, ListBoxField, ListBoxMenu, ListBoxMenuIcon, ListBoxMenuItem, ListBoxSelection                        | [list-box.md](list-box.md)                         | 목록 입력의 공용 표면·스크롤·선택·장식·가상화          |
| MultiSelect, MultiSelectSkeleton, FluidMultiSelectSkeleton                                                    | [multi-select.md](multi-select.md)                 | 일반·검색형 다중 선택·그룹·폼·포털과 AI 설명           |
| Pagination, PaginationNav, PaginationSkeleton                                                                 | [pagination.md](pagination.md)                     | 항목 범위·페이지·크기 선택·축약 이동·키보드와 Skeleton |
| DatePicker·Input·Skeleton·FluidSkeleton, TimePicker·Select·Skeleton·FluidSkeleton                             | [date-picker.md](date-picker.md)                   | 전체 날짜·시간 API·달력·AI·Fluid·네이티브 폼           |
| Form, FluidForm, FormGroup, FormItem, FormLabel                                                               | [form.md](form.md)                                 | 전체 폼 API·action·문맥·아홉 입력의 AI·Fluid 조합      |
| InlineNotification, ToastNotification, ActionableNotification, Callout, NotificationQueue                     | [notification.md](notification.md)                 | 전체 계약·닫기·타이머·큐·포커스와 서비스 알림 조합     |
| InlineLoading                                                                                                 | [inline-loading.md](inline-loading.md)             | 사용 안내, 규격, 접근성                                |
| ContainedList, ContainedListItem                                                                              | [contained-list.md](contained-list.md)             | 전체 API·행동·제목·링크와 크기                         |
| ContentSwitcher, Switch, SwitchPanel                                                                          | [content-switcher.md](content-switcher.md)         | 전체 API·바인딩·패널·아이콘과 키보드                   |
| Tag, TagSkeleton, SelectableTag, TagSet, TooltipDefinition                                                    | [tag.md](tag.md)                                   | Tag 전체 API·분기·슬롯·그룹 연동과 설명                |
| DataTable, Table 계열, DataTableSkeleton, Toolbar 계열, TableScroll                                           | [data-table.md](data-table.md)                     | 전체 API·정렬·선택·확장·가상화와 AI 네 범위            |
| TableDecoratorRow, TableSlugRow, TableExpandRow, TableExpandedRow                                             | [data-table.md](data-table.md)                     | 공식 React의 AI·이전 slug·선택·확장 행 조합            |
| Header, HeaderName, HeaderUtilities, HamburgerMenu, SkipToContent                                             | [ui-shell-header.md](ui-shell-header.md)           | 사용 지침·사양·접근성, 새 구현의 독립 검증             |
| AppShell, Content                                                                                             | [ui-shell-content.md](ui-shell-content.md)         | 원본 본문 여백과 요청한 왼쪽 패널 전환 연결            |
| SideNav, SideNavItems, SideNavLink 등                                                                         | [ui-shell-left-panel.md](ui-shell-left-panel.md)   | 사용 지침·사양·접근성, 새 구현의 독립 검증             |
| HeaderAction, HeaderGlobalAction, HeaderActionLink, HeaderPanel·Links·Link·Divider                            | [ui-shell-right-panel.md](ui-shell-right-panel.md) | 사용 지침·사양·접근성, 새 구현의 독립 검증             |
| Menu, MenuItem 계열, OverflowMenu, MenuButton, ComboButton, ContextMenu 계열                                  | [menu.md](menu.md)                                 | 전체 API·선택·하위 메뉴·포커스와 트리거                |

`TimePicker`는 날짜 선택, `OverflowMenu`는 메뉴 문서에 포함한다. 아이콘의 공통 선택과 규격은 [기초 규칙](../foundations.md)을 따른다.
