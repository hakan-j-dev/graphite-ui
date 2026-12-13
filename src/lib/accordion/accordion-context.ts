export const accordionContext = Symbol("careflow:Accordion");

export type AccordionAlign = "start" | "end";
export type AccordionSize = "sm" | "md" | "lg" | "xl";
export type AccordionType = "single" | "multiple";

export type AccordionEntry = {
  readonly open: boolean;
  close(): void;
};

export type AccordionContext = {
  readonly align: AccordionAlign;
  readonly size: AccordionSize | undefined;
  readonly flush: boolean;
  readonly disabled: boolean;
  register(id: symbol, entry: AccordionEntry): () => void;
  notifyOpen(id: symbol): void;
};

export const accordionBase =
  "cf-accordion @container/accordion m-0 inline-full list-none p-0 text-text-primary";
export const accordionHeights = {
  sm: "min-block-07",
  md: "min-block-08",
  lg: "min-block-09",
  xl: "min-block-09",
};
export const accordionItemBase =
  "cf-accordion-item relative list-item overflow-visible border-t border-border-subtle transition-[border-color] duration-(--cf-accordion-duration) ease-(--cf-accordion-easing) last:border-b motion-reduce:transition-none";
export const accordionFlushItem =
  "border-transparent last:border-transparent before:absolute before:-top-px before:ms-05 before:block before:block-px before:inline-[calc(100%-var(--cds-spacing-05)*2)] before:bg-border-subtle before:content-[''] after:absolute after:-bottom-px after:ms-05 after:hidden after:block-px after:inline-[calc(100%-var(--cds-spacing-05)*2)] after:bg-border-subtle after:content-[''] last:after:block";
export const accordionHeadingBase =
  "cf-accordion-heading type-body-01 relative m-0 flex inline-full items-center justify-start border-0 bg-transparent p-0 pe-05 text-text-primary transition-colors duration-(--cf-accordion-duration) ease-(--cf-accordion-easing) motion-reduce:transition-none";
export const accordionArrowBase =
  "cf-accordion-arrow size-05 shrink-0 basis-05 text-icon-primary outline-none transition-transform duration-(--cf-accordion-duration) ease-(--cf-accordion-easing) motion-reduce:transition-none";
export const accordionContentBase =
  "cf-accordion-content px-05 accordion-content-medium:pe-10 accordion-content-wide:pe-[25cqi] [&>p]:type-body-01";
