<script lang="ts" module>
  export type FormAIField =
    | "text"
    | "area"
    | "number"
    | "date"
    | "dropdown"
    | "combo"
    | "multi"
    | "filterable"
    | "select";
  export type FormAIChoice = "dropdown" | "combo" | "multi" | "filterable";
  export const formAIItems = [
    { id: "original", text: "AI 제안" },
    { id: "edited", text: "직접 선택" },
    { id: "extra", text: "추가 선택" },
  ];
  export type FormAIValues = {
    text: string;
    area: string;
    number: number | null;
    date: string;
    dropdown: string | undefined;
    combo: string;
    comboId: string | undefined;
    multi: readonly string[];
    multiQuery: string;
    filterable: readonly string[];
    filterableQuery: string;
    select: string | undefined;
    manual: boolean;
  };
  export type FormAIEdited = Record<FormAIField, boolean>;
  export const formAISample: Readonly<FormAIValues> = {
    text: "AI 텍스트",
    area: "AI 여러 줄 값\n두 번째 줄",
    number: 7,
    date: "2026-10-29",
    dropdown: "original",
    combo: "AI 제안",
    comboId: "original",
    multi: ["original"],
    multiQuery: "",
    filterable: ["original"],
    filterableQuery: "",
    select: "original",
    manual: false,
  };
  export const formAIFieldLabels: Readonly<Record<FormAIField, string>> = {
    text: "텍스트 값",
    area: "여러 줄 값",
    number: "숫자 값",
    date: "날짜 값",
    dropdown: "드롭다운 값",
    combo: "콤보박스 값",
    multi: "다중 선택 값",
    filterable: "검색 다중 선택 값",
    select: "셀렉트 값",
  };
</script>

<script lang="ts">
  import type { HTMLFormAttributes } from "svelte/elements";
  import Form, { type FormActionEntry } from "graphite-ui/Form.svelte";
  import FluidForm from "graphite-ui/FluidForm.svelte";
  import FormGroup from "graphite-ui/FormGroup.svelte";
  import TextInput from "graphite-ui/TextInput.svelte";
  import TextArea from "graphite-ui/TextArea.svelte";
  import NumberInput from "graphite-ui/NumberInput.svelte";
  import DatePicker from "graphite-ui/DatePicker.svelte";
  import DatePickerInput from "graphite-ui/DatePickerInput.svelte";
  import Dropdown from "graphite-ui/Dropdown.svelte";
  import ComboBox from "graphite-ui/ComboBox.svelte";
  import MultiSelect from "graphite-ui/MultiSelect.svelte";
  import Select from "graphite-ui/Select.svelte";
  import SelectItem from "graphite-ui/SelectItem.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  import Checkbox from "graphite-ui/Checkbox.svelte";
  import Button from "graphite-ui/Button.svelte";

  let {
    fluid = false,
    scope = "all",
    individual = "text",
    disabled = false,
    readonly = false,
    invalidFields = [],
    message = true,
    values = $bindable<FormAIValues>({ ...formAISample }),
    edited = {
      text: false,
      area: false,
      number: false,
      date: false,
      dropdown: false,
      combo: false,
      multi: false,
      filterable: false,
      select: false,
    },
    ref = $bindable<HTMLFormElement | null>(null),
    actions = [],
    onedit,
    onchange,
    onselection,
    onrevert,
    onexplain,
    onsubmit,
    onreset,
  }: {
    fluid?: boolean;
    scope?: "none" | "all" | "one";
    individual?: FormAIField;
    disabled?: boolean;
    readonly?: boolean;
    invalidFields?: readonly FormAIField[];
    message?: boolean;
    values?: FormAIValues;
    edited?: FormAIEdited;
    ref?: HTMLFormElement | null;
    actions?: ReadonlyArray<FormActionEntry>;
    onedit?: (field: FormAIField | "manual", value: unknown) => void;
    onchange?: (field: FormAIField) => void;
    onselection?: (
      field: FormAIChoice,
      detail: { selectedId?: string; selectedIds?: readonly string[] },
    ) => void;
    onrevert?: (field: FormAIField) => void;
    onexplain?: (field: FormAIField) => void;
    onsubmit?: HTMLFormAttributes["onsubmit"];
    onreset?: HTMLFormAttributes["onreset"];
  } = $props();
  const FormRoot = $derived(fluid ? FluidForm : Form);
  const hasAI = (field: FormAIField) =>
    scope === "all" || (scope === "one" && individual === field);
  const error = (field: FormAIField) => invalidFields.includes(field);
  const helperText = $derived(fluid ? "" : "기본 도움말");
