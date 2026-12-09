<script lang="ts">
  import Toggle from "graphite-ui/Toggle.svelte";
  import ToggleSkeleton from "graphite-ui/ToggleSkeleton.svelte";
  import Button from "graphite-ui/Button.svelte";
  let toggled = $state(false);
  let readonlyValue = $state(true);
  let size = $state<"default" | "sm">("default");
  let disabled = $state(false);
  let readonly = $state(false);
  let warn = $state(false);
  let hideLabel = $state(false);
  let custom = $state(false);
  let mounted = $state(true);
  let cancelReset = $state(false);
  let changedId = $state(false);
  let formDisabled = $state(false);
  let events = $state<string[]>([]);
  let formValues = $state("");
  let ref = $state<HTMLInputElement | null>(null);
  function record(name: string) {
    events = [...events, name];
  }
</script>

<div class="flex flex-col gap-09">
  <section aria-label="토글 조작" class="flex flex-col gap-05">
    <h2 class="type-heading-02">Toggle 전체 계약</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="type-label-01"
        >크기<select
          aria-label="토글 크기"
          bind:value={size}
          class="bg-field text-text-primary border border-border-strong p-03"
          ><option value="default">default</option><option value="sm">sm</option
          ></select
        ></label
      >
      <label><input type="checkbox" bind:checked={disabled} />비활성</label>
      <label><input type="checkbox" bind:checked={readonly} />읽기 전용</label>
      <label><input type="checkbox" bind:checked={warn} />경고</label>
      <label><input type="checkbox" bind:checked={hideLabel} />라벨 숨김</label>
      <label><input type="checkbox" bind:checked={custom} />사용자 콘텐츠</label
      >
      <label
        ><input type="checkbox" bind:checked={cancelReset} />초기화 취소</label
      >
      <label
        ><input type="checkbox" bind:checked={formDisabled} />폼 비활성</label
      >
    </div>
    <div class="flex flex-wrap gap-03">
      <Button
        expressive={true}
        layout="inline"
        kind="tertiary"
        size="small"
        onclick={() => (toggled = !toggled)}>외부 값 변경</Button
      >
      <Button
        expressive={true}
        layout="inline"
        kind="tertiary"
        size="small"
        onclick={() => (changedId = !changedId)}>ID 변경</Button
      >
      <Button
        expressive={true}
        layout="inline"
        kind="tertiary"
        size="small"
        onclick={() => (mounted = !mounted)}>입력 교체</Button
      >
      <Button
        expressive={true}
        layout="inline"
        kind="tertiary"
        size="small"
        onclick={() => ref?.focus()}>입력 포커스</Button
      >
      <Button
        expressive={true}
        layout="inline"
        kind="tertiary"
        size="small"
        onclick={() => (events = [])}>이벤트 비우기</Button
      >
    </div>
  </section>
  <section aria-label="폼 토글" class="flex flex-col gap-05">
    <form
      id="toggle-form"
      data-form-spacing="contained"
      onreset={(event) => {
        if (cancelReset) event.preventDefault();
      }}
      onsubmit={(event) => {
        event.preventDefault();
        formValues = JSON.stringify([...new FormData(event.currentTarget)]);
      }}
    >
      <fieldset
        disabled={formDisabled}
        data-form-spacing="compact"
        class="border-0 p-0"
      >
        <legend class="type-heading-compact-01">알림 설정</legend>
        {#if mounted}
          <Toggle
            id={changedId ? "toggle-renamed" : "toggle-main"}
            data-testid="toggle-main"
            class="toggle-custom"
            style="--toggle-preview-marker: ready"
            name="digest"
            value="weekly"
            labelText="이메일 알림"
            labelA={custom ? off : "꺼짐"}
            labelB={custom ? on : "켜짐"}
            labelChildren={custom ? label : undefined}
            bind:toggled
            bind:ref
            {size}
            {disabled}
            {readonly}
            {warn}
            {hideLabel}
            readonlyText="읽기 전용 설정"
            warnText="이 설정을 켜면 모든 변경 알림을 받습니다."
            ontoggle={(event) => record(`toggle:${event.detail.toggled}`)}
            onchange={(event) =>
              record(`change:${event.currentTarget.checked}`)}
            onclick={() => record("click")}
            onfocus={() => record("focus")}
            onblur={() => record("blur")}
            onkeyup={(event) => record(`keyup:${event.key}`)}
            onmouseenter={() => record("mouseenter")}
            onmouseleave={() => record("mouseleave")}
            onmouseover={() => record("mouseover")}
          />
        {/if}
        <Toggle
          id="toggle-readonly"
          name="locked"
          value="fixed"
          labelText="고정 설정"
          readonly
          bind:toggled={readonlyValue}
        />
      </fieldset>
      <div class="flex gap-03">
        <Button expressive={true} layout="inline" type="submit" size="small"
          >값 확인</Button
        >
        <Button
          expressive={true}
          layout="inline"
          type="reset"
          kind="tertiary"
          size="small">폼 초기화</Button
        >
      </div>
    </form>
    <p data-testid="toggle-state">
      현재 {String(toggled)}, 고정 {String(readonlyValue)}, 참조 {ref?.id ??
        "없음"}
    </p>
    <p data-testid="toggle-events" class="wrap-anywhere">
      {events.join(" | ")}
    </p>
    <p data-testid="toggle-values">{formValues}</p>
  </section>
  <section aria-label="모든 토글 상태" class="flex flex-col gap-05">
    <h2 class="type-heading-02">크기와 상태</h2>
    <div data-form-spacing="contained" class="flex flex-wrap">
      <Toggle id="toggle-defaults" data-testid="toggle-defaults" />
      <Toggle
        data-testid="toggle-small"
        labelText="작은 토글"
        size="sm"
        toggled
      />
      <Toggle labelText="비활성 켜짐" toggled disabled />
      <Toggle labelText="작은 읽기 전용" toggled readonly size="sm" />
      <Toggle
        labelText="긴 상태 표시"
        labelA="변경 알림 받지 않음"
        labelB="모든 변경 알림을 즉시 받음"
      />
      <Toggle labelText="상태 문구 없음" labelA="" labelB="" hideLabel />
      <Toggle
        data-testid="toggle-warning"
        labelText="경고 설정"
        warn
        warnText="업무 시간 외에도 알림이 전달됩니다. 설정을 확인하세요."
      />
    </div>
  </section>
  <section aria-label="토글 Skeleton" class="flex flex-col gap-05">
    <h2 class="type-heading-02">Skeleton</h2>
    <div data-form-spacing="contained" class="flex flex-wrap">
      <ToggleSkeleton data-testid="toggle-skeleton" labelText="불러오는 설정" />
      <ToggleSkeleton
        data-testid="toggle-skeleton-small"
        size="sm"
        labelText="작은 설정"
      />
      <ToggleSkeleton
        id="toggle-skeleton-default"
        data-testid="toggle-skeleton-default"
        onclick={() => record("skeleton-click")}
      />
      <ToggleSkeleton labelChildren={label} labelText="사용자 라벨" />
    </div>
  </section>
</div>

{#snippet label()}<strong>사용자 라벨</strong>{/snippet}
{#snippet off()}<em>받지 않음</em>{/snippet}
{#snippet on()}<strong>받음</strong>{/snippet}
