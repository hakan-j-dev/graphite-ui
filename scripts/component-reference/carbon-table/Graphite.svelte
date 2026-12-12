<script lang="ts">
  import {
    DataTable,
    Link,
    Toolbar,
    ToolbarSearch,
    ToolbarBatchActions,
    ToolbarContent,
  } from "graphite-ui";
  import rows from "./rows.json";
  import "../../../preview/styles.css";
  const headers = [
    { key: "name", value: "이름" },
    { key: "group", value: "그룹" },
    { key: "count", value: "수량" },
  ] as const;
  const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
  const size =
    sizes.find(
      (item) => item === new URLSearchParams(location.search).get("size"),
    ) ?? "lg";
</script>

<DataTable
  {rows}
  {headers}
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
        labelText="검색"
        placeholder="검색"
        hideLabel
        shouldFilterRows
      />
    </ToolbarContent>
  </Toolbar>
  {#snippet expandedRow({ row })}<Link href={`#${row.id}`}>{row.name} 상세</Link
    >{/snippet}
</DataTable>
