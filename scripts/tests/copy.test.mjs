import assert from "node:assert/strict";
import test from "node:test";
import { createCopyFeedbackState } from "graphite-ui/copy.js";
import {
  snippetHeight,
  snippetCanExpand,
  snippetScrollState,
} from "graphite-ui/code-snippet.js";

test("진행 중 복사를 한 번만 실행하고 성공·실패 피드백을 원래 방식으로 닫는다", async () => {
  const feedback = createCopyFeedbackState();
  let resolve;
  let calls = 0;
  const pending = feedback.onClick(
    () => {
      calls++;
      return new Promise((done) => {
        resolve = done;
      });
    },
    5,
    false,
  );
  assert.equal(feedback.snapshot.copyPending, true);
  assert.equal(await feedback.onClick(() => calls++, 5), false);
  resolve();
  await pending;
  assert.equal(calls, 1);
  assert.equal(feedback.snapshot.feedbackOpen, true);
  assert.equal(feedback.snapshot.animation, "fade-in");
  await new Promise((resolve) => setTimeout(resolve, 15));
  assert.equal(feedback.snapshot.animation, "fade-out");
  feedback.onAnimationEnd({ animationName: "unrelated" });
  assert.equal(feedback.snapshot.feedbackOpen, true);
  feedback.onAnimationEnd({ animationName: "hide-feedback" });
  assert.equal(feedback.snapshot.feedbackOpen, false);
  const failure = new Error("권한 거절");
  await assert.rejects(
    feedback.onClick(() => Promise.reject(failure), 5, true),
    failure,
  );
  assert.equal(feedback.snapshot.isError, true);
  await new Promise((resolve) => setTimeout(resolve, 15));
  assert.equal(feedback.snapshot.feedbackOpen, false);
  feedback.cleanup();
});

test("닫힘·재시도·파괴 뒤 도착한 결과가 새 복사 상태를 덮거나 피드백을 열지 않는다", async () => {
  for (const operation of ["dismiss", "cleanup"])
    for (const failed of [false, true]) {
      const feedback = createCopyFeedbackState();
      let settle;
      const pending = feedback.onClick(
        () =>
          new Promise((resolve, reject) => {
            settle = () => (failed ? reject(new Error("late")) : resolve());
          }),
        100,
      );
      const result = pending.catch(() => {});
      feedback[operation]();
      settle();
      await result;
      assert.deepEqual(feedback.snapshot, {
        animation: undefined,
        feedbackOpen: false,
        copyPending: false,
        isError: false,
      });
      feedback.cleanup();
    }
  const feedback = createCopyFeedbackState();
  let settle;
  const old = feedback.onClick(
    () =>
      new Promise((resolve) => {
        settle = resolve;
      }),
    100,
  );
  feedback.dismiss();
  await feedback.onClick(() => {}, 100, true);
  settle();
  await old;
  assert.equal(feedback.snapshot.feedbackOpen, true);
  assert.equal(feedback.snapshot.isError, false);
  feedback.cleanup();
});

test("코드 행 수·펼침 경계와 스크롤 페이드는 고정 계약을 유지한다", () => {
  assert.deepEqual(snippetHeight("single", false, 3, 15, 16, 0), {
    minHeight: undefined,
    maxHeight: undefined,
  });
  assert.deepEqual(snippetHeight("multi", false, 3, 15, 16, 0), {
    minHeight: "48px",
    maxHeight: "240px",
  });
  assert.deepEqual(snippetHeight("multi", true, 3, 15, 16, 0), {
    minHeight: "256px",
    maxHeight: "none",
  });
  for (const height of [239, 240, 241])
    assert.equal(snippetCanExpand(height, 15, 0), height > 240);
  assert.equal(snippetCanExpand(1000, 15, 10), false);
  assert.equal(snippetCanExpand(1000, 0, 0), false);
  assert.deepEqual(snippetScrollState(0, 200, 100), {
    top: false,
    bottom: true,
  });
  assert.deepEqual(snippetScrollState(99, 200, 100), {
    top: true,
    bottom: false,
  });
  assert.deepEqual(snippetScrollState(0, 100, 100), {
    top: false,
    bottom: false,
  });
});
