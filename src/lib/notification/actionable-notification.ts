// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { NotificationKind } from "./notification.js";
export type ActionableCloseEvent = MouseEvent | KeyboardEvent;
export type ActionableNotificationProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "title" | "role" | "onclose"
> & {
  actionButtonLabel?: string;
  caption?: string;
  closeOnEscape?: boolean;
  hasFocus?: boolean;
  hideCloseButton?: boolean;
  inline?: boolean;
  kind?: NotificationKind;
  lowContrast?: boolean;
  onactionbuttonclick?: (event: MouseEvent) => void;
  onclose?: (event: ActionableCloseEvent) => boolean | void;
  onclosebuttonclick?: (event: ActionableCloseEvent) => void;
  role?: string;
  statusIconDescription?: string;
  title?: string;
  subtitle?: string;
  subtitleChildren?: Snippet;
  children?: Snippet;
  open?: boolean;
  ariaLabel?: string;
};
export type CalloutProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "title"
> & {
  actionButtonLabel?: string;
  kind?: NotificationKind;
  lowContrast?: boolean;
  onactionbuttonclick?: (event: MouseEvent) => void;
  statusIconDescription?: string;
  title?: string;
  titleId?: string;
  subtitle?: string;
  subtitleChildren?: Snippet;
  children?: Snippet;
};
export const actionableBase =
  "cf-actionable-notification type-sans relative flex flex-wrap md:flex-nowrap inline-full min-inline-[18rem] max-inline-[18rem] md:max-inline-152 lg:max-inline-184 max:[&:not(.cf-actionable-toast)]:max-inline-208 min-block-09 border-s-[3px] forced-colors:outline forced-colors:outline-current [&_a]:no-underline [&_a:hover]:underline";
export const actionableTertiaryClass =
  "cf-actionable-tertiary mb-05 ms-[calc(var(--cds-spacing-07)+var(--cds-spacing-05)+var(--cds-spacing-02)-2px)] px-05 in-[.cf-notification-hide-close]:me-03";
export const actionableTertiaryInverseClass =
  "[&.cf-button.cf-actionable-tertiary]:border-notification-action-tertiary-inverse [&.cf-button.cf-actionable-tertiary]:text-notification-action-tertiary-inverse [&.cf-button.cf-actionable-tertiary]:active:border-transparent [&.cf-button.cf-actionable-tertiary]:active:bg-notification-action-tertiary-inverse-active [&.cf-button.cf-actionable-tertiary]:active:text-notification-action-tertiary-inverse-text [@media(any-hover:hover)]:[&.cf-button.cf-actionable-tertiary]:hover:bg-notification-action-tertiary-inverse-hover [@media(any-hover:hover)]:[&.cf-button.cf-actionable-tertiary]:hover:text-notification-action-tertiary-inverse-text [&.cf-button.cf-actionable-tertiary]:focus:border-focus-inverse [&.cf-button.cf-actionable-tertiary]:focus:bg-notification-action-tertiary-inverse [&.cf-button.cf-actionable-tertiary]:focus:text-notification-action-tertiary-inverse-text [&.cf-button.cf-actionable-tertiary]:focus:shadow-[inset_0_0_0_1px_var(--cds-focus-inverse),inset_0_0_0_2px_var(--cds-background-inverse)] [&.cf-button.cf-actionable-tertiary:disabled]:bg-transparent [&.cf-button.cf-actionable-tertiary:disabled]:text-notification-action-tertiary-inverse-text-on-color-disabled [&.cf-button.cf-actionable-tertiary:disabled]:outline-none";