</script>

{#snippet explanation(field: FormAIField)}
  <AILabel
    size="xl"
    autoAlign
    slugLabel={`${formAIFieldLabels[field]} 설명`}
    revertLabel={`${formAIFieldLabels[field]} AI 복원`}
    revertActive={edited[field]}
    onrevertclick={() => onrevert?.(field)}
  >
    <AILabelContent
      ><p>{formAIFieldLabels[field]}의 예시 제안입니다.</p>
      <AILabelActions
        ><Button
          type="button"
          kind="ghost"
          layout="inline"
          expressive
          onclick={() => onexplain?.(field)}>제안 근거 확인</Button
        ></AILabelActions
      ></AILabelContent
    >
  </AILabel>
{/snippet}
{#snippet textAI()}{@render explanation("text")}{/snippet}
{#snippet areaAI()}{@render explanation("area")}{/snippet}
{#snippet numberAI()}{@render explanation("number")}{/snippet}
{#snippet dateAI()}{@render explanation("date")}{/snippet}
{#snippet dropdownAI()}{@render explanation("dropdown")}{/snippet}
{#snippet comboAI()}{@render explanation("combo")}{/snippet}
{#snippet multiAI()}{@render explanation("multi")}{/snippet}
{#snippet filterableAI()}{@render explanation("filterable")}{/snippet}
{#snippet selectAI()}{@render explanation("select")}{/snippet}

<h3 id="form-ai-fields-title" class="type-heading-compact-01">입력 값</h3>
<FormRoot
  bind:ref
  {actions}
  {onsubmit}
  {onreset}
  class="cf-form"
  id="form-ai-root"
  data-testid="form-ai-form"
  data-form-native="전달"
  aria-label={fluid ? "Fluid AI 폼" : "기본 AI 폼"}
  method="post"
  action="/form-ai-local"
>
  <FormGroup
    noMargin
    {disabled}
    invalid={invalidFields.length > 0}
    {message}
    messageText={invalidFields.length
      ? "입력값을 확인하세요."
      : "텍스트 값은 필수입니다."}
    aria-labelledby="form-ai-fields-title"
    data-testid="form-ai-group"
  >
    <div data-form-spacing="standalone">
      <div
        data-testid="form-ai-fields"
        data-form-spacing={fluid ? "fluid" : "standalone"}
      >
        <div data-form-ai-field="text">
          <TextInput
            id="form-ai-text"
            name="text"
            labelText="텍스트 값 (필수)"
            {helperText}
            required
            {disabled}
            {readonly}
            invalid={error("text")}
            invalidText="입력값을 확인하세요."
            bind:value={values.text}
            decorator={hasAI("text") ? textAI : undefined}
            oninput={(event) => onedit?.("text", event.detail)}
            onchange={() => onchange?.("text")}
          />
        </div>
        <div data-form-ai-field="area">
          <TextArea
            id="form-ai-area"
            name="area"
            labelText="여러 줄 값"
            {helperText}
            rows={4}
            {disabled}
            {readonly}
            invalid={error("area")}
            invalidText="입력값을 확인하세요."
            bind:value={values.area}
            decorator={hasAI("area") ? areaAI : undefined}
            oninput={(event) => onedit?.("area", event.currentTarget.value)}
            onchange={() => onchange?.("area")}
          />
        </div>
        <div data-form-ai-field="number">
          <NumberInput
            id="form-ai-number"
            name="number"
            labelText="숫자 값"
            {helperText}
            min={0}
            max={10000}
            pattern="[0-9]*"
            allowEmpty
            {disabled}
            {readonly}
            invalid={error("number")}
            invalidText="입력값을 확인하세요."
            bind:value={values.number}
            decorator={hasAI("number") ? numberAI : undefined}
            oninput={(event) => onedit?.("number", event.detail)}
            onchange={() => onchange?.("number")}
          />
        </div>
        <div data-form-ai-field="date">
          <DatePicker
            datePickerType="simple"
            dateFormat="Y-m-d"
            bind:value={values.date}
            onchange={() => onchange?.("date")}
            ><DatePickerInput
              id="form-ai-date"
              name="date"
              labelText="날짜 값"
              {helperText}
              pattern={"[0-9]{4}-[0-9]{2}-[0-9]{2}"}
              {disabled}
              {readonly}
              invalid={error("date")}
              invalidText="입력값을 확인하세요."
              decorator={hasAI("date") ? dateAI : undefined}
              oninput={(event) => onedit?.("date", event.currentTarget.value)}
            /></DatePicker
          >
        </div>
        <div data-form-ai-field="dropdown">
          <Dropdown
            id="form-ai-dropdown"
            name="dropdown"
            labelText="드롭다운 값"
            label="선택"
            items={formAIItems}
            {helperText}
            {disabled}
            {readonly}
            invalid={error("dropdown")}
            invalidText="입력값을 확인하세요."
            bind:selectedId={values.dropdown}
            decorator={hasAI("dropdown") ? dropdownAI : undefined}
            onselect={(event) => onselection?.("dropdown", event.detail)}
          />
        </div>
        <div data-form-ai-field="combo">
          <ComboBox
            id="form-ai-combo"
            name="combo"
            labelText="콤보박스 값"
            placeholder="검색"
            items={formAIItems}
            {helperText}
            {disabled}
            {readonly}
            invalid={error("combo")}
            invalidText="입력값을 확인하세요."
            bind:selectedId={values.comboId}
            bind:value={values.combo}
            decorator={hasAI("combo") ? comboAI : undefined}
            onselect={(event) => onselection?.("combo", event.detail)}
            oninput={(event) => onedit?.("combo", event.currentTarget.value)}
            onchange={() => onchange?.("combo")}
          />
        </div>
        <div data-form-ai-field="multi">
          <MultiSelect
            id="form-ai-multi"
            name="multi"
            labelText="다중 선택 값"
            label="선택"
            items={formAIItems}
            {helperText}
            {disabled}
            {readonly}
            filterable={false}
            invalid={error("multi")}
            invalidText="입력값을 확인하세요."
            bind:selectedIds={values.multi}
            bind:value={values.multiQuery}
            decorator={hasAI("multi") ? multiAI : undefined}
            onselect={(event) => onselection?.("multi", event.detail)}
          />
        </div>
        <div data-form-ai-field="filterable">
          <MultiSelect
            id="form-ai-filterable"
            name="filterable"
            labelText="검색 다중 선택 값"
            label="선택"
            placeholder="검색"
            items={formAIItems}
            {helperText}
            {disabled}
            {readonly}
            filterable
            invalid={error("filterable")}
            invalidText="입력값을 확인하세요."
            bind:selectedIds={values.filterable}
            bind:value={values.filterableQuery}
            decorator={hasAI("filterable") ? filterableAI : undefined}
            onselect={(event) => onselection?.("filterable", event.detail)}
            oninput={(event) =>
              onedit?.("filterable", event.currentTarget.value)}
          />
        </div>
        <div data-form-ai-field="select">
          <Select
            id="form-ai-select"
            name="select"
            labelText="셀렉트 값"
            {helperText}
            {disabled}
            {readonly}
            invalid={error("select")}
            invalidText="입력값을 확인하세요."
            bind:selected={values.select}
            decorator={hasAI("select") ? selectAI : undefined}
            onchange={(event) => {
              onedit?.("select", event.currentTarget.value);
              onchange?.("select");
            }}
          >
            {#each formAIItems as item (item.id)}<SelectItem
                value={item.id}
                text={item.text}
              />{/each}
          </Select>
        </div>
      </div>
      <div data-form-ai-field="manual">
        <Checkbox
          id="form-ai-manual"
          name="manual"
          value="manual"
          labelText="일반 체크 항목"
          {disabled}
          bind:checked={values.manual}
          oncheck={(event) => onedit?.("manual", event.detail)}
        />
      </div>
      <div class="flex flex-wrap gap-05">
        <Button type="submit" layout="inline" expressive>폼 제출</Button><Button
          type="reset"
          kind="secondary"
          layout="inline"
          expressive>폼 초기화</Button
        >
      </div>
    </div>
  </FormGroup>
</FormRoot>
