import { getContext, setContext } from "svelte";

type InputSize = "md" | "lg";
const key = Symbol("careflow-input-size");

// 폼이 선택한 크기를 조합 입력과 표 셀까지 전달하며, 독립 입력의 기본값은 유지합니다.
export const provideInputSize = (size: InputSize) => setContext(key, size);
export const getInputSize = (): InputSize => getContext<InputSize>(key) ?? "md";

export const inputSizeClasses = {
  md: {
    height: "block-size-md",
    minimum: "min-block-size-md",
    width: "inline-size-md",
  },
  lg: {
    height: "block-size-lg",
    minimum: "min-block-size-lg",
    width: "inline-size-lg",
  },
};
