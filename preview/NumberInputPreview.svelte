<script lang="ts">
  import NumberInput from "graphite-ui/NumberInput.svelte";
  import NumberInputSkeleton from "graphite-ui/NumberInputSkeleton.svelte";
  import FluidNumberInputSkeleton from "graphite-ui/FluidNumberInputSkeleton.svelte";
  import Button from "graphite-ui/Button.svelte";
  import NumberInputFluidContext from "./NumberInputFluidContext.svelte";

  let value = $state<number | null>(4);
  let size = $state<"sm" | "md" | "xl">("md");
  let mode = $state("neutral");
  let fluid = $state(false);
  let hideSteppers = $state(false);
  let forceValid = $state(false);
  let ref = $state<HTMLInputElement | null>(null);
  let component = $state<NumberInput>();
  let events = $state<string[]>([]);
  let nativeEvents = $state<string[]>([]);
  let decimal = $state<number | null>(1);
  let localized = $state<number | null>(1234.5);
  let stepStart = $state<number | null>(null);
  let keep = $state<number | null>(4);
  let empty = $state<number | null>(4);
  let readOnlyReset = $state<number | null>(4);
  let cancelReset = $state(false);
  let submission = $state("");
  let skeletonClicks = $state(0);
  function record(type: string, data: unknown) {
    events = [...events.slice(-7), `${type}:${JSON.stringify(data)}`];
  }
</script>

