<script lang="ts">
  import TextArea from "graphite-ui/TextArea.svelte";
  import TextAreaSkeleton from "graphite-ui/TextAreaSkeleton.svelte";
  import FluidTextAreaSkeleton from "graphite-ui/FluidTextAreaSkeleton.svelte";
  import Button from "graphite-ui/Button.svelte";
  import TextAreaFluidContext from "./TextAreaFluidContext.svelte";

  let value = $state<string | null>("");
  let limited = $state<string | null>("");
  let growing = $state<string | null>("첫 줄");
  let disabled = $state(false);
  let readonly = $state(false);
  let invalid = $state(false);
  let warn = $state(false);
  let fluid = $state(false);
  let grow = $state(true);
  let capped = $state(true);
  let selected = $state(false);
  let ref = $state<HTMLTextAreaElement | null>(null);
  let inputCount = $state(0);
  let changeCount = $state(0);
  let focusCount = $state(0);
  let blurCount = $state(0);
  let keyCount = $state(0);
  let pasteCount = $state(0);
  let pointerCount = $state(0);
  let beforeCount = $state(0);
  let skeletonCount = $state(0);
  let serialized = $state("");
  const longMessage =
    "입력한 설명의 조건을 다시 확인해 주세요. 긴 오류 메시지도 작은 화면에서 여러 줄로 펼쳐지며 끝까지 읽을 수 있어야 합니다. ".repeat(
      3,
    );
</script>

