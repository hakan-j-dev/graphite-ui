<script lang="ts">
  import Link from "../../../references/carbon-reference/node_modules/carbon-components-svelte/src/Link/Link.svelte";
  import DataTable from "../../../references/carbon-reference/node_modules/carbon-components-svelte/src/DataTable/DataTable.svelte";
  import Toolbar from "../../../references/carbon-reference/node_modules/carbon-components-svelte/src/DataTable/Toolbar.svelte";
  import ToolbarContent from "../../../references/carbon-reference/node_modules/carbon-components-svelte/src/DataTable/ToolbarContent.svelte";
  import ToolbarBatchActions from "../../../references/carbon-reference/node_modules/carbon-components-svelte/src/DataTable/ToolbarBatchActions.svelte";
  import ToolbarSearch from "../../../references/carbon-reference/node_modules/carbon-components-svelte/src/DataTable/ToolbarSearch.svelte";
  import "../../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
  import rows from "./rows.json";
  const headers = [
    { key: "name", value: "이름" },
    { key: "group", value: "그룹" },
    { key: "count", value: "수량" },
  ] as const;
  const sizes = {
    xs: "compact",
    sm: "short",
    lg: "medium",
    xl: "tall",
  } as const;
  const key = new URLSearchParams(location.search).get("size") ?? "lg";
  if (!(key in sizes)) throw new Error("고정 Svelte에 없는 행 크기입니다.");
  const size = sizes[key as keyof typeof sizes];
</script>

<DataTable
  {rows}
  headers={[...headers]}
  {size}
  sortable
  batchExpansion
  batchSelection
  title="목록"
  description="검색과 선택"
>
  <Toolbar>
    <ToolbarBatchActions />
    <ToolbarContent>
      <ToolbarSearch
        persistent
        aria-label="검색"
        placeholder="검색"
        shouldFilterRows
      />
    </ToolbarContent>
  </Toolbar>
  <svelte:fragment slot="expandedRow" let:row
    ><Link href={`#${row.id}`}>{row.name} 상세</Link></svelte:fragment
  >
</DataTable>
