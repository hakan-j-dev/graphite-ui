<script lang="ts">
  import Original from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/MultiSelect/MultiSelect.svelte";
  import type {
    MultiSelectProps,
    MultiSelectItem,
    MultiSelectClearOptions,
  } from "graphite-ui/multi-select.js";
  let {
    selectedIds = $bindable<readonly string[]>([]),
    value = $bindable(""),
    open = $bindable(false),
    inputRef = $bindable<HTMLInputElement | null>(null),
    multiSelectRef = $bindable<HTMLDivElement | null>(null),
    fieldRef = $bindable<HTMLButtonElement | HTMLDivElement | null>(null),
    selectionRef = $bindable<HTMLDivElement | null>(null),
    highlightedId = $bindable<string | null>(null),
    sortedItems = $bindable<
      readonly (MultiSelectItem<string> & { checked: boolean })[]
    >([]),
    listRef = $bindable<HTMLDivElement | null>(null),
    children,
    group,
    labelChildren,
    onselect,
    onclear,
    onclose,
    onblur,
    onfocus,
    oninput,
    onkeydown,
    onkeyup,
    onpaste,
    onscroll,
    onscrollend,
    itemToInput,
    ...rest
  }: MultiSelectProps<MultiSelectItem<string>> = $props();
  const originalProps: Record<string, unknown> = $derived({
    ...Object.fromEntries(
      Object.entries(rest).filter(
        ([key]) => key !== "decorator" && key !== "slug",
      ),
    ),
    itemToInput: itemToInput
      ? (item: MultiSelectItem<string>) => itemToInput(item) ?? {}
      : undefined,
  });
  const hasSnippets = $derived(!!children || !!group || !!labelChildren);
  let subject: Original | undefined = $state();
  let originalFieldRef = $state<HTMLButtonElement | null>(null);
  $effect(() => {
    if (fieldRef !== originalFieldRef) fieldRef = originalFieldRef;
  });
  export async function clear(options?: MultiSelectClearOptions) {
    await subject?.clear(options);
  }
</script>

<!-- 고정 원본의 슬롯·이벤트 문법만 새 검증 하네스에 연결한다. 원본 본체와 치수는 바꾸지 않는다. -->
{#if hasSnippets}
  <Original
    bind:this={subject}
    {...originalProps}
    bind:selectedIds
    bind:value
    bind:open
    bind:inputRef
    bind:multiSelectRef
    bind:fieldRef={originalFieldRef}
    bind:selectionRef
    bind:highlightedId
    bind:sortedItems
    bind:listRef
    on:select={(event) => onselect?.(event)}
    on:clear={(event) => onclear?.(event)}
    on:close={(event) => onclose?.(event)}
    on:blur={(event) => onblur?.(event)}
    on:focus={(event) =>
      onfocus?.(
        event as FocusEvent & { currentTarget: EventTarget & HTMLInputElement },
      )}
    on:input={(event) =>
      oninput?.(
        event as InputEvent & { currentTarget: EventTarget & HTMLInputElement },
      )}
    on:keydown={(event) =>
      onkeydown?.(
        event as KeyboardEvent & {
          currentTarget: EventTarget & HTMLInputElement;
        },
      )}
    on:keyup={(event) =>
      onkeyup?.(
        event as KeyboardEvent & {
          currentTarget: EventTarget & HTMLInputElement;
        },
      )}
    on:paste={(event) =>
      onpaste?.(
        event as ClipboardEvent & {
          currentTarget: EventTarget & HTMLInputElement;
        },
      )}
    on:scroll={(event) => onscroll?.(event)}
    on:scrollend={(event) => onscrollend?.(event)}
    let:item
    let:index
    let:selected
    let:highlighted
  >
    <svelte:fragment slot="labelChildren"
      >{#if labelChildren}{@render labelChildren()}{:else}{rest.labelText}{/if}</svelte:fragment
    >
    <svelte:fragment slot="group" let:group={name} let:items
      >{#if group}{@render group({
          group: name,
          items,
        })}{:else}{name}{/if}</svelte:fragment
    >
    {#if children}{@render children({
        item,
        index,
        selected,
        highlighted,
      })}{:else}{rest.itemToString?.(item) ?? item.text ?? item.id}{/if}
  </Original>
{:else}
  <Original
    bind:this={subject}
    {...originalProps}
    bind:selectedIds
    bind:value
    bind:open
    bind:inputRef
    bind:multiSelectRef
    bind:fieldRef={originalFieldRef}
    bind:selectionRef
    bind:highlightedId
    bind:sortedItems
    bind:listRef
    on:select={(event) => onselect?.(event)}
    on:clear={(event) => onclear?.(event)}
    on:close={(event) => onclose?.(event)}
    on:blur={(event) => onblur?.(event)}
    on:focus={(event) =>
      onfocus?.(
        event as FocusEvent & { currentTarget: EventTarget & HTMLInputElement },
      )}
    on:input={(event) =>
      oninput?.(
        event as InputEvent & { currentTarget: EventTarget & HTMLInputElement },
      )}
    on:keydown={(event) =>
      onkeydown?.(
        event as KeyboardEvent & {
          currentTarget: EventTarget & HTMLInputElement;
        },
      )}
    on:keyup={(event) =>
      onkeyup?.(
        event as KeyboardEvent & {
          currentTarget: EventTarget & HTMLInputElement;
        },
      )}
    on:paste={(event) =>
      onpaste?.(
        event as ClipboardEvent & {
          currentTarget: EventTarget & HTMLInputElement;
        },
      )}
    on:scroll={(event) => onscroll?.(event)}
    on:scrollend={(event) => onscrollend?.(event)}
  />
{/if}
