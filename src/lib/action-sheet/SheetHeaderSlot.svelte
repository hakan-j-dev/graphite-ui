<script lang="ts">
  import { getContext, setContext, type Snippet } from "svelte";
  import {
    actionSheetContextKey,
    type ActionSheetContext,
    type ActionSheetHeading,
  } from "./action-sheet.js";

  let {
    children,
    heading = $bindable(),
    ids,
  }: {
    children: Snippet;
    heading?: ActionSheetHeading;
    ids: ActionSheetHeading;
  } = $props();
  const sheet = getContext<ActionSheetContext>(actionSheetContextKey);

  // 헤더가 등록한 ID가 서버 렌더링의 부모 속성에도 반영되도록 바인딩한다.
  setContext<ActionSheetContext>(actionSheetContextKey, {
    selectItem: sheet.selectItem,
    get headingIds() {
      return ids;
    },
    registerHeading(next) {
      if (
        heading?.title !== next.title ||
        heading?.description !== next.description
      )
        heading = next;
    },
  });
</script>

{@render children()}
