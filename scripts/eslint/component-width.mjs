import { sourcePath } from "../source-path.mjs";
import { readApplicationSources } from "../check-ui-foundations.mjs";
import { checkComponentWidthSources } from "../check-component-width.mjs";

export default {
  meta: {
    type: "problem",
    docs: {
      description:
        "공통 버튼과 콘텐츠 스위처의 배치 문맥과 너비 덮어쓰기를 검사합니다.",
    },
    schema: [],
    messages: { width: "{{message}}" },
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
        for (const error of checkComponentWidthSources(sources)) {
          if (error.file !== file) continue;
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
