// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Component, Snippet } from "svelte";
import type {
  HTMLAttributes,
  HTMLButtonAttributes,
  SVGAttributes,
} from "svelte/elements";
import type { CarbonIconProps } from "carbon-icons-svelte";
import CheckmarkFilled from "carbon-icons-svelte/lib/CheckmarkFilled.svelte";
import ErrorFilled from "carbon-icons-svelte/lib/ErrorFilled.svelte";
import InformationFilled from "carbon-icons-svelte/lib/InformationFilled.svelte";
import InformationSquareFilled from "carbon-icons-svelte/lib/InformationSquareFilled.svelte";
import WarningFilled from "carbon-icons-svelte/lib/WarningFilled.svelte";
import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";

export type NotificationKind =
  "info" | "info-square" | "success" | "warning" | "warning-alt" | "error";
export type NotificationType = "toast" | "inline";
export type NotificationCloseEvent = CustomEvent<{ timeout: boolean }>;
export type InlineNotificationProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "role" | "onclose"
> & {
  kind?: NotificationKind;
  lowContrast?: boolean;
  timeout?: number;
  pauseOnHover?: boolean;
  // 서비스가 유지하는 포커스 일시 정지는 래퍼에서 명시하며 기본값은 고정 원본을 따른다.
  pauseOnFocus?: boolean;
  role?: "alert" | "log" | "status";
  title?: string;
  subtitle?: string;
  hideCloseButton?: boolean;
  closeButtonDescription?: string;
  open?: boolean;
  onclose?: (event: NotificationCloseEvent) => void;
  actions?: Snippet;
  subtitleChildren?: Snippet;
  titleChildren?: Snippet;
  children?: Snippet;
};
export type ToastNotificationProps = Omit<
  InlineNotificationProps,
  "actions"
> & {
  caption?: string;
  captionChildren?: Snippet;
  fullWidth?: boolean;
};
export type NotificationButtonProps = Omit<
  HTMLButtonAttributes,
  "title" | "children"
> & {
  notificationType?: NotificationType;
  icon?: Component<
    SVGAttributes<SVGSVGElement> & { size?: number; title?: string }
  > | null;
  title?: string;
  iconDescription?: string;
};
export type NotificationData = Pick<
  ToastNotificationProps,
  | "kind"
  | "title"
  | "subtitle"
  | "caption"
  | "timeout"
  | "lowContrast"
  | "closeButtonDescription"
  | "hideCloseButton"
  | "pauseOnHover"
  | "pauseOnFocus"
  | "role"
  | "fullWidth"
> & { id?: string };
export type NotificationQueuePosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";
export type NotificationQueueProps = {
  position?: NotificationQueuePosition;
  offsetTop?: string;
  offsetBottom?: string;
  offsetLeft?: string;
  offsetRight?: string;
  zIndex?: number;
  maxNotifications?: number;
};
export const notificationIcons: Record<
  NotificationKind,
  Component<CarbonIconProps>
> = {
  info: InformationFilled,
  "info-square": InformationSquareFilled,
  success: CheckmarkFilled,
  warning: WarningFilled,
  "warning-alt": WarningAltFilled,
  error: ErrorFilled,
};
const infoColors = {
  low: "bg-notification-background-info border-s-support-info **:data-notification-icon:text-support-info before:border-support-info",
  high: "bg-background-inverse border-s-support-info-inverse **:data-notification-icon:text-support-info-inverse",
};
const warningColors = {
  low: "bg-notification-background-warning border-s-support-warning **:data-notification-icon:text-support-warning before:border-support-warning",
  high: "bg-background-inverse border-s-support-warning-inverse **:data-notification-icon:text-support-warning-inverse",
};
// 배경과 띠, 아이콘은 원본에서 같은 상태 역할을 사용한다.
export const notificationColors: Record<
  NotificationKind,
  { low: string; high: string }
> = {
  info: infoColors,
  "info-square": infoColors,
  warning: warningColors,
  "warning-alt": warningColors,
  success: {
    low: "bg-notification-background-success border-s-support-success **:data-notification-icon:text-support-success before:border-support-success",
    high: "bg-background-inverse border-s-support-success-inverse **:data-notification-icon:text-support-success-inverse",
  },
  error: {
    low: "bg-notification-background-error border-s-support-error **:data-notification-icon:text-support-error before:border-support-error",
    high: "bg-background-inverse border-s-support-error-inverse **:data-notification-icon:text-support-error-inverse",
  },
};
export const notificationNames: Record<NotificationKind, string> = {
  info: "안내",
  "info-square": "안내",
  success: "성공",
  warning: "경고",
  "warning-alt": "경고",
  error: "오류",
};
