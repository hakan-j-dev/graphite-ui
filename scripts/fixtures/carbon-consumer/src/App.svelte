<script lang="ts">
  import {
    Button,
    TextInput,
    Checkbox,
    Dropdown,
    DatePicker,
    DatePickerInput,
    Modal,
    Accordion,
    AccordionItem,
  } from "graphite-ui";
  import type { TextInputValue } from "graphite-ui/TextInput.svelte";

  let name = $state<TextInputValue>("");
  let checked = $state(false);
  let selectedId = $state("one");
  let date = $state("");
  let open = $state(false);
  let saved = $state(false);
</script>

<main>
  <h1>독립 Svelte 앱</h1>
  <p>설치한 패키지의 컴포넌트와 CSS만 사용하는 검증 화면입니다.</p>
  <TextInput id="name" labelText="이름" bind:value={name} />
  <Checkbox labelText="동의" bind:checked />
  <Dropdown
    labelText="선택"
    items={[
      { id: "one", text: "첫 번째" },
      { id: "two", text: "두 번째" },
    ]}
    bind:selectedId
  />
  <DatePicker datePickerType="single" dateFormat="Y-m-d" bind:value={date}>
    <DatePickerInput labelText="날짜" placeholder="YYYY-MM-DD" />
  </DatePicker>
  <Accordion>
    <AccordionItem title="상세">패키지의 접기와 펼치기</AccordionItem>
  </Accordion>
  <Button onclick={() => (open = true)}>대화상자 열기</Button>
  <output aria-label="입력 결과"
    >{name}|{checked}|{selectedId}|{date}|{saved}</output
  >
</main>
<Modal
  bind:open
  modalHeading="저장 확인"
  primaryButtonText="저장"
  secondaryButtonText="취소"
  iconDescription="닫기"
  onsubmit={() => {
    saved = true;
    open = false;
  }}
>
  입력한 이름: {name}
</Modal>

<style>
  :global(body) {
    color: var(--cds-text-primary);
    background: var(--cds-background);
    font-family: Arial, sans-serif;
  }
  main {
    display: grid;
    gap: 1.5rem;
    max-width: 36rem;
    padding: 1rem;
    margin-inline: auto;
  }
  h1 {
    font-size: 1.5rem;
  }
  output {
    overflow-wrap: anywhere;
  }
</style>
