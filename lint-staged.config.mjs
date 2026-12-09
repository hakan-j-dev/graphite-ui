export default {
  "*": "prettier --check --ignore-unknown",
  "*.{js,mjs,cjs,ts,svelte}": {
    title: "ESLint",
    task: async (files) => {
      try {
        const { ESLint } = await import("eslint");
        const eslint = new ESLint({ cwd: import.meta.dirname });
        const ignored = await Promise.all(
          files.map((file) => eslint.isPathIgnored(file)),
        );
        const targets = files.filter((_, index) => !ignored[index]);
        if (targets.length === 0) return;

        const results = await eslint.lintFiles(targets);
        if (
          results.some(
            ({ errorCount, warningCount }) => errorCount || warningCount,
          )
        ) {
          const formatter = await eslint.loadFormatter("stylish");
          throw new Error(formatter.format(results));
        }
      } catch (error) {
        // lint-staged의 실패 제목과 함께 원래 진단도 출력합니다.
        console.error(error);
        throw error;
      }
    },
  },
};
