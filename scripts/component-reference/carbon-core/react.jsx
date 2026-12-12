import React from "react";
import { createRoot } from "react-dom/client";
import * as C from "@carbon/react";

const items = ["가람", "나무"];
const modal = new URLSearchParams(location.search).has("modal");
function Examples() {
  const [open, setOpen] = React.useState(true);
  if (modal)
    return (
      open && (
        <C.Modal
          open={open}
          onRequestClose={() => setOpen(false)}
          passiveModal
          modalHeading="상세"
        >
          내용
        </C.Modal>
      )
    );
  return (
    <>
      <div data-case="ui-shell">
        <C.Header aria-label="목록">
          <C.HeaderName href="#" prefix="">
            목록
          </C.HeaderName>
        </C.Header>
      </div>
      <div data-case="accordion">
        <C.Accordion>
          <C.AccordionItem title="목록">내용</C.AccordionItem>
        </C.Accordion>
      </div>
      <div data-case="ai-label">
        <C.AILabel>
          <C.AILabelContent>내용</C.AILabelContent>
        </C.AILabel>
      </div>
      <div data-case="breadcrumb">
        <C.Breadcrumb>
          <C.BreadcrumbItem href="#">목록</C.BreadcrumbItem>
          <C.BreadcrumbItem isCurrentPage>항목</C.BreadcrumbItem>
        </C.Breadcrumb>
      </div>
      <div data-case="button">
        <C.Button>등록</C.Button>
      </div>
      <div data-case="checkbox">
        <C.Checkbox id="check" labelText="확인" />
      </div>
      <div data-case="code-snippet">
        <C.CodeSnippet type="single">123</C.CodeSnippet>
      </div>
      <div data-case="contained-list">
        <C.ContainedList size="md" label="목록">
          <C.ContainedListItem>항목</C.ContainedListItem>
        </C.ContainedList>
      </div>
      <div data-case="content-switcher">
        <C.ContentSwitcher>
          <C.Switch text="하나" />
          <C.Switch text="둘" />
        </C.ContentSwitcher>
      </div>
      <div data-case="date-picker">
        <C.DatePicker datePickerType="single">
          <C.DatePickerInput
            id="date"
            labelText="날짜"
            placeholder="mm/dd/yyyy"
          />
        </C.DatePicker>
      </div>
      <div data-case="dropdown">
        <C.Dropdown id="drop" label="선택" titleText="목록" items={items} />
      </div>
      <div data-case="file-uploader">
        <C.FileUploader
          size="sm"
          labelTitle="첨부"
          labelDescription="파일 첨부"
          buttonLabel="선택"
        />
      </div>
      <div data-case="form">
        <C.Form>
          <C.TextArea id="memo" labelText="메모" rows={3} />
        </C.Form>
      </div>
      <div data-case="inline-loading">
        <C.InlineLoading status="finished" description="완료" />
      </div>
      <div data-case="link">
        <C.Link href="#">열기</C.Link>
      </div>
      <div data-case="list">
        <C.OrderedList>
          <C.ListItem>항목</C.ListItem>
        </C.OrderedList>
      </div>
      <div data-case="loading">
        <C.Loading withOverlay={false} />
      </div>
      <div data-case="menu">
        <C.OverflowMenu>
          <C.OverflowMenuItem itemText="열기" />
        </C.OverflowMenu>
      </div>
      <div data-case="menu-buttons">
        <C.MenuButton size="md" label="작업">
          <C.MenuItem label="열기" />
        </C.MenuButton>
      </div>
      <div data-case="multiselect">
        <C.MultiSelect id="multi" label="선택" titleText="목록" items={items} />
      </div>
      <div data-case="notification">
        <C.InlineNotification kind="error" title="오류" subtitle="내용" />
      </div>
      <div data-case="number-input">
        <C.NumberInput id="number" label="수량" value={1} />
      </div>
      <div data-case="pagination">
        <C.Pagination totalItems={50} pageSizes={[10, 20]} pageSize={10} />
      </div>
      <div data-case="popover">
        <C.Popover open align="bottom-start">
          <button>열기</button>
          <C.PopoverContent>내용</C.PopoverContent>
        </C.Popover>
      </div>
      <div data-case="progress-bar">
        <C.ProgressBar value={40} label="진행" />
      </div>
      <div data-case="progress-indicator">
        <C.ProgressIndicator>
          <C.ProgressStep label="처음" />
          <C.ProgressStep label="다음" />
        </C.ProgressIndicator>
      </div>
      <div data-case="radio-button">
        <C.RadioButton id="radio" name="radio" labelText="선택" value="a" />
      </div>
      <div data-case="search">
        <C.Search size="lg" labelText="검색" placeholder="검색" />
      </div>
      <div data-case="select">
        <C.Select id="select" labelText="목록">
          <C.SelectItem text="가람" value="a" />
        </C.Select>
      </div>
      <div data-case="slider">
        <C.Slider id="slide" value={50} min={0} max={100} labelText="비율" />
      </div>
      <div data-case="structured-list">
        <C.StructuredListWrapper>
          <C.StructuredListBody>
            <C.StructuredListRow>
              <C.StructuredListCell>내용</C.StructuredListCell>
            </C.StructuredListRow>
          </C.StructuredListBody>
        </C.StructuredListWrapper>
      </div>
      <div data-case="tabs">
        <C.Tabs>
          <C.TabList aria-label="목록">
            <C.Tab>하나</C.Tab>
            <C.Tab>둘</C.Tab>
          </C.TabList>
        </C.Tabs>
      </div>
      <div data-case="tag">
        <C.Tag type="blue">선택</C.Tag>
      </div>
      <div data-case="text-input">
        <C.TextInput id="text" labelText="이름" />
      </div>
      <div data-case="tile">
        <C.Tile>목록</C.Tile>
      </div>
      <div data-case="toggle">
        <C.Toggle id="toggle" labelText="선택" labelA="꺼짐" labelB="켜짐" />
      </div>
      <div data-case="toggletip">
        <C.Toggletip>
          <C.ToggletipButton label="정보">
            <svg aria-hidden="true" width="16" height="16" />
          </C.ToggletipButton>
          <C.ToggletipContent>내용</C.ToggletipContent>
        </C.Toggletip>
      </div>
      <div data-case="tooltip">
        <C.Tooltip label="내용">
          <button aria-label="정보">
            <svg width="16" height="16" aria-hidden="true" />
          </button>
        </C.Tooltip>
      </div>
      <div data-case="tree-view">
        <C.TreeView label="목록" hideLabel>
          <C.TreeNode id="tree" label="항목" />
        </C.TreeView>
      </div>
    </>
  );
}
createRoot(document.querySelector("main")).render(<Examples />);
