<script lang="ts">
  import FileUploaderItem from "graphite-ui/FileUploaderItem.svelte";
  import FileUploader from "graphite-ui/FileUploader.svelte";
  import type { FileStatus } from "graphite-ui/file-uploader.js";
  const longName =
    "현장별 도시락 주문과 배송 내역을 모두 포함하는 아주 긴 파일 이름-2026-10-29.csv";
  let name = $state(longName),
    status = $state<FileStatus>("edit"),
    invalid = $state(false),
    size = $state<"default" | "field" | "small">("default"),
    fileSize = $state(true),
    narrow = $state(false),
    mounted = $state(true),
    deletes = $state(0);
  let uploaderFiles = $state<readonly File[]>([]);
  const action =
    "border border-border-strong bg-layer px-04 py-03 text-text-primary focus:outline-2 focus:outline-focus";
</script>

<section
  aria-label="긴 파일명 설명 검증"
  data-form-spacing="compact"
  class="inline-full min-inline-0 items-start"
>
  <h2 class="type-heading-02">잘린 파일명 전체 설명</h2>
  <div class="flex flex-wrap gap-03">
    <button class={action} onclick={() => (name = longName)}>긴 파일명</button>
    <button class={action} onclick={() => (name = "짧은.txt")}
      >짧은 파일명</button
    >
    <button class={action} onclick={() => (name = "주문내역-2026.csv")}
      >기준 파일명</button
    >
    <button class={action} onclick={() => (name = "배송내역-2026.csv")}
      >이름 갱신</button
    >
    <button class={action} onclick={() => (mounted = !mounted)}
      >파일 행 마운트</button
    >
    <button
      class={action}
      onclick={() =>
        (uploaderFiles = [new File(["abcd"], longName, { type: "text/csv" })])}
      >전체 업로더 설정</button
    >
  </div>
  <div data-form-spacing="compact" class="items-start">
    <label><input type="checkbox" bind:checked={invalid} />파일 오류</label>
    <label
      ><input type="checkbox" bind:checked={fileSize} />파일 크기 표시</label
    >
    <label
      ><input type="checkbox" bind:checked={narrow} />파일명 영역 축소</label
    >
    <label
      >상태<select aria-label="파일 상태" bind:value={status}
        ><option value="edit">edit</option><option value="uploading"
          >uploading</option
        ><option value="complete">complete</option></select
      ></label
    >
    <label
      >행 크기<select aria-label="파일 행 크기" bind:value={size}
        ><option value="default">default</option><option value="field"
          >field</option
        ><option value="small">small</option></select
      ></label
    >
  </div>
  <button type="button" class={action} data-testid="filename-before"
    >파일명 앞</button
  >
  <div
    data-testid="filename-measure-frame"
    class={narrow ? "inline-40" : "inline-80"}
  >
    {#if mounted}<FileUploaderItem
        id="tooltip-file"
        data-testid="filename-item"
        {name}
        {status}
        {invalid}
        {size}
        fileSize={fileSize ? 1234 : undefined}
        errorSubject="파일 확인"
        errorBody="다시 확인해 주세요."
        iconDescription={({ fileName }) => `${fileName} 삭제`}
        ondelete={() => deletes++}
      />{/if}
  </div>
  <button type="button" class={action} data-testid="filename-after"
    >파일명 뒤</button
  >
  <output
    data-testid="filename-state"
    class="block inline-full min-inline-0 wrap-anywhere"
    >{JSON.stringify({
      name,
      status,
      invalid,
      size,
      fileSize,
      narrow,
      mounted,
      deletes,
    })}</output
  >
  <FileUploader
    data-testid="filename-uploader"
    files={uploaderFiles}
    status="edit"
    fileSize
    buttonLabel="파일 선택"
    iconDescription={({ fileName }) => `${fileName} 삭제`}
  />
</section>
