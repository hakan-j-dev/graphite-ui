<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    ComboBox,
    MultiSelect,
    Dropdown,
    Modal,
    DatePicker,
    DatePickerInput,
    Search,
    Toggletip,
    ProgressBar,
    InlineLoading,
    Toggle,
    TextInput,
    Select,
    SelectItem,
    Button,
  } from "graphite-ui";
  const items = [
    { id: "a", text: "가람" },
    { id: "b", text: "나무" },
    { id: "c", text: "다람", disabled: true },
  ];
  let nativeSurface = $state(false);
  let open = $state(false);
  let submissions = $state(0);
  let searches = $state(0);
  let first = $state(true);
  let second = $state(false);
  let progress = $state<number>();
  let stage = $state<"finished" | "active">("active");
  let completed = $state(0);
</script>

<div data-form-spacing="compact">
  <div>
    <Button
      layout="inline"
      onclick={() => {
        nativeSurface = false;
        open = true;
      }}>일반 입력</Button
    >
    <Button
      layout="inline"
      onclick={() => {
        nativeSurface = true;
        open = true;
      }}>기본 대화상자</Button
    >
  </div>
  {#key nativeSurface}
    <Modal
      bind:open
      {nativeSurface}
      modalHeading="입력"
      primaryButtonText="확인"
      hasForm
      onsubmit={() => submissions++}
    >
      <div data-form-spacing="compact">
        <Search
          labelText="이름 검색"
          placeholder="이름 검색"
          onsearch={() => searches++}
        />
        <Dropdown {items} labelText="단일 선택" label="선택" />
        <ComboBox {items} labelText="검색 선택" placeholder="검색 선택" />
        <MultiSelect {items} labelText="다중 선택" label="선택" filterable />
        <DatePicker datePickerType="single"
          ><DatePickerInput id="day" labelText="날짜" /></DatePicker
        >
        <Toggletip iconDescription="자세히"
          ><a href="#details">도움말</a></Toggletip
        >
        <output data-testid="actions">{searches}/{submissions}</output>
      </div>
    </Modal>
  {/key}
  <Accordion type="single">
    <AccordionItem title="첫 항목" bind:open={first}>
      <input
        aria-label="항목 입력"
        onkeydown={(e) => {
          if (e.key === "Enter") second = true;
        }}
      />
    </AccordionItem>
    <AccordionItem title="둘째 항목" bind:open={second}>본문</AccordionItem>
  </Accordion>
  <Toggle
    id="long-toggle"
    labelText="표시"
    labelA="짧게"
    labelB="이름이 긴 항목도 함께 표시"
  />
  <ProgressBar value={progress} labelText="진행" />
  <InlineLoading
    status={stage}
    successDelay={150}
    onsuccess={() => completed++}
  />
  <button
    onclick={() => {
      progress = 40;
      stage = "finished";
    }}>진행률 표시</button
  >
  <button
    onclick={() => {
      progress = undefined;
      stage = "active";
    }}>다시 시작</button
  >
  <output data-testid="completed">{completed}</output>
  <form>
    <TextInput id="title" labelText="제목" value="가람" />
    <Select id="region" labelText="지역" selected="동부">
      <SelectItem text="동부" value="동부" /><SelectItem
        text="서부"
        value="서부"
      />
    </Select>
    <button type="reset">초기화</button>
  </form>
</div>
