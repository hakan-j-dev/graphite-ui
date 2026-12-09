<script lang="ts">
  import OrderedList from "graphite-ui/OrderedList.svelte";
  import UnorderedList from "graphite-ui/UnorderedList.svelte";
  import ListItem from "graphite-ui/ListItem.svelte";
  import Button from "graphite-ui/Button.svelte";
  import Link from "graphite-ui/Link.svelte";
  let native = $state(false);
  let expressive = $state(false);
  let nested = $state(false);
  let reversed = $state(false);
  let start = $state(1);
  let count = $state(3);
  let mounted = $state(true);
  let listClicks = $state(0);
  let itemClicks = $state(0);
  let mouseEntries = $state(0);
</script>

<section aria-label="List 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">OrderedList · UnorderedList · ListItem</h2>
  <div class="flex flex-wrap gap-05">
    <Button expressive={true} layout="inline" onclick={() => (native = !native)}
      >네이티브 번호 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (expressive = !expressive)}>표현 글자 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (nested = !nested)}
      >최상위 중첩 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (reversed = !reversed)}>역순 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (start = start === 1 ? 12 : 1)}>시작 번호 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (count = count === 3 ? 12 : 3)}>항목 수 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (mounted = !mounted)}>목록 마운트 전환</Button
    >
  </div>
  <output data-testid="list-events"
    >목록 {listClicks}, 항목 {itemClicks}, 진입 {mouseEntries}</output
  >
  {#if mounted}
    <OrderedList
      {native}
      {expressive}
      {nested}
      {reversed}
      {start}
      data-testid="ordered-list"
      aria-label="작업 순서"
      onclick={() => listClicks++}
    >
      {#each Array(count).keys() as index (index)}
        <ListItem
          data-testid={`ordered-item-${index}`}
          onclick={() => itemClicks++}
          onmouseenter={() => mouseEntries++}
        >
          {#if index === 0}
            <Link href="#list-target">첫 항목 링크</Link>
            <OrderedList nested data-testid="nested-ordered">
              <ListItem>첫 중첩 항목</ListItem>
              <ListItem
                >두 번째 중첩 항목
                <UnorderedList nested data-testid="deep-unordered">
                  <ListItem
                    >다른 종류의 중첩 목록도 원본의 들여쓰기와 글자를
                    유지합니다.</ListItem
                  >
                </UnorderedList>
              </ListItem>
            </OrderedList>
          {:else if index === 1}
            줄이 긴 항목은 번호 아래의 본문 영역에서 여러 줄로 이어지며 작은
            화면에서도 내용을 생략하지 않습니다. 텍스트와 표식의 정렬을 함께
            확인합니다.
          {:else}순서 있는 항목 {index + 1}{/if}
        </ListItem>
      {/each}
    </OrderedList>
    <UnorderedList
      {nested}
      {expressive}
      data-testid="unordered-list"
      aria-label="참고 항목"
    >
      <ListItem>첫 항목</ListItem>
      <ListItem
        >중첩 목록
        <UnorderedList nested data-testid="nested-unordered">
          <ListItem>사각 표식 항목</ListItem>
          <ListItem>두 번째 사각 표식 항목</ListItem>
        </UnorderedList>
      </ListItem>
    </UnorderedList>
    <OrderedList native start={7} data-testid="native-values">
      <ListItem value={15}>네이티브 li 값</ListItem>
      <ListItem>값 이후의 항목</ListItem>
    </OrderedList>
    <UnorderedList expressive data-testid="expressive-outer">
      <ListItem
        >표현 글자가 상속되는 목록
        <OrderedList nested expressive={false} data-testid="expressive-nested">
          <ListItem
            >중첩의 기본값보다 부모 expressive 규칙이 우선합니다.</ListItem
          >
        </OrderedList>
      </ListItem>
    </UnorderedList>
    <OrderedList aria-label="빈 순서 목록" data-testid="empty-list" />
  {/if}
  <p id="list-target">링크 도착 위치</p>
</section>
