<script lang="ts">
  import Form, { type FormActionEntry } from "graphite-ui/Form.svelte";
  import FluidForm from "graphite-ui/FluidForm.svelte";
  import FormGroup from "graphite-ui/FormGroup.svelte";
  import FormItem from "graphite-ui/FormItem.svelte";
  import FormLabel from "graphite-ui/FormLabel.svelte";
  import TextArea from "graphite-ui/TextArea.svelte";
  import NumberInput from "graphite-ui/NumberInput.svelte";
  import Select from "graphite-ui/Select.svelte";
  import SelectItem from "graphite-ui/SelectItem.svelte";
  import Dropdown from "graphite-ui/Dropdown.svelte";
  import Button from "graphite-ui/Button.svelte";
  import type { Action } from "svelte/action";

  let mounted = $state(true);
  let invalid = $state(false);
  let disabled = $state(false);
  let message = $state(true);
  let noMargin = $state(false);
  let legend = $state(true);
  let override = $state(false);
  let version = $state("처음");
  let formRef = $state<HTMLFormElement | null>(null);
  let fluidRef = $state<HTMLFormElement | null>(null);
  let submits = $state(0);
  let resets = $state(0);
  let clicks = $state(0);
  let groupClicks = $state(0);
  let labelClicks = $state(0);
  let formKeys = $state(0);
  let fluidSubmits = $state(0);
  let actionLog = $state<string[]>([]);

  const track: Action<HTMLFormElement, string> = (node, parameter) => {
    actionLog.push(`적용:${parameter}:${node.tagName}`);
    return {
      update: () => actionLog.push("업데이트"),
      destroy: () => actionLog.push(`해제:${parameter}`),
    };
  };
  const plain: Action<HTMLFormElement> = () => {
    actionLog.push("적용:매개변수없음");
    return { destroy: () => actionLog.push("해제:매개변수없음") };
  };
  const noop: Action<HTMLFormElement> = () => {
    actionLog.push("적용:반환없음");
  };
  const updateOnly: Action<HTMLFormElement, { value: string }> = () => ({
    update: () => actionLog.push("업데이트"),
  });
  const actions = $derived<FormActionEntry[]>([
    [track, version],
    plain,
    noop,
    [updateOnly, { value: version }],
  ]);
  const described = $derived(
    override ? { "aria-describedby": "external-description" } : {},
  );
  const inputClass =
    "inline-full border border-border-strong bg-field text-text-primary p-03 type-body-compact-01 focus:outline-2 focus:outline-focus disabled:text-text-disabled";
</script>

<section aria-label="Form 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">
    Form · FluidForm · FormGroup · FormItem · FormLabel
  </h2>
  <div class="flex flex-wrap gap-05">
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (invalid = !invalid)}>그룹 오류 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (disabled = !disabled)}>그룹 비활성 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (message = !message)}>그룹 설명 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (noMargin = !noMargin)}>그룹 여백 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (legend = !legend)}
      >그룹 제목 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (override = !override)}>설명 연결 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (version = version === "처음" ? "변경" : "처음")}
      >Action 매개변수 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (mounted = !mounted)}>Form 마운트 전환</Button
    >
  </div>
  <output data-testid="form-events"
    >제출 {submits}, 초기화 {resets}, 클릭 {clicks}, 키 {formKeys}, 그룹 {groupClicks},
    레이블 {labelClicks}, Fluid 제출 {fluidSubmits}</output
  >
  <output data-testid="form-actions">{actionLog.join(" | ")}</output>
  <output data-testid="form-refs"
    >기본 {formRef?.tagName ?? "없음"}, Fluid {fluidRef?.tagName ??
      "없음"}</output
  >
  <p id="external-description">호출자가 지정한 그룹 설명입니다.</p>
  {#if mounted}
    <Form
      bind:ref={formRef}
      {actions}
      data-testid="standard-form"
      name="preview-form"
      onsubmit={(event) => {
        event.preventDefault();
        submits++;
      }}
      onreset={() => resets++}
      onclick={() => clicks++}
      onkeydown={() => formKeys++}
    >
      <FormGroup
        {invalid}
        {disabled}
        {message}
        {noMargin}
        legendText={legend ? "관련 입력 묶음" : ""}
        legendId="form-group-legend"
        messageText="여러 줄로 이어지는 그룹 설명과 오류 문구입니다. 입력을 바꿔도 원본이 제공하는 설명 연결과 자연스러운 높이를 유지합니다."
        {...described}
        data-testid="form-group"
        onclick={() => groupClicks++}
      >
        <div data-form-spacing="compact">
          <FormItem data-testid="form-item">
            <FormLabel
              id="form-name"
              data-testid="form-label"
              onclick={() => labelClicks++}>이름</FormLabel
            >
            <input
              id="form-name"
              name="name"
              value="기본 이름"
              required
              class={inputClass}
            />
          </FormItem>
          <FormItem>
            <FormLabel
              id="ignored-label-target"
              for="form-note"
              data-testid="override-label">연락 메모</FormLabel
            >
            <input
              id="form-note"
              name="note"
              value="기본 메모"
              class={inputClass}
            />
          </FormItem>
          <div class="flex flex-wrap gap-05">
            <Button expressive={true} type="submit" layout="inline"
              >폼 제출</Button
            >
            <Button
              expressive={true}
              type="reset"
              kind="secondary"
              layout="inline">폼 초기화</Button
            >
          </div>
        </div>
      </FormGroup>
    </Form>
  {/if}
  <FormGroup
    noMargin
    aria-labelledby="external-legend"
    legendText="외부 연결 제목"
    message
    messageText="직접 aria-describedby가 없으면 생성한 설명을 연결합니다."
    data-testid="override-group"
  >
    <FormItem
      ><FormLabel data-testid="generated-label">자동 식별자 레이블</FormLabel
      ></FormItem
    >
  </FormGroup>
  <FluidForm
    bind:ref={fluidRef}
    data-testid="fluid-form"
    onsubmit={(event) => {
      event.preventDefault();
      fluidSubmits++;
    }}
  >
    <FormGroup data-testid="fluid-group">
      <div data-form-spacing="compact">
        <div class="relative block-09" data-testid="fluid-label-container">
          <FormLabel id="fluid-custom" data-testid="fluid-label"
            >Fluid 일반 레이블</FormLabel
          ><input
            id="fluid-custom"
            aria-label="Fluid 일반 입력"
            class={[inputClass, "pt-07"]}
          />
        </div>
        <TextArea
          id="fluid-note"
          labelText="Fluid 메모"
          value="FluidForm 문맥에서 자동으로 Fluid 표시를 선택합니다."
        />
        <NumberInput
          id="fluid-number"
          labelText="Fluid 숫자"
          value={4}
          min={0}
          max={10}
        />
        <Select id="fluid-select" labelText="Fluid 선택" selected="a"
          ><SelectItem value="a" text="첫 항목" /><SelectItem
            value="b"
            text="둘째 항목"
          /></Select
        >
        <Dropdown
          id="fluid-dropdown"
          label="Fluid 드롭다운"
          items={[
            { id: "a", text: "첫 항목" },
            { id: "b", text: "둘째 항목" },
          ]}
        />
        <Button expressive={true} type="submit" layout="inline"
          >Fluid 제출</Button
        >
      </div>
    </FormGroup>
  </FluidForm>
</section>
