<script lang="ts">
  import Add from "carbon-icons-svelte/lib/Add.svelte";
  import FileUploader from "graphite-ui/FileUploader.svelte";
  import FileUploaderButton from "graphite-ui/FileUploaderButton.svelte";
  import FileUploaderDropContainer from "graphite-ui/FileUploaderDropContainer.svelte";
  import FileUploaderItem from "graphite-ui/FileUploaderItem.svelte";
  import FileUploaderSkeleton from "graphite-ui/FileUploaderSkeleton.svelte";
  import Filename from "graphite-ui/Filename.svelte";
  import {
    formatFileSize,
    type FileStatus,
    type FileValidationRejection as FileRejection,
    type FileButtonKind,
    type FileButtonSize,
  } from "graphite-ui/file-uploader.js";
  let files = $state<readonly File[]>([]);
  let buttonFiles = $state<readonly File[]>([]);
  let dropFiles = $state<readonly File[]>([]);
  let singleFiles = $state<readonly File[]>([]);
  let ref = $state<HTMLInputElement | null>(null);
  let dropRef = $state<HTMLInputElement | null>(null);
  let uploader = $state<{ clearFiles: () => void }>();
  let events = $state<string[]>([]);
  let disabled = $state(false);
  let multiple = $state(true);
  let status = $state<FileStatus>("edit");
  let order = $state<"append" | "prepend" | "custom">("append");
  let perFile = $state(false);
  let labelSnippet = $state(false);
  let showSize = $state<"decimal" | "binary" | "custom">("decimal");
  let itemRemoved = $state(false);
  let noLabel = $state(false);
  let buttonRef = $state<HTMLInputElement | null>(null);
  const action =
    "border border-border-strong bg-layer px-04 py-03 text-text-primary focus:outline-2 focus:outline-focus";
  const kinds: FileButtonKind[] = [
    "primary",
    "secondary",
    "tertiary",
    "ghost",
    "danger",
    "danger-tertiary",
    "danger-ghost",
  ];
  const sizes: FileButtonSize[] = ["small", "field", "default", "lg", "xl"];
  const log = (name: string, list: readonly File[]) =>
    (events = [
      ...events,
      `${name}:${list.map((file) => file.name).join(",")}`,
    ]);
  const reject = (event: CustomEvent<FileRejection[]>) =>
    (events = [
      ...events,
      `rejected:${event.detail.map(({ file, reason }) => `${file.name}=${reason}`).join(",")}`,
    ]);
  const names = (list: readonly File[]) => list.map((file) => file.name);
  function programmatic() {
    files = [
      new File(["alpha"], "external.txt", {
        type: "text/plain",
        lastModified: 1,
      }),
      new File(["beta"], "error.txt", { type: "text/plain", lastModified: 2 }),
    ];
  }
</script>

<section
  data-form-spacing="compact"
  class="items-start inline-full min-inline-0"
  aria-label="파일 업로더 검증"
