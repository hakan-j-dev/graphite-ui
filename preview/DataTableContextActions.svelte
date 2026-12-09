<script lang="ts">
  import { getContext } from "svelte";
  import type { CarbonDataTableContext } from "graphite-ui/data-table-context.js";
  const context =
    getContext<CarbonDataTableContext<{ id: boolean; text: string }>>(
      "carbon:DataTable",
    );
  const control =
    "border border-border-strong bg-layer px-05 py-03 text-text-primary cursor-pointer focus-visible:outline-2 focus-visible:outline-focus";
</script>

<div class="flex flex-wrap gap-03">
  <button
    class={control}
    onclick={() => context.tableRows.set([{ id: false, text: "문맥 교체" }])}
    >문맥 행 교체</button
  >
  <button
    class={control}
    onclick={() =>
      context.tableRows.update((rows) =>
        rows.map((row) => ({ ...row, text: "문맥 갱신" })),
      )}>문맥 행 갱신</button
  >
  <button class={control} onclick={() => context.filterRows("원래")}
    >문맥 원본 검색</button
  >
</div>
