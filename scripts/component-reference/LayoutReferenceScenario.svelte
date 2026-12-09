<script lang="ts">
  import { onMount } from "svelte";
  import LayoutContractProbe from "./LayoutPrimitivesContractProbe.svelte";
  type Settings = {
    mode?: "header" | "section" | "text" | "stack" | "box";
    full?: boolean;
    controlProps?: Record<string, unknown>;
  };
  let {
    original = false,
    controls = false,
  }: { original?: boolean; controls?: boolean } = $props();
  let selectedMode = $state<NonNullable<Settings["mode"]>>("header");
  let settings = $state<Settings>({});
  let revision = $state(0);
  let ref = $state<HTMLElement | null>(null);
  let mounted = $state(true);
  onMount(() => {
    const target = window as typeof window & {
      renderLayoutPrimitive?: (settings: Settings) => void;
      updateLayoutPrimitive?: (settings: Settings) => void;
      removeLayoutPrimitive?: () => void;
    };
    target.renderLayoutPrimitive = (next) => {
      settings = next;
      mounted = true;
      revision++;
    };
    target.updateLayoutPrimitive = (next) => {
      settings = next;
    };
    target.removeLayoutPrimitive = () => {
      mounted = false;
    };
    return () => {
      delete target.renderLayoutPrimitive;
      delete target.updateLayoutPrimitive;
      delete target.removeLayoutPrimitive;
    };
  });
</script>

{#if controls}
  <div data-form-spacing="compact">
    <label class="grid gap-02"
      >예시 부품
      <select
        bind:value={selectedMode}
        onchange={() => {
          settings = { mode: selectedMode };
          mounted = true;
          revision++;
        }}
      >
        <option value="header">PageHeader</option><option value="box"
          >Box</option
        ><option value="text">Text</option><option value="section"
          >Heading과 Section</option
        ><option value="stack">Stack</option>
      </select>
    </label>
  </div>
{/if}
<!-- 같은 호출 문맥에서 원본과 이식본의 레이아웃만 비교하는 독립 화면이다. -->
<div class="w-full min-w-0 type-body-01" data-layout-reference>
  {#if mounted}{#key revision}<LayoutContractProbe
        {original}
        {...settings}
        bind:ref
      />{/key}{/if}
</div>

<output data-layout-ref>{ref?.tagName ?? "none"}</output>
