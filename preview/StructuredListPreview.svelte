<script lang="ts">
  import Button from "graphite-ui/Button.svelte";
  import StructuredList from "graphite-ui/StructuredList.svelte";
  import StructuredListBody from "graphite-ui/StructuredListBody.svelte";
  import StructuredListCell from "graphite-ui/StructuredListCell.svelte";
  import StructuredListHead from "graphite-ui/StructuredListHead.svelte";
  import StructuredListInput from "graphite-ui/StructuredListInput.svelte";
  import StructuredListRow from "graphite-ui/StructuredListRow.svelte";
  import StructuredListSkeleton from "graphite-ui/StructuredListSkeleton.svelte";
  import StarFilled from "carbon-icons-svelte/lib/StarFilled.svelte";
  import CheckmarkFilled from "carbon-icons-svelte/lib/CheckmarkFilled.svelte";
  import type { StructuredListSortDirection } from "graphite-ui/structured-list-context.js";

  const initialRows = [
    {
      id: "alpha",
      label: "가 기본",
      description: "기본 기능을 확인하는 선택 항목입니다.",
    },
    {
      id: "beta",
      label: "나 확장",
      description:
        "길이가 긴 설명도 좁은 화면에서 줄을 바꾸어 전체 정보를 표시하며 두 열의 관계를 유지합니다.",
    },
    {
      id: "gamma",
      label: "다 비활성",
      description: "네이티브 입력의 비활성 상태를 확인합니다.",
    },
  ];
  let rows = $state([...initialRows]);
  let selected = $state<string | string[] | undefined>("alpha");
  let multiple = $state(false);
  let selection = $state(true);
  let condensed = $state(false);
  let flush = $state(false);
  let explicitName = $state(false);
  let customIcon = $state(false);
  let disabled = $state(true);
  let required = $state(false);
  let noWrap = $state(false);
  let sortAlways = $state(false);
  let translated = $state(false);
  let sortDirection = $state<StructuredListSortDirection>("none");
  let firstChecked = $state(false);
  let firstRef = $state<HTMLInputElement | null>(null);
  let rowApi = $state<{ tabindex: string } | null>(null);
  let cellApi = $state<{
    translationIds: {
      columnSortAscending: string;
      columnSortDescending: string;
    };
  } | null>(null);
  let clearCount = $state(0);
  let changeDetails = $state<(string | string[])[]>([]);
  let nativeChanges = $state(0);
  let nativeKeydowns = $state(0);
  let cellClicks = $state(0);
  let rootClicks = $state(0);
  let sortedEvents = $state<StructuredListSortDirection[]>([]);
  let submitted = $state<string[]>([]);
  let initialCheckedValue = $state<string | string[] | undefined>();
  let standaloneChecked = $state(false);
  let standaloneRef = $state<HTMLInputElement | null>(null);
  let skeletonRows = $state(5);
  let skeletonColumns = $state(3);
  let skeletonClicks = $state(0);
  const sortedRows = $derived(
    sortDirection === "none"
      ? rows
      : [...rows].sort((a, b) =>
          sortDirection === "ascending"
            ? a.label.localeCompare(b.label)
            : b.label.localeCompare(a.label),
        ),
  );
  const format = (value: unknown) => JSON.stringify(value) ?? "undefined";

  function changeSort(
    event: CustomEvent<{ direction: StructuredListSortDirection }>,
  ) {
    sortDirection = event.detail.direction;
    sortedEvents = [...sortedEvents, sortDirection];
  }
</script>

