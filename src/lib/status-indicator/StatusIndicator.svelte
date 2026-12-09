<script lang="ts" module>
  const LARGE_TEXT_SIZE = 14;
  export const ShapeIndicatorKinds = [
    "failed",
    "critical",
    "high",
    "medium",
    "low",
    "cautious",
    "caution-minor",
    "undefined",
    "stable",
    "informative",
    "incomplete",
    "draft",
  ] as const;
  export type ShapeIndicatorKind = (typeof ShapeIndicatorKinds)[number];
</script>

<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import CircleStroke from "carbon-icons-svelte/lib/CircleStroke.svelte";
  import CircleFill from "carbon-icons-svelte/lib/CircleFill.svelte";
  import LowSeverity from "carbon-icons-svelte/lib/LowSeverity.svelte";
  import Critical from "carbon-icons-svelte/lib/Critical.svelte";
  import CriticalSeverity from "carbon-icons-svelte/lib/CriticalSeverity.svelte";
  import Caution from "carbon-icons-svelte/lib/Caution.svelte";
  import DiamondFill from "carbon-icons-svelte/lib/DiamondFill.svelte";
  import DefinitionTooltip, {
    type PopoverAlignment,
  } from "../tooltip/DefinitionTooltip.svelte";

  let {
    align = "right",
    autoAlign = false,
    compact = false,
    hideTooltip = false,
    kind,
    label,
    shapeDescription,
    textSize = 12,
    ref = $bindable(),
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    align?: PopoverAlignment;
    autoAlign?: boolean;
    compact?: boolean;
    hideTooltip?: boolean;
    kind: ShapeIndicatorKind;
    label: string;
    shapeDescription?: string;
    textSize?: 12 | 14;
    ref?: HTMLDivElement;
  } = $props();

  // Carbon의 kind와 모양·색상 연결을 그대로 유지한다. 업무 이름은 호출자가 전달한다.
  const appearances = {
    failed: { icon: Critical, color: "fill-status-red" },
    critical: { icon: CriticalSeverity, color: "fill-status-red" },
    high: { icon: Caution, color: "fill-status-red" },
    medium: {
      icon: DiamondFill,
      color:
        "fill-status-orange [&_path:first-of-type]:fill-status-orange-outline",
    },
    low: {
      icon: LowSeverity,
      color:
        "fill-status-yellow [&_path:nth-of-type(2)]:fill-status-yellow-outline",
    },
    cautious: {
      icon: Caution,
      color:
        "fill-status-yellow [&_path:first-of-type]:fill-status-yellow-outline",
    },
    undefined: { icon: DiamondFill, color: "fill-status-purple" },
    informative: { icon: LowSeverity, color: "fill-status-blue" },
    stable: { icon: CircleFill, color: "fill-status-green" },
    incomplete: { icon: undefined, color: "fill-status-blue" },
    draft: { icon: CircleStroke, color: "fill-status-gray" },
  };
  const appearance = $derived(
    appearances[kind === "caution-minor" ? "cautious" : kind],
  );
  const Shape = $derived(appearance?.icon);
</script>

<!-- Copyright IBM Corp. 2025, 2026. Apache-2.0: LICENSE -->
{#snippet shape()}
  {#if kind === "incomplete"}
    <!-- 원본의 전용 SVG를 같은 16 단위 도형으로 이식한다. -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      class="self-center align-baseline"
    >
      <path
        class="fill-(--cds-shape-indicator-background) mix-blend-multiply"
        fill-opacity="0.01"
        d="M0 0h16v16H0z"
      />
      <path
        class="fill-status-blue"
        d="M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2Zm0 2a4.004 4.004 0 0 1 4 4H4a4.004 4.004 0 0 1 4-4Z"
      />
    </svg>
  {:else if Shape}
    <Shape
      size={16}
      viewBox="0 0 16 16"
      class={`self-center align-baseline ${appearance.color}`}
      aria-hidden="true"
    />
  {/if}
{/snippet}

{#if appearance}
  <div
    {...rest}
    bind:this={ref}
    class={[
      "cf-status-indicator flex items-center gap-03 text-text-secondary [&_.cf-status-indicator-button]:flex [&_.cf-status-indicator-button]:border-0 [&_.cf-definition-tooltip]:py-01",
      textSize === LARGE_TEXT_SIZE
        ? "type-shape-indicator-14"
        : "type-shape-indicator-12",
      compact && hideTooltip && "relative",
      className,
    ]}
  >
    {#if compact && !hideTooltip}
      <DefinitionTooltip
        {align}
        {autoAlign}
        openOnHover
        definition={label}
        triggerClassName="cf-status-indicator-button"
      >
        {@render shape()}
        <span class="carbon-visually-hidden">{shapeDescription ?? label}</span>
      </DefinitionTooltip>
    {:else}
      {@render shape()}
      {#if compact}
        <span class="carbon-visually-hidden">{shapeDescription ?? label}</span>
      {:else}
        {label}
      {/if}
    {/if}
  </div>
{/if}
