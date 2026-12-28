import { sourcePath } from "../source-path.mjs";
import { readApplicationSources } from "../check-ui-foundations.mjs";
import { checkLayoutSpacingSources } from "../check-layout-spacing.mjs";

export default {
  meta: {
    type: "problem",
    docs: {
      description:
        "폼 문맥에 따른 간격과 컴포넌트 사이 중복 여백을 검사합니다.",
    },
    schema: [],
    messages: { spacing: "{{message}}" },
  },
  create(context) {
    const root = context.cwd;
    return {
      "Program:exit"() {
        const file = sourcePath(root, context.filename);
        const sources = new Map(
          [...readApplicationSources(root)].filter(([path]) =>
            path.endsWith(".css"),
          ),
        );
        sources.set(file, context.sourceCode.text);
        for (const error of checkLayoutSpacingSources(sources)) {
          if (error.file !== file) continue;
          context.report({
            loc: { line: error.line, column: 0 },
            messageId: "spacing",
            data: { message: `[${error.rule}] ${error.message}` },
          });
        }
      },
    };
  },
};
