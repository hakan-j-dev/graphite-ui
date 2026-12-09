// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 날짜·옵션의 동등성을 고정 원본과 같은 순환 참조 규칙으로 비교한다.
export function deepEqual(a, b, stack = new WeakMap()) {
  if (a === b) return true;
  if (a == null || b == null) return a === b;
  if (Number.isNaN(a) && Number.isNaN(b)) return true;
  if (Number.isNaN(a) || Number.isNaN(b)) return false;
  if (typeof a !== typeof b) return false;
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime();
  }
  if (a instanceof RegExp && b instanceof RegExp) {
    return a.source === b.source && a.flags === b.flags;
  }
  if (typeof a === "function" && typeof b === "function") {
    return a === b;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i], stack)) return false;
    }
    return true;
  }
  if (typeof a === "object" && typeof b === "object") {
    if (!isPlainObject(a) || !isPlainObject(b)) return false;
    const aVisited = stack.get(a);
    if (aVisited?.has(b)) {
      return true;
    }
    if (aVisited) {
      aVisited.add(b);
    } else {
      stack.set(a, new Set([b]));
    }
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) {
      stack.get(a)?.delete(b);
      return false;
    }
    for (const key of keysA) {
      if (!(key in b) || !deepEqual(a[key], b[key], stack)) {
        stack.get(a)?.delete(b);
        return false;
      }
    }
    const symKeysA = Object.getOwnPropertySymbols(a);
    const symKeysB = Object.getOwnPropertySymbols(b);
    if (symKeysA.length !== symKeysB.length) {
      stack.get(a)?.delete(b);
      return false;
    }
    for (const key of symKeysA) {
      if (!symKeysB.includes(key) || !deepEqual(a[key], b[key], stack)) {
        stack.get(a)?.delete(b);
        return false;
      }
    }
    stack.get(a)?.delete(b);
    return true;
  }
  return a === b;
}
function isPlainObject(value) {
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
