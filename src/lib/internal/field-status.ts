// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Carbon Svelte의 상태 우선순위와 설명 ID 연결을 공통으로 사용한다.
export function resolveValidationVisibility({
  invalid,
  warn,
  disabled = false,
  readonly = false,
}: {
  invalid: boolean;
  warn: boolean;
  disabled?: boolean;
  readonly?: boolean;
}) {
  return {
    showInvalid: invalid && !disabled && !readonly,
    showWarn: warn && !invalid && !disabled && !readonly,
  };
}

type FieldIds = {
  helperId: string | undefined;
  errorId: string | undefined;
  warnId: string | undefined;
  readonlyId: string | undefined;
};

export function buildFieldIds(id?: string, fallback?: FieldIds): FieldIds {
  if (!id)
    return {
      helperId: fallback?.helperId,
      errorId: fallback?.errorId,
      warnId: fallback?.warnId,
      readonlyId: fallback?.readonlyId,
    };
  return {
    helperId: `helper-${id}`,
    errorId: `error-${id}`,
    warnId: `warn-${id}`,
    readonlyId: `readonly-${id}`,
  };
}

export function joinDescribedBy(...ids: (string | null | undefined | false)[]) {
  return ids.filter(Boolean).join(" ") || undefined;
}

export function resolveStatusDescribedBy({
  showInvalid,
  showWarn,
  helperText,
  invalidText,
  warnText,
  isFluid = false,
  errorId,
  warnId,
  helperId,
  includeErrorId = true,
  requireInvalidText = false,
  requireWarnText = false,
  hideWarnWhenFluid = false,
}: {
  showInvalid: boolean;
  showWarn: boolean;
  helperText?: unknown;
  invalidText?: unknown;
  warnText?: unknown;
  isFluid?: boolean;
  errorId: string | undefined;
  warnId: string | undefined;
  helperId?: string;
  includeErrorId?: boolean;
  requireInvalidText?: boolean;
  requireWarnText?: boolean;
  hideWarnWhenFluid?: boolean;
}) {
  if (showInvalid && includeErrorId && (!requireInvalidText || invalidText))
    return errorId;
  if (
    showWarn &&
    !(hideWarnWhenFluid && isFluid) &&
    (!requireWarnText || warnText)
  )
    return warnId;
  if (!showInvalid && !showWarn && !isFluid && helperText) return helperId;
  return undefined;
}