<div class="flex flex-col gap-09 [&_output]:wrap-anywhere">
  <section
    aria-label="StructuredList 선택과 정렬 계약"
    class="flex flex-col gap-05"
  >
    <h2 class="type-heading-02">StructuredList</h2>
    <div class="flex flex-wrap gap-05">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (multiple = !multiple)}>다중 선택 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (selection = !selection)}>선택 의미 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (condensed = !condensed)}>좁은 간격 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (flush = !flush)}
        >Flush 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (selected = multiple ? ["beta"] : "beta")}
        >외부 값 beta</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (selected = undefined)}>외부 값 지우기</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (explicitName = !explicitName)}>명시 이름 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (customIcon = !customIcon)}>아이콘 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (disabled = !disabled)}>비활성 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (required = !required)}>필수 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (noWrap = !noWrap)}>줄바꿈 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (sortAlways = !sortAlways)}>정렬 순환 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (translated = !translated)}>번역 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => firstRef?.focus()}>입력 ref 포커스</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() =>
          (rows = rows.some((row) => row.id === "delta")
            ? rows.filter((row) => row.id !== "delta")
            : [
                ...rows,
                {
                  id: "delta",
                  label: "라 추가",
                  description: "동적으로 추가한 선택 항목입니다.",
                },
              ])}>행 추가 제거</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() =>
          (rows = rows.some((row) => row.id === "beta")
            ? rows.filter((row) => row.id !== "beta")
            : [...rows, initialRows[1]])}>beta 제거 복원</Button
      >
    </div>
    <form
      data-testid="selection-form"
      onsubmit={(event) => {
        event.preventDefault();
        submitted = [...new FormData(event.currentTarget).entries()].map(
          ([key, value]) => `${key}=${value}`,
        );
      }}
    >
      <StructuredList
        bind:selected
        {multiple}
        {selection}
        {condensed}
        {flush}
        icon={customIcon ? StarFilled : CheckmarkFilled}
        data-testid="controlled-list"
        title="선택 목록 속성"
        onclick={() => rootClicks++}
        onclear={() => clearCount++}
        onchange={(event) => (changeDetails = [...changeDetails, event.detail])}
      >
        <StructuredListHead data-testid="controlled-head">
          <StructuredListRow head data-testid="header-row">
            <StructuredListCell
              bind:this={cellApi}
              head
              sortable
              active={sortDirection !== "none"}
              {sortDirection}
              {sortAlways}
              translateWithId={translated
                ? (id) =>
                    id === "columnSortAscending"
                      ? "오름차순 정렬"
                      : "내림차순 정렬"
                : undefined}
              onsort={changeSort}
              onclick={() => cellClicks++}
              data-testid="sort-cell">이름</StructuredListCell
            >
            <StructuredListCell head>설명</StructuredListCell>
          </StructuredListRow>
        </StructuredListHead>
        <StructuredListBody
          aria-label="선택 목록"
          data-testid="controlled-body"
        >
          {#each sortedRows as row (row.id)}
            <StructuredListRow
              bind:this={rowApi}
              label
              for={`structured-${row.id}`}
              value={row.id}
              data-testid={`row-${row.id}`}
            >
              <StructuredListCell {noWrap} data-testid={`cell-${row.id}`}
                >{row.label}</StructuredListCell
              >
              <StructuredListCell>{row.description}</StructuredListCell>
              {#if row.id === "alpha"}
                <StructuredListInput
                  bind:checked={firstChecked}
                  bind:ref={firstRef}
                  id={`structured-${row.id}`}
                  value={row.id}
                  title={`${row.label} 선택`}
                  name={explicitName ? "plan" : ""}
                  {required}
                  data-testid={`input-${row.id}`}
                  onchange={() => nativeChanges++}
                  onkeydown={() => nativeKeydowns++}
                />
              {:else}
                <StructuredListInput
                  id={`structured-${row.id}`}
                  checked={row.id === "delta"}
                  value={row.id}
                  title={`${row.label} 선택`}
                  name={explicitName ? "plan" : ""}
                  disabled={row.id === "gamma" && disabled}
                  {required}
                  data-testid={`input-${row.id}`}
                  onchange={() => nativeChanges++}
                  onkeydown={() => nativeKeydowns++}
                />
              {/if}
            </StructuredListRow>
          {/each}
        </StructuredListBody>
      </StructuredList>
      <div class="mt-05 flex flex-wrap gap-05">
        <Button expressive={true} layout="inline" type="submit">폼 제출</Button>
        <Button expressive={true} layout="inline" type="reset">폼 초기화</Button
        >
      </div>
    </form>
    <output data-testid="selection-state">{format(selected)}</output>
    <output data-testid="selection-cleared">{clearCount}</output>
    <output data-testid="selection-events">{format(changeDetails)}</output>
    <output data-testid="native-events"
      >change {nativeChanges}, keydown {nativeKeydowns}, click {rootClicks},
      sortclick {cellClicks}</output
    >
    <output data-testid="checked-binding">{String(firstChecked)}</output>
    <output data-testid="sort-events">{format(sortedEvents)}</output>
    <output data-testid="instance-exports"
      >{rowApi?.tabindex} / {cellApi?.translationIds
        .columnSortAscending}</output
    >
    <output data-testid="form-data">{format(submitted)}</output>
  </section>

  <section aria-label="기본 표와 독립 부품" class="flex flex-col gap-05">
    <h2 class="type-heading-02">기본 표와 독립 사용</h2>
    <StructuredList
      data-testid="basic-list"
      aria-describedby="basic-description"
    >
      <StructuredListHead
        ><StructuredListRow head>
          <StructuredListCell head>이름</StructuredListCell><StructuredListCell
            head>값</StructuredListCell
          >
        </StructuredListRow></StructuredListHead
      >
      <StructuredListBody
        ><StructuredListRow>
          <StructuredListCell>기본 항목</StructuredListCell><StructuredListCell
            >기본 값</StructuredListCell
          >
        </StructuredListRow></StructuredListBody
      >
    </StructuredList>
    <p id="basic-description">두 열의 기본 읽기 전용 표입니다.</p>
    <StructuredListBody data-testid="standalone-body"
      ><StructuredListRow data-testid="standalone-row"
        ><StructuredListCell data-testid="standalone-cell"
          >독립 셀</StructuredListCell
        ></StructuredListRow
      ></StructuredListBody
    >
    <StructuredListHead data-testid="standalone-head"
      ><StructuredListCell head>독립 머리글</StructuredListCell
      ></StructuredListHead
    >
    <label for="standalone-structured-input"
      >독립 입력
      <StructuredListInput
        bind:checked={standaloneChecked}
        bind:ref={standaloneRef}
        id="standalone-structured-input"
        value="standalone"
        data-testid="standalone-input"
      />
    </label>
    <Button
      expressive={true}
      layout="inline"
      onclick={() => standaloneRef?.focus()}>독립 ref 포커스</Button
    >
    <output data-testid="standalone-state">{String(standaloneChecked)}</output>
    <StructuredList
      selection
      bind:selected={initialCheckedValue}
      data-testid="prechecked-list"
    >
      <StructuredListBody aria-label="초기 선택 목록"
        ><StructuredListRow label value="initial">
          <StructuredListCell>처음부터 선택</StructuredListCell
          ><StructuredListInput
            checked
            value="initial"
            data-testid="prechecked-input"
          />
        </StructuredListRow></StructuredListBody
      >
    </StructuredList>
    <output data-testid="prechecked-state">{format(initialCheckedValue)}</output
    >
  </section>

  <section aria-label="StructuredList Skeleton" class="flex flex-col gap-05">
    <h2 class="type-heading-02">StructuredListSkeleton</h2>
    <Button
      expressive={true}
      layout="inline"
      onclick={() => {
        skeletonRows = skeletonRows === 5 ? 2 : 5;
        skeletonColumns = skeletonColumns === 3 ? 4 : 3;
      }}>스켈레톤 크기 전환</Button
    >
    <StructuredListSkeleton
      rows={skeletonRows}
      columns={skeletonColumns}
      data-testid="list-skeleton"
      title="목록 로딩"
      onclick={() => skeletonClicks++}
    />
    <output data-testid="skeleton-events">{skeletonClicks}</output>
  </section>
</div>
