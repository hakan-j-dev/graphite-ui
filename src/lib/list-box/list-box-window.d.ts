// 목록 창 계산과 측정 수명의 타입이다.
export type MenuWindowSize = "xs" | "sm" | "md" | "lg" | "xl";

export type MenuWindowUpdateOptions<
  Item extends Record<string, unknown> = Record<string, unknown>,
> = {
  items: readonly Item[];

  getKey?: (item: Item, index: number) => unknown;

  shouldVirtualize: boolean;
  virtualize: boolean | object | undefined;

  wrapOptions?: boolean;
  size?: MenuWindowSize;

  fluid?: boolean;
  scrollTop: number;
};

export type MenuWindowState<
  Item extends Record<string, unknown> = Record<string, unknown>,
> = {
  itemsToRender: readonly Item[];
  isVirtualized: boolean;
  startIndex: number;
  offsetY: number;
  totalHeight: number;

  menuMaxHeight: string;

  isWindowed: boolean;
  isMeasured: boolean;
};

export type MenuWindow<
  Item extends Record<string, unknown> = Record<string, unknown>,
> = {
  update(options: MenuWindowUpdateOptions<Item>): MenuWindowState<Item>;

  scrollIntoView(index: number, align: "top" | "nearest"): void;

  sync(): void | Promise<void>;

  noteScroll(scrollTop: number): void;

  cancelRequest(): void;

  reset(): void;

  destroy(): void;
};

export type CreateMenuWindowOptions<
  Item extends Record<string, unknown> = Record<string, unknown>,
> = {
  getContainer: () => HTMLElement | null | undefined;

  onScrollTop: (scrollTop: number) => void;

  onState?: (state: MenuWindowState<Item>) => void;
};

export declare function createMenuWindow<
  Item extends Record<string, unknown> = Record<string, unknown>,
>(options: CreateMenuWindowOptions<Item>): MenuWindow<Item>;

export type ScheduleHighlightScrollOptions = {
  open: boolean;
  shouldVirtualize: boolean;
  highlightedIndex: number;
  prevHighlightedIndex: number;
  listRef: HTMLElement | null | undefined;
  isMeasured: boolean;
  highlightOrigin: "keyboard" | "pointer" | null;
  menuWindow: Pick<MenuWindow, "cancelRequest" | "scrollIntoView">;
};

export declare function scheduleHighlightScroll(
  options: ScheduleHighlightScrollOptions,
): number;
