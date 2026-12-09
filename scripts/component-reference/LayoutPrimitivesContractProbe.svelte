<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import Box from "graphite-ui/Box.svelte";
  import Text from "graphite-ui/Text.svelte";
  import Heading from "graphite-ui/Heading.svelte";
  import Section from "graphite-ui/Section.svelte";
  import Stack from "graphite-ui/Stack.svelte";
  import PageHeader from "graphite-ui/PageHeader.svelte";
  import OriginalBox from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Box/Box.svelte";
  import OriginalText from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Text/Text.svelte";
  import OriginalHeading from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Heading/Heading.svelte";
  import OriginalSection from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Heading/Section.svelte";
  import OriginalStack from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Stack/Stack.svelte";
  import OriginalPageHeader from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/PageHeader/PageHeader.svelte";
  let {
    original = false,
    mode = "header",
    full = true,
    controlProps = {},
    ref = $bindable<HTMLElement | null>(null),
  }: {
    original?: boolean;
    mode?: "header" | "section" | "text" | "stack" | "box";
    full?: boolean;
    controlProps?: Record<string, unknown>;
    ref?: HTMLElement | null;
  } = $props();
  const nativeBoxProps: import("graphite-ui/box.js").BoxProps = {
    tag: "a",
    href: "/native",
    download: true,
  };
  const nativeTextProps: import("graphite-ui/text.js").TextProps = {
    tag: "a",
    href: "/native",
    rel: "next",
  };
  const nativeStackProps: import("graphite-ui/Stack.svelte").StackProps = {
    tag: "button",
    disabled: true,
    type: "submit",
  };
  const nativeContracts = {
    box: nativeBoxProps,
    text: nativeTextProps,
    stack: nativeStackProps,
  };
  const HeaderComponent = $derived(original ? OriginalPageHeader : PageHeader);
  const SectionComponent = $derived(original ? OriginalSection : Section);
  const HeadingComponent = $derived(original ? OriginalHeading : Heading);
  const TextComponent = $derived(original ? OriginalText : Text);
  const actualControlProps = $derived.by((): Record<string, unknown> => {
    const { nativePreset, ...props } = controlProps;
    return nativePreset
      ? { ...nativeContracts[mode as keyof typeof nativeContracts], ...props }
      : props;
  });
  const BoxComponent = $derived(original ? OriginalBox : Box);
  const StackComponent = $derived(original ? OriginalStack : Stack);
</script>

{#if mode === "header"}
  <SectionComponent level={3}>
    <HeaderComponent
      title="페이지 제목"
      eyebrow="상위 업무"
      subtitle="설명 문구"
      {...actualControlProps}
      bind:ref
    >
      {#snippet Page()}<span data-slot="unused-Page"
          >출력하지 않는 선언 슬롯</span
        >{/snippet}
      {#snippet breadcrumb()}<span data-slot="breadcrumb">업무 경로</span
        >{/snippet}
      {#snippet breadcrumbEnd()}<span data-slot="breadcrumb-end">경로 행동</span
        >{/snippet}
      {#snippet titleStart()}<span data-slot="title-start">앞 아이콘</span
        >{/snippet}
      {#snippet titleEnd()}<span data-slot="title-end">상태</span>{/snippet}
      {#snippet titleChildren()}<span data-slot="title-children"
          >호출자 제목</span
        >{/snippet}
      {#snippet description()}<span data-slot="description">긴 상세 설명</span
        >{/snippet}
      {#snippet actions()}<button type="button" data-slot="actions"
          >상세 행동</button
        >{/snippet}
      {#snippet meta()}<span data-slot="meta">추가 정보</span>{/snippet}
      {#snippet tabs()}<span data-slot="tabs">탭 위치</span>{/snippet}
      {#snippet tabsEnd()}<span data-slot="tabs-end">탭 옆 선택</span>{/snippet}
      {#if full}<div data-slot="body">본문 내용</div>{/if}
    </HeaderComponent>
  </SectionComponent>
{:else if mode === "section"}
  <SectionComponent {...actualControlProps}>
    <HeadingComponent data-level="initial">현재 제목</HeadingComponent>
    <SectionComponent level={1} tag="article">
      <HeadingComponent data-level="nested">다음 제목</HeadingComponent>
      <SectionComponent level={5}>
        <HeadingComponent type="productive-heading-03" data-level="explicit"
          >직접 수준</HeadingComponent
        >
        <SectionComponent
          ><HeadingComponent data-level="six">최대 수준</HeadingComponent>
          <SectionComponent
            ><HeadingComponent data-level="capped">상한 유지</HeadingComponent
            ></SectionComponent
          >
        </SectionComponent>
      </SectionComponent>
    </SectionComponent>
  </SectionComponent>
{:else if mode === "text"}
  <TextComponent {...actualControlProps}
    ><span data-slot="text">표시 문구</span></TextComponent
  >
{:else if mode === "box"}
  {#if controlProps.tag === "select"}
    <BoxComponent {...actualControlProps} bind:ref>
      <option value="first">첫 선택</option><option value="second"
        >둘째 선택</option
      >
    </BoxComponent>
  {:else}
    <BoxComponent {...actualControlProps} bind:ref
      ><span data-slot="box">박스 내용</span></BoxComponent
    >
  {/if}
{:else if mode === "stack"}
  {#if controlProps.as}
    <StackComponent {...actualControlProps} bind:ref as>
      {#snippet children({ props }: { props: HTMLAttributes<HTMLElement> })}<a
          {...props}
          data-slot="stack">직접 링크</a
        >{/snippet}
    </StackComponent>
  {:else}
    <StackComponent {...actualControlProps} bind:ref
      ><span data-slot="stack">스택 내용</span></StackComponent
    >
  {/if}
{/if}