>
  <h2 class="type-heading-02">FileUploader 전체 계약</h2>
  <div class="flex flex-wrap gap-03">
    <button class={action} onclick={() => (disabled = !disabled)}
      >비활성 전환</button
    >
    <button class={action} onclick={() => (multiple = !multiple)}
      >다중 전환</button
    >
    <button
      class={action}
      onclick={() =>
        (status =
          status === "edit"
            ? "uploading"
            : status === "uploading"
              ? "complete"
              : "edit")}>상태 전환</button
    >
    <button
      class={action}
      onclick={() =>
        (order =
          order === "append"
            ? "prepend"
            : order === "prepend"
              ? "custom"
              : "append")}>순서 전환</button
    >
    <button class={action} onclick={() => (perFile = !perFile)}
      >개별 상태 전환</button
    >
    <button
      class={action}
      onclick={() =>
        (showSize =
          showSize === "decimal"
            ? "binary"
            : showSize === "binary"
              ? "custom"
              : "decimal")}>크기 표시 전환</button
    >
    <button class={action} onclick={() => (labelSnippet = !labelSnippet)}
      >레이블 스니펫 전환</button
    >
    <button class={action} onclick={programmatic}>외부 파일 설정</button>
    <button class={action} onclick={() => (files = [...files].reverse())}
      >외부 순서 반전</button
    >
    <button class={action} onclick={() => (files = [])}>바인딩 비우기</button>
    <button class={action} onclick={() => uploader?.clearFiles()}
      >메서드 비우기</button
    >
    <button class={action} onclick={() => (events = [])}>이벤트 비우기</button>
  </div>
  <form
    data-testid="uploader-form"
    onsubmit={(event) => event.preventDefault()}
  >
    <FileUploader
      data-testid="uploader-main"
      bind:this={uploader}
      bind:files
      bind:ref
      {multiple}
      {disabled}
      {status}
      accept={[".txt", "text/plain"]}
      maxFileSize={32}
      preventDuplicate
      orderFiles={order === "custom"
        ? (existing, added) =>
            [...existing, ...added].toSorted((a, b) =>
              a.name.localeCompare(b.name),
            )
        : order}
      name="attachments"
      labelTitle="파일 올리기"
      labelDescription="텍스트 파일, 최대 32B"
      buttonLabel="파일 선택"
      fileStatus={perFile
        ? (file) => (file.name.startsWith("error") ? "edit" : "complete")
        : undefined}
      fileInvalid={perFile
        ? (file) => file.name.startsWith("error")
        : undefined}
      fileErrorSubject={perFile ? () => "파일을 확인해 주세요" : undefined}
      fileErrorBody={perFile
        ? () => "텍스트 내용을 수정해 다시 선택하세요."
        : undefined}
      fileSize={showSize === "custom"
        ? (file, index) => `${index + 1}: ${formatFileSize(file.size)}`
        : showSize}
      iconDescription={({ fileName, status: rowStatus, invalid }) =>
        rowStatus === "edit"
          ? `${invalid ? "오류 " : ""}${fileName} 삭제`
          : `${fileName} ${rowStatus}`}
      labelTitleChildren={labelSnippet ? title : undefined}
      labelDescriptionChildren={labelSnippet ? description : undefined}
      onadd={(event) => log("add", event.detail)}
      onremove={(event) => log("remove", event.detail)}
      onchange={(event) => log("change", event.detail)}
      onclear={() => (events = [...events, "clear"])}
      onrejected={reject}
      onkeydown={(event) => (events = [...events, `row-key:${event.key}`])}
    />
  </form>
  {#snippet title()}<span data-testid="title-snippet">제목 스니펫</span
    >{/snippet}
  {#snippet description()}<span data-testid="description-snippet"
      >설명 스니펫</span
    >{/snippet}
  <output class="block inline-full wrap-anywhere" data-testid="uploader-state"
    >{JSON.stringify({
      files: names(files),
      buttonFiles: names(buttonFiles),
      dropFiles: names(dropFiles),
      singleFiles: names(singleFiles),
      disabled,
      multiple,
      status,
      order,
      perFile,
      showSize,
      ref: !!ref,
      buttonRef: !!buttonRef,
      dropRef: !!dropRef,
    })}</output
  >
  <output class="block inline-full wrap-anywhere" data-testid="uploader-events"
    >{JSON.stringify(events)}</output
  >
  <h3 class="type-heading-01">독립 버튼과 네이티브 속성</h3>
  <form data-testid="button-form" onsubmit={(event) => event.preventDefault()}>
    <FileUploaderButton
      data-testid="button-input"
      bind:files={buttonFiles}
      bind:ref={buttonRef}
      name="button-files"
      labelText="독립 파일 선택"
      multiple
      preventDuplicate
      maxFileSize={32}
      accept=".txt"
      onchange={(event) => log("button-change", event.detail)}
      onrejected={reject}
      onclick={() => (events = [...events, "button-input-click"])}
      onkeydown={(event) => (events = [...events, `button-key:${event.key}`])}
    />
  </form>
  <button class={action} onclick={() => (buttonFiles = [])}
    >독립 버튼 비우기</button
  >
  <h3 class="type-heading-01">드롭과 검증 함수</h3>
  <form
    data-testid="drop-form"
    class="inline-full"
    onsubmit={(event) => event.preventDefault()}
  >
    <FileUploaderDropContainer
      data-testid="drop-zone"
      bind:files={dropFiles}
      bind:ref={dropRef}
      name="dropped"
      {disabled}
      maxFileSize={32}
      preventDuplicate
      accept={[".txt"]}
      validateFiles={(incoming) =>
        incoming.filter((file) => !file.name.startsWith("invalid"))}
      onadd={(event) => log("drop-add", event.detail)}
      onchange={(event) => log("drop-change", event.detail)}
      onrejected={reject}
      ondragover={() => (events = [...events, "dragover"])}
      ondragleave={() => (events = [...events, "dragleave"])}
      ondrop={() => (events = [...events, "drop"])}
      onclick={() => (events = [...events, "drop-input-click"])}
      onkeydown={(event) => (events = [...events, `drop-key:${event.key}`])}
    >
      {#snippet labelChildren()}<span data-testid="drop-label"
          >파일을 끌어 놓거나 선택하세요.</span
        >{/snippet}
    </FileUploaderDropContainer>
  </form>
  <button class={action} onclick={() => (dropFiles = [])}>드롭 비우기</button>
  <FileUploaderDropContainer
    data-testid="single-drop"
    multiple={false}
    bind:files={singleFiles}
    labelText="단일 드롭"
    onadd={(event) => log("single-add", event.detail)}
  />
  <h3 class="type-heading-01">상태와 오류, 파일명과 크기</h3>
  <div data-testid="static-items" class="inline-full">
    <FileUploaderItem
      name="진행 중.txt"
      fileSize={1234}
      iconDescription="독립 파일 업로드 중"
    />
    <FileUploaderItem name="완료.txt" status="complete" fileSize="1.2 KiB" />
    {#if !itemRemoved}<FileUploaderItem
        id="deletable"
        name="삭제.txt"
        status="edit"
        ondelete={(event) => {
          events = [...events, `delete:${event.detail}`];
          itemRemoved = true;
        }}
      />{/if}
    {#each ["default", "field", "small"] as itemSize (itemSize)}
      <FileUploaderItem
        name={`아주 긴 파일 이름을 여러 번 반복해서 잘림 상태를 확인합니다-${itemSize}.txt`}
        size={itemSize as "default" | "field" | "small"}
        status="edit"
        invalid
        errorSubject="파일 형식 오류"
        errorBody="파일을 다시 확인해 주세요."
        fileSize={2048}
        iconDescription={({ fileName }) => `${fileName} 삭제`}
      />
    {/each}
  </div>
  <div data-testid="filename-raw" class="flex items-center gap-05">
    <Filename status="complete" iconDescription="  " /><Filename
      status="edit"
      fileName="raw.txt"
      invalid
      iconDescription={({ fileName }) => `${fileName} 삭제`}
      onclick={() => (events = [...events, "raw-click"])}
    />
  </div>
  <h3 class="type-heading-01">버튼 종류와 크기</h3>
  <div data-testid="button-variants" class="flex flex-wrap items-start gap-05">
    {#each kinds as kind (kind)}{#each sizes as size (size)}<FileUploaderButton
          {kind}
          {size}
          labelText={`${kind}-${size}`}
          icon={Add}
          disableLabelChanges
        />{/each}{/each}
    {#each kinds as kind (kind)}<FileUploaderButton
        {kind}
        labelText={`${kind}-disabled`}
        disabled
        icon={Add}
      />{/each}
  </div>
  <h3 class="type-heading-01">아이콘 버튼과 툴팁</h3>
  <div
    data-testid="icon-variants"
    class="flex flex-wrap items-start gap-07 p-07"
  >
    {#each ["top", "right", "bottom", "left"] as position (position)}{#each ["start", "center", "end"] as alignment (alignment)}
        <FileUploaderButton
          labelText=""
          icon={Add}
          iconDescription={`${position}-${alignment} 파일 선택`}
          tooltipPosition={position as "top" | "right" | "bottom" | "left"}
          tooltipAlignment={alignment as "start" | "center" | "end"}
          disableLabelChanges
        />
      {/each}{/each}
    <FileUploaderButton
      labelText=""
      icon={Add}
      iconDescription="숨긴 설명 파일 선택"
      hideTooltip
    />
    <FileUploaderButton
      labelText=""
      icon={Add}
      iconDescription="비활성 아이콘"
      disabled
    />
    <FileUploaderButton
      labelText=""
      icon={Add}
      iconDescription="스니펫 있는 버튼"
      >{#snippet labelChildren()}버튼 스니펫{/snippet}</FileUploaderButton
    >
  </div>
  <h3 class="type-heading-01">Skeleton</h3>
  <button class={action} onclick={() => (noLabel = !noLabel)}
    >Skeleton 레이블 전환</button
  >
  <FileUploaderSkeleton
    data-testid="uploader-skeleton"
    hideLabelTitle={noLabel}
    hideLabelDescription={noLabel}
  />
</section>
