<script lang="ts">
  import Dropdown from "graphite-ui/Dropdown.svelte";
  import DropdownSkeleton from "graphite-ui/DropdownSkeleton.svelte";
  import FluidDropdownSkeleton from "graphite-ui/FluidDropdownSkeleton.svelte";
  import Button from "graphite-ui/Button.svelte";
  import ComboBox from "graphite-ui/ComboBox.svelte";
  import Checkmark from "carbon-icons-svelte/lib/Checkmark.svelte";
  import Information from "carbon-icons-svelte/lib/Information.svelte";

  const items = [
    { id: "alpha", text: "Alpha 첫 번째 항목" },
    { id: "beta", text: "Beta 선택할 수 없는 항목", disabled: true },
    { id: "gamma", text: "Gamma 세 번째 항목" },
    { id: "delta", text: "Delta 네 번째 항목" },
    { id: "epsilon", text: "Epsilon 다섯 번째 항목" },
    { id: "zeta", text: "Zeta 여섯 번째 항목" },
    { id: "eta", text: "Eta 마지막 항목" },
  ];
  const large = Array.from({ length: 1000 }, (_, id) => ({
    id,
    text: `항목 ${String(id).padStart(4, "0")}`,
    disabled: id === 500,
  }));
  const wrapped = Array.from({ length: 220 }, (_, id) => ({
    id,
    text: `${id + 1}. ${"지역별로 배송 가능한 시간과 담당자를 확인할 수 있는 긴 선택 항목입니다. ".repeat((id % 4) + 1)}`,
  }));
  let selected = $state<string | undefined>("alpha");
  let open = $state(false);
  let selectedLarge = $state<number | undefined>(750);
  let selectedWrapped = $state<number | undefined>(200);
  let dropdown = $state<{
    clear: (options?: { focus?: boolean; open?: boolean }) => Promise<void>;
  }>();
  let ref = $state<HTMLButtonElement | null>(null);
  let listRef = $state<HTMLDivElement | null>(null);
  let events = $state<string[]>([]);
  let serialized = $state("");
  let dialog = $state<HTMLDialogElement>();
  let largeItems = $state(large);
  let mutableItems = $state(large.slice(0, 120));
  let mutableEndCount = $state(0);
  let skeletonClicks = $state(0);
  let wrapperClicks = $state(0);
  const longLabel =
    "Fluid의 긴 레이블은 말줄임표로 생략하지 않고 가로 스크롤로 전체 문장을 읽을 수 있어야 합니다.";
  function log(message: string) {
    events = [...events.slice(-9), message];
  }
</script>

