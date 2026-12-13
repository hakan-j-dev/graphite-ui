<script lang="ts">
  import Button from "graphite-ui/Button.svelte";
  import TextInput from "graphite-ui/TextInput.svelte";
  import PasswordInput from "graphite-ui/PasswordInput.svelte";
  import TextInputSkeleton from "graphite-ui/TextInputSkeleton.svelte";
  import PasswordInputSkeleton from "graphite-ui/PasswordInputSkeleton.svelte";
  import FluidTextInputSkeleton from "graphite-ui/FluidTextInputSkeleton.svelte";
  import FluidForm from "graphite-ui/FluidForm.svelte";
  import Modal from "graphite-ui/Modal.svelte";
  import type { TextInputSize } from "graphite-ui/text-input.js";
  import type { TextInputValue } from "graphite-ui/text-input.js";
  let value = $state<TextInputValue>("초기 입력");
  let password = $state<TextInputValue>("Initial password");
  let passwordType = $state<"text" | "password">("password");
  let inputType = $state<"text" | "number">("text");
  let ref = $state<HTMLInputElement | null>(null);
  let passwordRef = $state<HTMLInputElement | null>(null);
  let size = $state<TextInputSize | undefined>();
  let disabled = $state(false);
  let readonly = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let fluid = $state(false);
  let inline = $state(false);
  let light = $state(false);
  let hideLabel = $state(false);
  let customLabel = $state(false);
  let selectTextOnFocus = $state<boolean | undefined>();
  let required = $state(false);
  let cancelReset = $state(false);
  let maxCount = $state<number | undefined>(12);
  let tooltipPosition = $state<"top" | "right" | "bottom" | "left">("bottom");
  let tooltipAlignment = $state<"start" | "center" | "end">("end");
  let portalTooltip = $state<boolean | undefined>();
  let events = $state<
    {
      source: string;
      type: string;
      detail?: TextInputValue;
      bound?: TextInputValue;
      native?: boolean;
      dom?: string;
    }[]
  >([]);
  let wrapperEvents = $state({
    click: 0,
    enter: 0,
    leave: 0,
    over: 0,
    key: 0,
    focus: 0,
    blur: 0,
    paste: 0,
  });
  let resetCount = $state(0);
  let submitCount = $state(0);
  let skeletonClicks = $state(0);
  let modalOpen = $state(false);
  const sizes: (TextInputSize | undefined)[] = [undefined, "xs", "sm", "xl"];
  const longError =
    "입력한 내용을 확인해 주세요. 긴 안내도 필드 너비 안에서 여러 줄로 표시되며 다음 입력 내용을 가리지 않습니다.";
  function changeSize() {
    size = sizes[(sizes.indexOf(size) + 1) % sizes.length];
  }
</script>

