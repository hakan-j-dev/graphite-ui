import { sourcePath } from "../source-path.mjs";
import { checkFormWidthSources } from "../check-form-width.mjs";

export default {
  meta: {
    type: "problem",
    docs: {
      description: "한 열 폼의 입력 너비와 그리드 열의 고정 길이를 검사합니다.",
    },
    schema: [],
    messages: { width: "{{message}}" },
  },
  create(context) {
    const root = context.cwd;
    return {
      "Program:exit"() {
        const file = sourcePath(root, context.filename);
        const sources = new Map([[file, context.sourceCode.text]]);
        for (const error of checkFormWidthSources(sources)) {
          context.report({
            loc: { line: error.line, column: 0 },
            messageId: "width",
            data: { message: `[${error.rule}] ${error.message}` },
          });
        }
      },
    };
  },
};