<div class="cf-form flex flex-col gap-09">
  <section
    class="flex flex-col gap-05"
    aria-labelledby="dropdown-preview-title"
  >
    <h2 id="dropdown-preview-title" class="type-heading-03">
      Dropdown 전체 계약
    </h2>
    <p>
      비활성 항목 발견, 동일 값 재선택, 외부 바인딩, 해제와 닫기 이벤트를
      확인합니다.
    </p>
    <form
      data-form-spacing="contained"
      onsubmit={(event) => {
        event.preventDefault();
        serialized = JSON.stringify([
          ...new FormData(event.currentTarget).entries(),
        ]);
      }}
    >
      <Dropdown
        id="dropdown-main"
        name="choice"
        {items}
        bind:this={dropdown}
        bind:selectedId={selected}
        bind:open
        bind:ref
        bind:listRef
        labelText="기본 선택"
        clearable
        helperText="방향키는 비활성 항목에도 도달하고 Enter는 해당 항목을 선택하지 않습니다."
        translateWithId={(key) => (key === "open" ? "메뉴 열기" : "메뉴 닫기")}
        translateWithIdSelection={() => "선택 지우기"}
        clearSelectionText="Delete 또는 Backspace로 선택을 지웁니다."
        selectionClearedText="선택을 지웠습니다."
        onselect={(event) => log(`select:${event.detail.selectedId}`)}
        onchange={(value) => log(`change:${value}`)}
        onclose={(event) => log(`close:${event.detail.trigger}`)}
        onclear={(event) => log(`clear:${event.detail.type}`)}
        onscrollend={() => log("scrollend")}
        onclick={() => wrapperClicks++}
      />
      <div class="flex flex-wrap gap-03">
        <Button
          expressive={true}
          layout="inline"
          size="small"
          onclick={() => dropdown?.clear()}>메서드 해제</Button
        >
        <Button
          expressive={true}
          layout="inline"
          size="small"
          onclick={() => dropdown?.clear({ focus: false, open: true })}
          >해제 후 열기</Button
        >
        <Button
          expressive={true}
          layout="inline"
          size="small"
          onclick={() => {
            selected = "gamma";
          }}>외부 Gamma 선택</Button
        >
        <Button
          expressive={true}
          layout="inline"
          size="small"
          onclick={() => {
            selected = "beta";
          }}>외부 비활성 선택</Button
        >
        <Button
          expressive={true}
          layout="inline"
          size="small"
          onclick={() => {
            open = !open;
          }}>외부 열림 전환</Button
        >
        <Button expressive={true} layout="inline" size="small" type="submit"
          >폼 값 확인</Button
        >
      </div>
    </form>
    <output data-testid="dropdown-state"
      >값: {String(selected)} / 열림: {String(open)} / ref: {ref?.tagName} / listRef:
      {listRef?.tagName ?? "없음"}</output
    >
    <output data-testid="dropdown-form">{serialized}</output>
    <output data-testid="dropdown-wrapper-clicks">{wrapperClicks}</output>
    <pre
      class="type-code-01 whitespace-pre-wrap"
      data-testid="dropdown-events">{events.join("\n")}</pre>
  </section>
  <section data-form-spacing="contained" aria-label="크기와 상태">
    <h2 class="type-heading-03">크기와 상태</h2>
    {#each ["xs", "sm", "md", "lg", "xl"] as size (size)}
      <Dropdown
        {items}
        size={size as "xs" | "sm" | "md" | "lg" | "xl"}
        labelText={`크기 ${size}`}
        id={`dropdown-${size}`}
      />
    {/each}
    <Dropdown
      {items}
      labelText="오류"
      invalid
      invalidText="항목을 선택해 주세요. 긴 오류 문장도 잘리지 않고 내용을 모두 표시합니다."
    />
    <Dropdown
      {items}
      labelText="경고"
      warn
      warnText="선택할 수 있지만 추가 확인이 필요합니다."
    />
    <Dropdown
      {items}
      labelText="읽기 전용"
      selectedId="gamma"
      readonly
      clearable
      invalid
      invalidText="숨겨야 하는 오류"
    />
    <Dropdown
      {items}
      labelText="비활성"
      selectedId="gamma"
      disabled
      warn
      warnText="숨겨야 하는 경고"
    />
    <Dropdown {items} labelText="밝은 층" light />
    <Dropdown {items} labelText="숨긴 레이블" hideLabel />
    <Dropdown items={[]} labelText="빈 목록" />
  </section>
  <section data-form-spacing="contained" aria-label="인라인과 Fluid">
    <h2 class="type-heading-03">인라인과 Fluid</h2>
    <Dropdown
      {items}
      type="inline"
      direction="top"
      align="end"
      labelText="정렬"
      selectedId="gamma"
    />
    <Dropdown {items} fluid labelText="Fluid 기본" />
    <Dropdown {items} fluid condensed labelText="Fluid 좁은 항목" />
    <Dropdown
      {items}
      fluid
      labelText="Fluid 오류"
      invalid
      invalidText="정확한 값을 확인해 주세요."
    />
    <Dropdown
      {items}
      fluid
      labelText="Fluid 경고"
      warn
      warnText="선택한 값에 대한 추가 안내입니다."
    />
    <Dropdown
      {items}
      fluid
      labelText="Fluid 읽기 전용"
      readonly
      selectedId="alpha"
    />
    <Dropdown
      {items}
      fluid
      labelText="Fluid 비활성"
      disabled
      selectedId="alpha"
    />
    <DropdownSkeleton />
    <DropdownSkeleton inline />
    <FluidDropdownSkeleton
      data-testid="fluid-dropdown-skeleton"
      onclick={() => skeletonClicks++}
    />
    <output data-testid="fluid-dropdown-skeleton-events"
      >{skeletonClicks}</output
    >
    <Dropdown {items} fluid labelText={longLabel} id="dropdown-fluid-long" />
  </section>
  <section data-form-spacing="contained" aria-label="스니펫과 포털">
    <h2 class="type-heading-03">스니펫과 포털</h2>
    <Dropdown
      {items}
      labelText="사용자 렌더링"
      itemToString={(item) => `${item.id.toUpperCase()} 표시값`}
    >
      {#snippet labelChildren()}사용자 레이블 <Information
          size={16}
          aria-hidden="true"
        />{/snippet}
      {#snippet icon({ highlighted })}<Information
          size={16}
          class={highlighted ? "text-icon-primary" : "text-icon-secondary"}
        />{/snippet}
      {#snippet children({
        item,
        index,
        selected: isSelected,
        highlighted,
      })}{index + 1}. {item.text}
        {isSelected ? "선택됨" : ""}
        {highlighted ? "탐색 중" : ""}{/snippet}
      {#snippet iconRight({ selected: isSelected })}{#if isSelected}<Checkmark
            size={16}
          />{/if}{/snippet}
    </Dropdown>
    <Dropdown
      items={[{ id: "icon", text: "항목 아이콘", icon: Information }]}
      labelText="항목 아이콘"
    />
    <Dropdown items={[{ id: "long", text: "" }]} labelText="잘린 항목 전체 문구"
      >매우 긴 선택 항목 문구를 좁은 화면에서 줄임 표시로 나타내도 마우스를
      올리면 전체 문구가 기본 제목으로 제공되어야 합니다.</Dropdown
    >
    <Dropdown
      items={[{ id: "stock", text: "상품" }]}
      labelText="의미 있는 아이콘 슬롯"
    >
      {#snippet iconRight()}<span aria-label="품절">!</span>{/snippet}
    </Dropdown>
    <div class="overflow-hidden border border-border-subtle p-05">
      <Dropdown
        {items}
        portalMenu
        labelText="잘림을 벗어나는 포털"
        direction="top"
        align="end"
      />
    </div>
    <Button
      expressive={true}
      layout="inline"
      onclick={() => dialog?.showModal()}>모달 열기</Button
    >
    <dialog
      bind:this={dialog}
      class="bg-layer p-07 text-text-primary border border-border-subtle"
      aria-label="드롭다운 모달"
    >
      <div data-form-spacing="contained">
        <Dropdown {items} labelText="모달 자동 포털" />
        <ComboBox items={items.slice(0, 3)} labelText="모달 검색 포털" />
        <Button
          expressive={true}
          layout="inline"
          onclick={() => dialog?.close()}>모달 닫기</Button
        >
      </div>
    </dialog>
  </section>
  <section data-form-spacing="contained" aria-label="가상 목록">
    <h2 class="type-heading-03">고정 높이와 실측 가상 목록</h2>
    <Dropdown
      id="dropdown-virtual"
      items={largeItems}
      bind:selectedId={selectedLarge}
      labelText="천 개 항목"
      clearable
      onscrollend={() => log("virtual:scrollend")}
    />
    <output data-testid="virtual-value">{String(selectedLarge)}</output>
    <div class="flex flex-wrap gap-03">
      <Button
        expressive={true}
        layout="inline"
        size="small"
        onclick={() => {
          largeItems = largeItems.length > 10 ? large.slice(0, 5) : large;
        }}>목록 길이 변경</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        onclick={() => {
          selectedLarge = 999;
        }}>마지막 값 외부 선택</Button
      >
    </div>
    <Dropdown
      id="dropdown-measured"
      items={wrapped}
      bind:selectedId={selectedWrapped}
      labelText="줄바꿈 실측 목록"
      wrapOptions
      virtualize={{ threshold: 10, containerHeight: 240, overscan: 4 }}
    />
    <output data-testid="measured-value">{String(selectedWrapped)}</output>
    <Dropdown
      items={large.slice(0, 110)}
      labelText="가상화 끄기"
      virtualize={false}
    />
    <Dropdown
      items={large.slice(0, 30)}
      labelText="설정한 가상화"
      virtualize={{
        threshold: 10,
        containerHeight: 160,
        maxItems: 8,
        overscan: 2,
      }}
    />
    <div class="flex flex-wrap gap-03">
      <Button
        expressive={true}
        layout="inline"
        size="small"
        onmousedown={(event) => event.preventDefault()}
        onclick={(event) => {
          event.stopPropagation();
          mutableItems.push({
            id: mutableItems.length,
            text: `추가 항목 ${mutableItems.length}`,
            disabled: false,
          });
        }}>같은 배열 추가</Button
      >
      <Button
        expressive={true}
        layout="inline"
        size="small"
        onmousedown={(event) => event.preventDefault()}
        onclick={(event) => {
          event.stopPropagation();
          mutableItems.splice(0, mutableItems.length - 3);
        }}>같은 배열 축소</Button
      >
    </div>
    <Dropdown
      items={mutableItems}
      id="dropdown-mutable"
      labelText="같은 배열 변경"
      onscrollend={() => mutableEndCount++}
    />
    <output data-testid="mutable-scrollend">{mutableEndCount}</output>
  </section>
</div>