<div class="flex flex-col gap-09">
  <section data-form-spacing="contained" aria-label="상태와 네이티브 이벤트">
    <h2 class="type-heading-02">TextArea 전체 계약</h2>
    <div class="flex flex-wrap gap-03">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (disabled = !disabled)}>비활성 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (readonly = !readonly)}>읽기 전용 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (invalid = !invalid)}>오류 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (warn = !warn)}
        >경고 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (fluid = !fluid)}
        >Fluid 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (value = "외부에서 받은 값")}>외부 값 지정</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (value = null)}
        >null 지정</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (selected = !selected)}>포커스 전체 선택 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => ref?.focus()}
        >참조로 포커스</Button
      >
    </div>
    <form
      id="text-area-form"
      data-form-spacing="compact"
      onsubmit={(event) => {
        event.preventDefault();
        serialized = JSON.stringify([...new FormData(event.currentTarget)]);
      }}
    >
      <TextArea
        id="controlled-area"
        name="description"
        labelText="설명 입력"
        placeholder="자유롭게 입력"
        helperText="여러 줄로 작성할 수 있습니다."
        bind:value
        bind:ref
        {disabled}
        {readonly}
        {invalid}
        {warn}
        {fluid}
        invalidText={longMessage}
        warnText="저장 전 설명을 확인해 주세요."
        selectTextOnFocus={selected}
        data-testid="controlled-area"
        oninput={() => inputCount++}
        onchange={() => changeCount++}
        onfocus={() => focusCount++}
        onblur={() => blurCount++}
        onkeydown={() => keyCount++}
        onkeyup={() => keyCount++}
        onpaste={() => pasteCount++}
        onbeforeinput={() => beforeCount++}
        onclick={() => pointerCount++}
      />
      <div class="flex flex-wrap gap-03">
        <Button expressive={true} layout="inline" type="submit"
          >폼 값 확인</Button
        >
        <Button expressive={true} layout="inline" type="reset">폼 초기화</Button
        >
      </div>
    </form>
    <output class="wrap-anywhere" data-testid="controlled-value"
      >{JSON.stringify(value)}</output
    >
    <output class="wrap-anywhere" data-testid="event-counts"
      >{JSON.stringify({
        inputCount,
        changeCount,
        focusCount,
        blurCount,
        keyCount,
        pasteCount,
        pointerCount,
        beforeCount,
      })}</output
    >
    <output class="wrap-anywhere" data-testid="form-data">{serialized}</output>
  </section>

  <section data-form-spacing="contained" aria-label="글자 수와 입력 제한">
    <h2 class="type-heading-02">사용자가 보는 글자 수</h2>
    <div class="flex flex-wrap gap-03">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (limited = "👨‍👩‍👧‍👦é가")}>복합 문자 지정</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (limited = "0123456789초과")}>초과값 지정</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (limited = "")}
        >제한 입력 비우기</Button
      >
    </div>
    <TextArea
      id="limited-area"
      labelText="최대 열 글자"
      bind:value={limited}
      maxCount={10}
      counterText={(count, max) => `${max}글자 중 ${count}글자`}
      limitReachedText="입력 한도에 도달했습니다."
      data-testid="limited-area"
    />
    <output data-testid="limited-value">{JSON.stringify(limited)}</output>
    <TextArea
      id="hidden-area"
      hideLabel
      labelText="숨긴 레이블"
      maxCount={5}
      value="값"
    />
    <TextArea
      id="no-label-area"
      aria-label="레이블 없는 계수기"
      maxCount={5}
      value="값"
    />
    <TextArea
      id="native-limit-area"
      labelText="네이티브 속성"
      maxlength={3}
      cols={20}
      rows={2}
      style="resize:both"
      data-custom="textarea"
    />
  </section>

  <section data-form-spacing="contained" aria-label="자동 높이와 원본 변형">
    <h2 class="type-heading-02">높이와 변형</h2>
    <div class="flex flex-wrap gap-03">
      <Button
        expressive={true}
        layout="inline"
        onclick={() =>
          (growing = Array.from(
            { length: 12 },
            (_, index) => `${index + 1}번째 줄`,
          ).join("\n"))}>여러 줄 지정</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (growing = "짧은 글")}>짧은 글 지정</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (grow = !grow)}
        >자동 높이 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (capped = !capped)}>최대 행 전환</Button
      >
    </div>
    <TextArea
      labelText="자동 높이"
      id="growing-area"
      bind:value={growing}
      {grow}
      rows={2}
      maxRows={capped ? 4 : undefined}
      data-testid="growing-area"
    />
    <TextArea labelText="열 수 지정" id="columns-area" cols={30} rows={3} />
    <TextArea
      labelText="밝은 면"
      id="light-area"
      light
      value="다음 층의 입력 배경"
    />
    <TextArea
      labelText="읽기 전용"
      id="readonly-area"
      readonly
      invalid
      warn
      invalidText="표시하지 않는 오류"
      warnText="표시하지 않는 경고"
      helperText="읽기 전용 도움말"
      value="수정할 수 없는 값"
    />
    <TextArea
      labelText="비활성"
      id="disabled-area"
      disabled
      invalid
      warn
      invalidText="표시하지 않는 오류"
      warnText="표시하지 않는 경고"
      helperText="비활성 도움말"
      value="비활성 값"
    />
    <TextArea id="custom-label-area">
      {#snippet labelChildren()}<strong>직접 만든 레이블</strong>{/snippet}
    </TextArea>
    <TextArea
      fluid
      labelText="Fluid 기본"
      id="fluid-area"
      helperText="Fluid에서는 표시하지 않는 도움말"
      maxCount={20}
      value="Fluid 값"
    />
    <TextArea
      fluid
      invalid
      labelText="Fluid 오류"
      id="fluid-invalid-area"
      invalidText={longMessage}
      value="오류 값"
    />
    <TextArea
      fluid
      warn
      labelText="Fluid 경고"
      id="fluid-warning-area"
      warnText="Fluid 경고 메시지"
      value="경고 값"
    />
    <TextAreaFluidContext>
      <TextArea
        labelText="Fluid 문맥 상속"
        id="context-area"
        value="상속된 Fluid"
      />
    </TextAreaFluidContext>
  </section>

  <section class="flex flex-col gap-05" aria-label="Skeleton">
    <h2 class="type-heading-02">Skeleton</h2>
    <TextAreaSkeleton
      data-testid="area-skeleton"
      onclick={() => skeletonCount++}
    />
    <TextAreaSkeleton hideLabel data-testid="area-skeleton-hidden" />
    <FluidTextAreaSkeleton
      data-testid="fluid-area-skeleton"
      onclick={() => skeletonCount++}
    />
    <output data-testid="skeleton-count">{skeletonCount}</output>
  </section>
</div>