{#snippet textLabel()}<strong data-testid="text-label-slot"
    >직접 만든 텍스트 레이블</strong
  >{/snippet}
{#snippet passwordLabel()}<strong data-testid="password-label-slot"
    >직접 만든 비밀번호 레이블</strong
  >{/snippet}

<div class="flex min-inline-0 flex-col gap-09 [&_output]:wrap-anywhere">
  <section
    aria-label="한 줄 입력 전체 계약"
    class="flex min-inline-0 flex-col gap-05"
  >
    <h2 class="type-heading-02">TextInput과 PasswordInput</h2>
    <div class="flex flex-wrap gap-03">
      <Button expressive={true} layout="inline" onclick={changeSize}
        >입력 크기 순환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          invalid = !invalid;
        }}>오류 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          warn = !warn;
        }}>경고 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          disabled = !disabled;
        }}>비활성 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          readonly = !readonly;
        }}>읽기 전용 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          fluid = !fluid;
        }}>Fluid 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          inline = !inline;
        }}>Inline 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          light = !light;
        }}>Light 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          hideLabel = !hideLabel;
        }}>레이블 숨김 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          customLabel = !customLabel;
        }}>레이블 snippet 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          selectTextOnFocus = !(selectTextOnFocus ?? true);
        }}>포커스 선택 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          required = !required;
        }}>필수 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          maxCount = maxCount === 12 ? 2 : 12;
        }}>글자 제한 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          inputType = inputType === "text" ? "number" : "text";
          value = inputType === "number" ? 12 : "초기 입력";
        }}>숫자 타입 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          value = "외부 변경";
          password = "External password";
        }}>외부 값 변경</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          passwordType = passwordType === "password" ? "text" : "password";
        }}>외부 보기 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => ref?.focus()}
        >텍스트 ref 포커스</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => passwordRef?.focus()}>비밀번호 ref 포커스</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          cancelReset = !cancelReset;
        }}>초기화 취소 전환</Button
      >
    </div>
    <form
      id="text-input-form"
      data-form-spacing="compact"
      class="grid min-inline-0 md:grid-cols-2"
      onsubmit={(event) => {
        event.preventDefault();
        submitCount++;
      }}
      onreset={(event) => {
        resetCount++;
        if (cancelReset) event.preventDefault();
      }}
    >
      <div data-testid="text-group" class="min-inline-0">
        <TextInput
          id="full-text"
          name="full-text"
          labelText="텍스트 입력"
          helperText="텍스트 도움말"
          invalidText={longError}
          warnText="주의가 필요한 텍스트입니다."
          placeholder="텍스트를 입력하세요"
          autocomplete="off"
          title="텍스트 네이티브 속성"
          data-testid="text-input"
          class="preview-text-field"
          type={inputType}
          bind:value
          bind:ref
          {size}
          {disabled}
          {readonly}
          {invalid}
          {warn}
          {fluid}
          {inline}
          {light}
          {hideLabel}
          {selectTextOnFocus}
          {required}
          {maxCount}
          labelChildren={customLabel ? textLabel : undefined}
          oninput={(event) => {
            events = [
              ...events,
              {
                source: "text",
                type: "input",
                detail: event.detail,
                bound: value,
              },
            ];
          }}
          onchange={(event) => {
            events = [
              ...events,
              {
                source: "text",
                type: "change",
                detail: event.detail,
                bound: value,
              },
            ];
          }}
          onclick={() => {
            wrapperEvents.click++;
          }}
          onmouseenter={() => {
            wrapperEvents.enter++;
          }}
          onmouseleave={() => {
            wrapperEvents.leave++;
          }}
          onmouseover={() => {
            wrapperEvents.over++;
          }}
          onkeydown={() => {
            wrapperEvents.key++;
          }}
          onfocus={() => {
            wrapperEvents.focus++;
          }}
          onblur={() => {
            wrapperEvents.blur++;
          }}
          onpaste={() => {
            wrapperEvents.paste++;
          }}
        />
      </div>
      <div data-testid="password-group" class="min-inline-0">
        <PasswordInput
          id="full-password"
          name="full-password"
          labelText="비밀번호 입력"
          helperText="비밀번호 도움말"
          invalidText={longError}
          warnText="주의가 필요한 비밀번호입니다."
          placeholder="비밀번호를 입력하세요"
          autocomplete="current-password"
          title="비밀번호 네이티브 속성"
          data-testid="password-input"
          bind:value={password}
          bind:type={passwordType}
          bind:ref={passwordRef}
          {size}
          {disabled}
          {readonly}
          {invalid}
          {warn}
          {fluid}
          {inline}
          {light}
          {hideLabel}
          {selectTextOnFocus}
          {required}
          labelChildren={customLabel ? passwordLabel : undefined}
          showPasswordLabel="비밀번호 보이기"
          hidePasswordLabel="비밀번호 가리기"
          {tooltipPosition}
          {tooltipAlignment}
          {portalTooltip}
          oninput={(event) => {
            events = [
              ...events,
              {
                source: "password",
                type: "input",
                native: event instanceof InputEvent,
                bound: password,
                dom: event.currentTarget.value,
              },
            ];
          }}
          onchange={(event) => {
            events = [
              ...events,
              {
                source: "password",
                type: "change",
                native: event instanceof Event,
                bound: password,
                dom: event.currentTarget.value,
              },
            ];
          }}
        />
      </div>
      <button type="reset" class="border border-border-strong p-03"
        >네이티브 초기화</button
      >
      <button type="submit" class="border border-border-strong p-03"
        >네이티브 제출</button
      >
    </form>
    <output data-testid="input-state"
      >{JSON.stringify({
        value,
        valueType: value === null ? "null" : typeof value,
        password,
        passwordType,
        inputType,
        size,
        disabled,
        readonly,
        invalid,
        warn,
        fluid,
        inline,
        light,
        hideLabel,
        maxCount,
        selectTextOnFocus,
        required,
        resetCount,
        submitCount,
      })}</output
    >
    <output data-testid="input-events">{JSON.stringify(events)}</output>
    <output data-testid="wrapper-events">{JSON.stringify(wrapperEvents)}</output
    >
  </section>
  <section
    aria-label="비밀번호 툴팁 위치"
    class="flex min-inline-0 flex-col gap-05"
  >
    <h2 class="type-heading-02">비밀번호 Tooltip</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label
        >툴팁 방향<select
          aria-label="툴팁 방향"
          bind:value={tooltipPosition}
          class="border border-border-strong bg-field text-text-primary"
          ><option>top</option><option>right</option><option>bottom</option
          ><option>left</option></select
        ></label
      >
      <label
        >툴팁 정렬<select
          aria-label="툴팁 정렬"
          bind:value={tooltipAlignment}
          class="border border-border-strong bg-field text-text-primary"
          ><option>start</option><option>center</option><option>end</option
          ></select
        ></label
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          portalTooltip = portalTooltip === true ? false : true;
        }}>Portal 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          modalOpen = true;
        }}>입력 대화상자 열기</Button
      >
    </div>
    <output data-testid="tooltip-state"
      >{JSON.stringify({
        tooltipPosition,
        tooltipAlignment,
        portalTooltip,
      })}</output
    >
  </section>
  <section
    aria-label="폼 문맥과 상태"
    class="flex min-inline-0 flex-col gap-05"
  >
    <h2 class="type-heading-02">FluidForm과 상태</h2>
    <FluidForm
      class="grid min-inline-0 md:grid-cols-2"
      onsubmit={(event) => event.preventDefault()}
    >
      <TextInput
        id="inherited-text"
        labelText="문맥 텍스트"
        helperText="문맥에서는 숨긴 도움말"
        value="FluidForm 텍스트"
      />
      <PasswordInput
        id="inherited-password"
        labelText="문맥 비밀번호"
        helperText="문맥에서는 숨긴 도움말"
        value="Context secret"
        autocomplete="current-password"
      />
      <TextInput
        id="inherited-inline"
        inline
        labelText="인라인 우선"
        helperText="인라인 도움말"
        value="Inline"
      />
      <PasswordInput
        id="inherited-password-inline"
        inline
        labelText="인라인 비밀번호"
        helperText="인라인 비밀번호 도움말"
        value="Inline secret"
        autocomplete="current-password"
      />
    </FluidForm>
    <div data-form-spacing="compact" class="grid min-inline-0 md:grid-cols-2">
      <TextInput
        id="blank-label"
        aria-label="레이블 생략 입력"
        value="No visible label"
      />
      <PasswordInput
        id="blank-password-label"
        aria-label="레이블 생략 비밀번호"
        value="No visible label"
        autocomplete="current-password"
      />
      <TextInput
        id="override-aria"
        labelText="사용자 ARIA"
        helperText="원본 도움말"
        aria-describedby="custom-description"
      />
      <p id="custom-description">사용자가 연결한 설명입니다.</p>
    </div>
  </section>
  <section aria-label="입력 Skeleton" class="flex min-inline-0 flex-col gap-05">
    <h2 class="type-heading-02">Skeleton</h2>
    <div class="grid min-inline-0 gap-06 md:grid-cols-2">
      <TextInputSkeleton
        {hideLabel}
        data-testid="text-skeleton"
        title="텍스트 로딩"
        onclick={() => {
          skeletonClicks++;
        }}
      />
      <PasswordInputSkeleton
        {hideLabel}
        data-testid="password-skeleton"
        title="비밀번호 로딩"
      />
      <FluidTextInputSkeleton
        data-testid="fluid-text-skeleton"
        title="Fluid 로딩"
      />
    </div>
    <output data-testid="input-skeleton-events">{skeletonClicks}</output>
  </section>
</div>
<Modal
  bind:open={modalOpen}
  modalHeading="비밀번호 문맥 확인"
  passiveModal
  nativeSurface
  automaticScrolling
  iconDescription="대화상자 닫기"
  selectorPrimaryFocus="#modal-password"
>
  <PasswordInput
    id="modal-password"
    labelText="대화상자 비밀번호"
    value="Modal secret"
    autocomplete="current-password"
  />
</Modal>