<div class="flex flex-col gap-09">
  <section data-form-spacing="compact" aria-label="NumberInput 공개 계약">
    <h2 class="type-heading-02">NumberInput</h2>
    <div class="flex flex-wrap gap-03">
      {#each ["neutral", "invalid", "warn", "disabled", "readonly"] as state (state)}<Button
          expressive={true}
          layout="inline"
          onclick={() => (mode = state)}>{state}</Button
        >{/each}
      {#each ["sm", "md", "xl"] as next (next)}<Button
          expressive={true}
          layout="inline"
          onclick={() => (size = next as typeof size)}>{next}</Button
        >{/each}
      <Button expressive={true} layout="inline" onclick={() => (fluid = !fluid)}
        >Fluid 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (hideSteppers = !hideSteppers)}>증감 표시 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (forceValid = !forceValid)}>사용자 검증 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (value = 8)}
        >외부 값 8</Button
      >
      <Button expressive={true} layout="inline" onclick={() => ref?.focus()}
        >ref 포커스</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => {
          events = [];
          nativeEvents = [];
        }}>이벤트 지우기</Button
      >
    </div>
    <div data-testid="controlled-number">
      <NumberInput
        bind:this={component}
        bind:value
        bind:ref
        {size}
        {fluid}
        {hideSteppers}
        min={0}
        max={10}
        step={2}
        id="controlled-number"
        name="count"
        disabled={mode === "disabled"}
        readonly={mode === "readonly"}
        invalid={mode === "invalid"}
        warn={mode === "warn"}
        labelText="기본 수량"
        helperText="0부터 10까지 2씩 변경합니다."
        invalidText="0부터 10까지 입력해 주세요. 오류 메시지가 길어도 아래에서 전체 문장을 읽을 수 있어야 합니다."
        warnText="경고 상태입니다. 현재 값을 검토해 주세요."
        validate={forceValid ? () => true : undefined}
        disableWheel
        translateWithId={(key) =>
          key === "increment" ? "수량 증가" : "수량 감소"}
        data-input-contract="forwarded"
        title="전달된 제목"
        oninput={(event) => record("input", event.detail)}
        onchange={(event) => record("change", event.detail)}
        onblur={(event) =>
          record("blur", {
            value: event.detail.value,
            native: event.detail.event.type,
          })}
        onstepperclick={(event) => record("stepper", event.detail)}
        onstepperblur={(event) =>
          record("stepper-blur", {
            value: event.detail.value,
            direction: event.detail.direction,
            native: event.detail.event.type,
          })}
        onkeydown={(event) =>
          (nativeEvents = [...nativeEvents.slice(-4), event.key])}
        onfocus={() => (nativeEvents = [...nativeEvents.slice(-4), "focus"])}
        onkeyup={() => (nativeEvents = [...nativeEvents.slice(-4), "keyup"])}
        onpaste={() => (nativeEvents = [...nativeEvents.slice(-4), "paste"])}
        onclick={() => (nativeEvents = [...nativeEvents.slice(-4), "click"])}
        onmouseover={() =>
          (nativeEvents = [...nativeEvents.slice(-4), "mouseover"])}
      />
    </div>
    <output data-testid="number-value">{String(value)}</output>
    <output data-testid="number-events" class="wrap-anywhere"
      >{events.join(" | ")}</output
    >
    <output data-testid="number-native-events"
      >{nativeEvents.join(" | ")}</output
    >
    <output data-testid="number-instance"
      >{component?.translationIds.increment}/{component?.translationIds
        .decrement}</output
    >
  </section>

  <section data-form-spacing="compact" aria-label="숫자 표기">
    <h2 class="type-heading-02">소수와 로케일</h2>
    <NumberInput
      labelText="소수 입력"
      id="decimal-number"
      allowDecimal
      allowEmpty
      step={0.1}
      min={-10}
      max={10}
      bind:value={decimal}
      selectTextOnFocus
    />
    <output data-testid="decimal-value">{String(decimal)}</output>
    <Button expressive={true} layout="inline" onclick={() => (decimal = 2.5)}
      >소수 외부 값</Button
    >
    <form
      id="number-locale-form"
      data-form-spacing="compact"
      onsubmit={(event) => {
        event.preventDefault();
        submission = String(new FormData(event.currentTarget).get("localized"));
      }}
    >
      <NumberInput
        labelText="독일 숫자"
        id="locale-number"
        name="localized"
        locale="de-DE"
        formatOptions={{ minimumFractionDigits: 2 }}
        bind:value={localized}
        step={0.5}
      />
      <Button expressive={true} layout="inline" type="submit">숫자 제출</Button>
    </form>
    <output data-testid="locale-value">{String(localized)}</output>
    <output data-testid="submitted-number">{submission}</output>
    <NumberInput
      labelText="시작 값"
      id="start-number"
      stepStartValue={7}
      step={2}
      bind:value={stepStart}
    />
    <output data-testid="start-value">{String(stepStart)}</output>
    <form id="number-defaults">
      <NumberInput id="implicit-number" name="default" labelText="기본값" />
      <NumberInput
        id="implicit-bounded-number"
        name="bounded"
        min={3}
        labelText="최솟값 제한"
      />
      <NumberInput name="even" min={0} step={2} labelText="짝수" />
      <NumberInput name="zero" value={0} labelText="명시한 영" />
      <NumberInput name="empty" allowEmpty labelText="빈 값 허용" />
      <NumberInput name="null" value={null} labelText="명시한 빈 값" />
    </form>
    <NumberInput labelText="빈 값 기본" id="default-number" min={3} value={5} />
  </section>

  <section data-form-spacing="compact" aria-label="폼 재설정">
    <h2 class="type-heading-02">폼 재설정</h2>
    <form
      id="number-reset-form"
      data-form-spacing="compact"
      onreset={(event) => {
        if (cancelReset) event.preventDefault();
      }}
    >
      <NumberInput labelText="재설정 유지" id="keep-number" bind:value={keep} />
      <NumberInput
        labelText="재설정 비움"
        id="empty-number"
        allowEmpty
        allowDecimal
        bind:value={empty}
      />
      <NumberInput
        labelText="재설정 읽기 전용"
        id="readonly-reset-number"
        readonly
        allowEmpty
        bind:value={readOnlyReset}
      />
      <Button expressive={true} layout="inline" type="reset">폼 초기화</Button>
    </form>
    <NumberInput
      labelText="외부 폼 소속"
      id="external-form-number"
      name="external"
      form="number-reset-form"
      allowDecimal
      allowEmpty
      value={3}
    />
    <Button
      expressive={true}
      layout="inline"
      onclick={() => {
        keep = 8;
        empty = 8;
        readOnlyReset = 8;
      }}>재설정 값 변경</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (cancelReset = !cancelReset)}>재설정 취소 전환</Button
    >
    <output data-testid="reset-values"
      >{String(keep)}/{String(empty)}/{String(readOnlyReset)}</output
    >
  </section>

  <section data-form-spacing="compact" aria-label="표시 변형">
    <h2 class="type-heading-02">레이블과 상태 변형</h2>
    <NumberInput id="snippet-number" aria-label="스니펫 레이블" value={3}
      >{#snippet labelChildren()}<span>레이블 스니펫</span
        >{/snippet}</NumberInput
    >
    <NumberInput
      id="hidden-number"
      labelText="숨긴 레이블"
      hideLabel
      value={2}
    />
    <NumberInput
      id="readonly-hidden-number"
      labelText="버튼 없는 읽기 전용"
      readonly
      hideSteppers
      value={12}
    />
    <NumberInput labelText="밝은 변형" light value={2} />
    <NumberInput
      labelText="오류 우선"
      invalid
      warn
      invalidText="오류가 경고보다 우선합니다."
      warnText="숨겨지는 경고"
      value={3}
    />
    <NumberInput
      labelText="오류 문구 없음"
      invalid
      helperText="오류일 때 숨겨지는 도움말"
      value={3}
    />
    <NumberInputFluidContext
      ><NumberInput
        id="context-fluid-number"
        labelText="Fluid 문맥에서 상속한 긴 레이블이 작은 화면에서도 스크롤로 끝까지 읽혀야 합니다."
        value={2}
        helperText="Fluid에서 숨겨지는 도움말"
      /></NumberInputFluidContext
    >
    <div data-testid="number-skeleton" data-form-spacing="compact">
      <NumberInputSkeleton
        onclick={() => skeletonClicks++}
      /><NumberInputSkeleton hideLabel />
    </div>
    <FluidNumberInputSkeleton
      data-testid="fluid-number-skeleton"
      onclick={() => skeletonClicks++}
    />
    <output data-testid="skeleton-events">{skeletonClicks}</output>
  </section>
</div>
