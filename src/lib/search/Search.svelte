<script lang="ts" module>
  export type { SearchProps, SearchSize, SearchValue } from "./search.js";
</script>

<script lang="ts">
  import { isCompositionKey } from "../internal/composition.js";
  import { getContext, onDestroy, tick, untrack } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import SearchIcon from "../icons/Search.svelte";
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import Loading from "../loading/Loading.svelte";
  import SearchSkeleton from "./SearchSkeleton.svelte";
  import {
    buildFieldIds,
    resolveStatusDescribedBy,
    resolveValidationVisibility,
  } from "../internal/field-status.js";
  import { formReset } from "../internal/form-reset.js";
  import {
    searchHeights,
    type SearchProps,
    type SearchSkeletonProps,
    type SearchValue,
  } from "./search.js";

  let {
    value = $bindable<SearchValue>(""),
    size = "xl",
    searchClass = "",
    skeleton = false,
    light = false,
    disabled = false,
    helperText = "",
    readonly = false,
    expandable = false,
    expanded = $bindable(false),
    fluid = false,
    placeholder = "Search...",
    autocomplete = "off",
    autofocus = false,
    closeButtonLabelText = "Clear search input",
    labelText = "",
    hideLabel = false,
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    icon: Icon = SearchIcon,
    id,
    ref = $bindable<HTMLInputElement | null>(null),
    selectTextOnFocus = false,
    loading = false,
    debounce = 0,
    labelChildren,
    class: className,
    onclick,
    onnativeclick,
    oninput,
    onfocus,
    onblur,
    onkeydown,
    onsearch,
    onclear,
    onexpand,
    oncollapse,
    ...rest
  }: SearchProps = $props();
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const hasLabel = $derived(Boolean(labelText.trim() || labelChildren));
  const skeletonProps = $derived(rest as unknown as SearchSkeletonProps);
  const form = getContext<{ isFluid?: boolean } | undefined>("carbon:Form");
  const isFluid = $derived(!expandable && (fluid || !!form?.isFluid));
  const { showInvalid, showWarn } = $derived(
    resolveValidationVisibility({
      invalid,
      warn,
      disabled: !!disabled,
      readonly: !!readonly,
    }),
  );
  const { helperId, errorId, warnId } = $derived(buildFieldIds(fieldId));
  const describedBy = $derived(
    resolveStatusDescribedBy({
      showInvalid,
      showWarn,
      helperText,
      isFluid,
      helperId,
      errorId,
      warnId,
      includeErrorId: false,
    }),
  );
  const empty = $derived(value === "" || value == null);
  let previousExpanded = untrack(() => expanded);
  let expandButton = $state<HTMLButtonElement | null>(null);
  let skipSelectOnFocus = false;
  let searchTimer: ReturnType<typeof setTimeout> | undefined;
  const motionStyle = `--search-duration: ${resolveDuration("fast-02")}; --search-expand-duration: ${resolveDuration("fast-01")}; --search-easing: ${motion("standard", "productive")}`;

  function cancelSearch() {
    clearTimeout(searchTimer);
  }
  function dispatchSearch() {
    onsearch?.(new CustomEvent("search", { detail: value ?? "" }));
  }
  function clear() {
    if (readonly || disabled) return;
    value = "";
    ref?.focus();
    cancelSearch();
    onclear?.(new CustomEvent("clear", { detail: null }));
  }
  export function focusWithoutSelect() {
    skipSelectOnFocus = true;
    ref?.focus();
  }
  $effect(() => {
    void debounce;
    cancelSearch();
  });
  $effect(() => {
    if (expanded !== previousExpanded) {
      previousExpanded = expanded;
      if (expanded) onexpand?.(new CustomEvent("expand", { detail: null }));
      else oncollapse?.(new CustomEvent("collapse", { detail: null }));
    }
    if (expanded && ref)
      tick().then(() => {
        if (expanded) ref?.focus();
      });
  });
  onDestroy(cancelSearch);
  const magnifierClasses = $derived([
    "absolute z-2 inline-05 block-05 pointer-events-none [&_svg]:inline-full [&_svg]:block-full",
    isFluid
      ? "inset-be-(--cds-fluid-text-input-padding-block-end) inset-e-05 text-icon-primary"
      : "inset-bs-1/2 inset-s-[calc((var(--search-height)-1rem)/2)] -translate-y-1/2",
    disabled
      ? "text-icon-disabled"
      : expandable && !expanded
        ? "text-icon-primary"
        : "text-icon-secondary",
  ]);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#snippet magnifier()}
  <span class={magnifierClasses} aria-hidden={loading ? undefined : true}>
    {#if loading}<Loading
        small
        withOverlay={false}
        description="Searching"
      />{:else}<Icon />{/if}
  </span>
{/snippet}
{#if skeleton}
  <SearchSkeleton {size} {...skeletonProps} class={className} {onclick} />
{:else}
  <div
    role="search"
    aria-labelledby={hasLabel ? `${fieldId}-search` : undefined}
    data-invalid={showInvalid || undefined}
    data-warn={showWarn || undefined}
    data-label-hidden={hideLabel || undefined}
    data-fluid={isFluid || undefined}
    data-expanded={expandable ? expanded : undefined}
    style={motionStyle}
    class={[
      "cf-search relative flex min-inline-0 items-center",
      searchHeights[size],
      isFluid ? "block-10 inline-full" : "block-(--search-height)",
      expandable && !expanded ? "inline-(--search-height)" : "inline-full",
      expandable &&
        "[transition:inline-size_var(--search-expand-duration)_var(--search-easing)] motion-reduce:transition-none",
      "in-[.cf-contained-list]:sticky in-[.cf-contained-list]:z-1 in-[.cf-contained-list]:inset-bs-(--cf-contained-row-height)",
      searchClass,
    ]}
  >
    {#if expandable && !expanded}
      <button
        bind:this={expandButton}
        type="button"
        aria-expanded={expanded}
        aria-controls={fieldId}
        disabled={!!disabled}
        aria-label={labelText.trim() || placeholder || "Open search"}
        class="absolute inset-bs-0 inset-s-0 inline-(--search-height) block-(--search-height) border-0 rounded-00 bg-transparent p-0 cursor-pointer outline-none focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 hover:bg-background-hover active:bg-background-selected disabled:cursor-not-allowed disabled:hover:bg-transparent"
        onclick={() => {
          expanded = true;
        }}>{@render magnifier()}</button
      >
    {:else}{@render magnifier()}{/if}
    {#if hasLabel}<label
        id={`${fieldId}-search`}
        for={fieldId}
        class={[
          "type-label-01",
          isFluid
            ? "absolute z-1 inset-bs-(--cds-fluid-text-input-padding-block-end) inset-s-05 flex items-center block-05 inline-[calc(100%-2rem)] m-0 overflow-x-auto whitespace-nowrap scrollbar-none [&::-webkit-scrollbar]:hidden"
            : "sr-only",

          isFluid && hideLabel && "sr-only",
          isFluid && labelChildren && "gap-03 overflow-visible",
          disabled ? "text-text-disabled" : "text-text-secondary",
        ]}
        >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</label
      >{/if}
    <!-- svelte-ignore a11y_autofocus -->
    <input
      bind:this={ref}
      {value}
      use:formReset={() => {
        cancelSearch();
        if (ref) value = ref.value;
      }}
      type="search"
      autofocus={autofocus === true ? true : undefined}
      {autocomplete}
      {disabled}
      {readonly}
      id={fieldId}
      {placeholder}
      aria-busy={loading || undefined}
      data-invalid={showInvalid || undefined}
      aria-invalid={showInvalid || undefined}
      data-warn={showWarn || undefined}
      aria-errormessage={showInvalid ? errorId : undefined}
      aria-describedby={describedBy}
      {...rest}
      tabindex={expandable && !expanded ? -1 : rest.tabindex}
      inert={expandable && !expanded ? true : rest.inert}
      class={[
        "cf-search-input peer type-body-compact-01 box-border min-inline-0 appearance-none rounded-00 border-0 border-be text-text-primary text-ellipsis outline-none placeholder:text-text-placeholder focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 disabled:cursor-not-allowed disabled:text-text-disabled [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [transition:background-color_var(--search-duration)_var(--search-easing),outline_var(--search-duration)_var(--search-easing)] motion-reduce:transition-none",
        readonly ? "bg-transparent" : light ? "bg-field-02" : "bg-field",
        disabled && !isFluid
          ? "border-transparent placeholder:text-field"
          : readonly || disabled
            ? "border-border-subtle"
            : "border-border-strong",
        isFluid
          ? "inline-full block-full pt-07 pb-(--cds-fluid-text-input-padding-block-end) ps-05 pe-[calc(var(--cds-spacing-09)+var(--cds-spacing-08))]"
          : [
              "block-(--search-height)",
              expandable && !expanded
                ? "inline-0 p-0 bg-transparent border-0 placeholder:opacity-0"
                : "inline-full px-(--search-height) py-0",
            ],
        !isFluid &&
          (showInvalid || showWarn) &&
          (size === "xs"
            ? "pe-[calc(var(--search-height)+var(--cds-spacing-05)+var(--cds-spacing-02))]"
            : "pe-[calc(var(--search-height)+var(--cds-spacing-06))]"),
        !readonly &&
          (expandable
            ? "in-[.cf-contained-list]:bg-field"
            : "in-[.cf-contained-list]:bg-background"),
        "in-[.cf-contained-list]:border-be in-[.cf-contained-list]:border-border-subtle",
        className,
      ]}
      onclick={onnativeclick}
      oninput={(event) => {
        oninput?.(event);
        value = event.currentTarget.value;
        cancelSearch();
        if (debounce > 0) searchTimer = setTimeout(dispatchSearch, debounce);
      }}
      onfocus={(event) => {
        onfocus?.(event);
        if (expandable && !disabled) expanded = true;
        const skip = skipSelectOnFocus;
        skipSelectOnFocus = false;
        if (selectTextOnFocus && !disabled && !skip)
          tick().then(() => ref?.select());
      }}
      onblur={(event) => {
        onblur?.(event);
        if (expanded && empty) expanded = false;
      }}
      onkeydown={(event) => {
        onkeydown?.(event);
        if (event.defaultPrevented || isCompositionKey(event)) return;
        if (event.key === "Escape") {
          if (!readonly && !empty) {
            value = "";
            cancelSearch();
            onclear?.(new CustomEvent("clear", { detail: null }));
            event.preventDefault();
          } else if (expandable && expanded) {
            expanded = false;
            event.preventDefault();
            // Escape로 접은 경우에만 새로 마운트한 돋보기로 포커스를 돌린다.
            void tick().then(() => expandButton?.focus());
          }
        } else if (event.key === "Enter") {
          event.preventDefault();
          cancelSearch();
          dispatchSearch();
        }
      }}
    />
    {#if showInvalid || showWarn}
      <span
        class={[
          "absolute z-2 inline-05 block-05 pointer-events-none",
          isFluid
            ? "inset-bs-03 inset-e-05"
            : "inset-e-(--search-height) inset-bs-1/2 -translate-y-1/2",
          showInvalid ? "text-support-error" : "text-support-warning",
        ]}
        aria-hidden="true"
        >{#if showInvalid}<WarningFilled />{:else}<WarningAltFilled
            class="**:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail) **:data-[icon-path=inner-path]:opacity-100"
          />{/if}</span
      >
    {/if}
    <button
      type="button"
      {disabled}
      aria-label={closeButtonLabelText}
      class={[
        "absolute flex items-center justify-center box-border border border-transparent rounded-00 bg-transparent p-0 text-icon-primary cursor-pointer outline-none hover:bg-field-hover focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 active:bg-background-selected disabled:cursor-not-allowed disabled:bg-transparent disabled:text-icon-disabled",
        isFluid
          ? "inset-be-0 inset-e-09 block-size-md inline-size-md border-0 after:absolute after:inset-be-0 after:inset-s-0 after:inline-full after:block-px after:content-[''] peer-focus:after:block-0 peer-focus:after:border-be-2 peer-focus:after:border-focus peer-not-focus:not-disabled:after:bg-border-strong [transition:background-color_var(--search-expand-duration)_var(--search-easing)] motion-reduce:transition-none"
          : "inset-bs-0 inset-e-0 block-(--search-height) inline-(--search-height) peer-focus:[&:hover]:bg-transparent peer-focus:[&:hover]:outline-none peer-focus:[&:hover]:after:absolute peer-focus:[&:hover]:after:inset-bs-01 peer-focus:[&:hover]:after:inset-be-01 peer-focus:[&:hover]:after:inset-s-0 peer-focus:[&:hover]:after:inset-e-01 peer-focus:[&:hover]:after:bg-field-hover peer-focus:[&:hover]:after:content-['']",
        "in-[.cf-contained-list]:border-e-2 in-[.cf-contained-list]:border-e-transparent in-[.cf-contained-list]:active:outline-none in-[.cf-contained-list]:peer-focus:hover:border-2 in-[.cf-contained-list]:peer-focus:hover:border-focus in-[.cf-contained-list]:peer-focus:hover:border-s-0 in-[.cf-contained-list]:peer-focus:hover:outline-none",
        (readonly || empty || (expandable && !expanded)) &&
          "invisible opacity-0",
      ]}
      onclick={(event) => {
        onclick?.(event);
        clear();
      }}
      ><Close
        class={["relative z-1", isFluid && "mb-01"]}
        size={size === "xl" ? 20 : 16}
        aria-hidden="true"
      /></button
    >
  </div>
  {#if !showInvalid && !showWarn && helperText}<div
      id={helperId}
      class={[
        "type-helper-text-01 mt-02",
        disabled ? "text-text-disabled" : "text-text-secondary",
      ]}
    >
      {helperText}
    </div>{/if}
  {#if showInvalid}<div
      id={errorId}
      class="type-helper-text-01 mt-02 text-text-error"
      role="alert"
    >
      {invalidText}
    </div>{/if}
  {#if showWarn}<div
      id={warnId}
      class="type-helper-text-01 mt-02 text-text-secondary"
    >
      {warnText}
    </div>{/if}
{/if}
