import {
  existsSync,
  globSync,
  readFileSync,
  readdirSync,
  realpathSync,
  statSync,
} from "node:fs";
import { createRequire } from "node:module";
import {
  dirname,
  extname,
  isAbsolute,
  relative,
  resolve,
  sep,
} from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import postcss from "postcss";
import ts from "typescript";

const sourceExtension = /\.(?:svelte|[cm]?[jt]sx?|css|s[ac]ss|html)$/;
const configName = /(?:\.config\.[cm]?[jt]s|^tsconfig(?:\.[\w-]+)?\.json)$/;
const inside = (directory, path) =>
  path === directory || path.startsWith(directory + sep);
// @carbon/motion과 아이콘은 실행에서, 고정 Svelte 패키지는 비교·검증에서 유지한다.
const originalCarbon = (specifier) =>
  /(?:^|\/)@carbon\/(?!motion(?:\/|$))[^/]+/.test(specifier);

/** 아직 생성되지 않은 파일도 가장 가까운 부모의 실제 경로로 확인한다. */
function realTarget(path) {
  let parent = path;
  while (!existsSync(parent) && dirname(parent) !== parent)
    parent = dirname(parent);
  return resolve(realpathSync(parent), relative(parent, path));
}

/** 앱은 생성한 CSS를 사용하고, 참고 패키지와 원본값 JSON에는 직접 연결하지 않는다. */
export function checkCarbonBoundary(
  app = fileURLToPath(new URL("../", import.meta.url)),
) {
  app = realpathSync(app);
  const references = resolve(app, "references");
  const snapshot = resolve(
    app,
    "references/carbon-reference/carbon-tokens.json",
  );
  const referenceTarget = realTarget(references);
  const snapshotTarget = realTarget(snapshot);
  const errors = new Set();
  const inspected = new Set();
  const aliases = [];
  const report = (file, message) =>
    errors.add(`${relative(app, file)}: ${message}`);
  const packageFile = resolve(app, "package.json");
  const packageJson = JSON.parse(readFileSync(packageFile, "utf8"));

  function blockedPath(path) {
    const paths = [path, realTarget(path)];
    return paths.some(
      (target) =>
        inside(references, target) ||
        inside(referenceTarget, target) ||
        target === snapshot ||
        target === snapshotTarget ||
        originalCarbon(target.split(sep).join("/")),
    );
  }

  function localPath(value, file) {
    if (value.startsWith("file://")) return fileURLToPath(value);
    value = value.replace(/^(?:file:|link:)/, "").replace(/^\/@fs\//, "/");
    if (/^[a-z][\w+.-]*:/i.test(value)) return null;
    return resolve(dirname(file), value);
  }

  function inspectTarget(specifier, file, { pathOnly = false } = {}) {
    // Vite의 ?raw, ?url과 glob 접미사는 파일 경계에 영향을 주지 않는다.
    const value = specifier.replace(/\\/g, "/").replace(/\?.*$|(?<=.)#.*$/, "");
    if (originalCarbon(value) || originalCarbon(value.replace(/^npm:/, ""))) {
      report(file, `Carbon 원본 직접 연결 금지: ${specifier}`);
      return;
    }
    const candidates = [];
    if (
      pathOnly ||
      value.startsWith(".") ||
      isAbsolute(value) ||
      /^(?:file:|link:)/.test(value)
    ) {
      const target = localPath(value, file);
      if (target) candidates.push(target);
      if (value.startsWith("/")) candidates.push(resolve(app, `.${value}`));
    }
    for (const [name, replacement, base] of aliases) {
      const wildcard = name.indexOf("*");
      if (wildcard >= 0) {
        const [start, end] = [
          name.slice(0, wildcard),
          name.slice(wildcard + 1),
        ];
        if (value.startsWith(start) && value.endsWith(end)) {
          const rest = value.slice(start.length, end ? -end.length : undefined);
          candidates.push(resolve(base, replacement.replace("*", rest)));
        }
      } else if (value === name || value.startsWith(`${name}/`)) {
        candidates.push(resolve(base, replacement + value.slice(name.length)));
      }
    }
    if (
      !pathOnly &&
      !value.startsWith(".") &&
      !isAbsolute(value) &&
      !value.includes(":")
    ) {
      candidates.push(resolve(app, "node_modules", value));
    }
    if (!pathOnly) {
      try {
        const target = createRequire(file).resolve(specifier);
        if (isAbsolute(target)) candidates.push(target);
      } catch {
        // Vite 별칭과 .js -> .ts 변환은 아래 후보 경로로 검사한다.
      }
    }
    for (const candidate of candidates) {
      const plain = candidate.split(/[*{[]/, 1)[0].replace(/\/$/, "");
      if (blockedPath(plain || candidate)) {
        report(file, `참고 원본 또는 원본값 JSON 연결 금지: ${specifier}`);
        continue;
      }
      if (!pathOnly) inspectLocal(candidate);
    }
  }

  function inspectLocal(path) {
    const candidates = [
      path,
      `${path}.ts`,
      `${path}.js`,
      `${path}.svelte`,
      `${path}.css`,
      `${path}.json`,
      resolve(path, "index.ts"),
      resolve(path, "index.js"),
    ];
    if (/\.[cm]?js$/.test(path)) candidates.push(path.replace(/js$/, "ts"));
    for (const candidate of candidates) {
      if (!existsSync(candidate) || !statSync(candidate).isFile()) continue;
      if (blockedPath(candidate)) {
        report(candidate, "참고 원본 또는 원본값 JSON에 연결된 파일 금지");
        return;
      }
      const target = realpathSync(candidate);
      if (
        !target.includes(`${sep}node_modules${sep}`) &&
        sourceExtension.test(target)
      )
        inspectFile(target);
      return;
    }
  }

  function inspectScript(source, file, configuration = false) {
    const tree = ts.createSourceFile(
      file,
      source,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    const constants = new Map();
    const collect = (node) => {
      if (
        ts.isVariableDeclaration(node) &&
        ts.isIdentifier(node.name) &&
        node.initializer
      )
        constants.set(node.name.text, node.initializer);
      ts.forEachChild(node, collect);
    };
    collect(tree);

    function valueOf(node, seen = new Set()) {
      if (!node) return null;
      if (
        ts.isStringLiteralLike(node) ||
        ts.isTemplateHead(node) ||
        ts.isTemplateMiddle(node) ||
        ts.isTemplateTail(node)
      )
        return node.text;
      if (ts.isIdentifier(node)) {
        if (node.text === "__dirname") return dirname(file);
        if (seen.has(node.text)) return null;
        return valueOf(constants.get(node.text), new Set([...seen, node.text]));
      }
      if (
        ts.isParenthesizedExpression(node) ||
        ts.isAsExpression(node) ||
        ts.isSatisfiesExpression(node)
      )
        return valueOf(node.expression, seen);
      if (
        ts.isBinaryExpression(node) &&
        node.operatorToken.kind === ts.SyntaxKind.PlusToken
      ) {
        const left = valueOf(node.left, seen);
        const right = valueOf(node.right, seen);
        return left !== null && right !== null ? left + right : null;
      }
      if (ts.isTemplateExpression(node)) {
        let value = node.head.text;
        for (const span of node.templateSpans) {
          const part = valueOf(span.expression, seen);
          if (part === null) return null;
          value += part + span.literal.text;
        }
        return value;
      }
      if (ts.isNewExpression(node) && node.expression.getText(tree) === "URL") {
        const value = valueOf(node.arguments?.[0], seen);
        if (
          value !== null &&
          node.arguments?.[1]?.getText(tree) === "import.meta.url"
        )
          return new URL(value, pathToFileURL(file)).href;
      }
      if (ts.isCallExpression(node)) {
        const name = node.expression.getText(tree);
        if (/^(?:\w+\.)?fileURLToPath$/.test(name)) {
          const value = valueOf(node.arguments[0], seen);
          if (value?.startsWith("file:")) return fileURLToPath(value);
        }
        if (/^(?:\w+\.)?(?:resolve|join)$/.test(name)) {
          const parts = node.arguments.map((argument) =>
            valueOf(argument, seen),
          );
          if (parts.every((part) => part !== null))
            return resolve(dirname(file), ...parts);
        }
      }
      return null;
    }

    function checkExpression(node, pathOnly = false, seen = new Set()) {
      if (!node) return;
      const value = valueOf(node);
      if (value !== null) {
        inspectTarget(value, file, { pathOnly });
        return;
      }
      // 계산식 전체를 알 수 없어도 명시된 참고 경로와 패키지 접두사는 검사한다.
      if (
        ts.isIdentifier(node) &&
        constants.has(node.text) &&
        !seen.has(node.text)
      ) {
        checkExpression(
          constants.get(node.text),
          pathOnly,
          new Set([...seen, node.text]),
        );
      } else {
        ts.forEachChild(node, (child) =>
          checkExpression(child, pathOnly, seen),
        );
      }
    }

    function inspectAlias(node) {
      if (ts.isIdentifier(node) && constants.has(node.text))
        node = constants.get(node.text);
      if (ts.isObjectLiteralExpression(node)) {
        for (const property of node.properties) {
          if (!ts.isPropertyAssignment(property)) continue;
          const name = property.name.getText(tree).replace(/^['"]|['"]$/g, "");
          const replacement = valueOf(property.initializer);
          if (replacement !== null)
            aliases.push([name, replacement, dirname(file)]);
          checkExpression(property.initializer, true);
        }
      } else if (ts.isArrayLiteralExpression(node)) {
        for (const entry of node.elements) {
          if (!ts.isObjectLiteralExpression(entry)) continue;
          for (const property of entry.properties)
            if (
              ts.isPropertyAssignment(property) &&
              property.name.getText(tree) === "replacement"
            )
              checkExpression(property.initializer, true);
        }
      }
    }

    const visit = (node) => {
      if (
        (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
        node.moduleSpecifier
      )
        checkExpression(node.moduleSpecifier);
      if (
        ts.isImportEqualsDeclaration(node) &&
        ts.isExternalModuleReference(node.moduleReference)
      )
        checkExpression(node.moduleReference.expression);
      if (ts.isImportTypeNode(node)) checkExpression(node.argument);
      if (ts.isCallExpression(node)) {
        const name = node.expression.getText(tree);
        if (
          node.expression.kind === ts.SyntaxKind.ImportKeyword ||
          /^(?:require|require\.resolve|import\.meta\.glob(?:Eager)?)$/.test(
            name,
          )
        )
          checkExpression(node.arguments[0]);
      }
      if (ts.isNewExpression(node) && node.expression.getText(tree) === "URL")
        checkExpression(node);
      if (
        configuration &&
        ts.isPropertyAssignment(node) &&
        node.name.getText(tree).replace(/^['"]|['"]$/g, "") === "alias"
      )
        inspectAlias(node.initializer);
      ts.forEachChild(node, visit);
    };
    visit(tree);
  }

  function inspectCss(source, file) {
    const excludedSources = new Set();
    postcss
      .parse(source, { from: file })
      .walkAtRules(/^(?:import|use|forward|reference|source)$/, (rule) => {
        const excluded = rule.name === "source" && /^not\s+/.test(rule.params);
        const params = excluded
          ? rule.params.replace(/^not\s+/, "")
          : rule.params;
        if (rule.name === "source" && /^inline\(/.test(params)) return;
        const match = params.match(
          /^(?:url\(\s*)?(?:["']([^"']+)["']|([^\s)]+))/,
        );
        if (!match) return;
        const specifier = match[1] ?? match[2];
        if (excluded)
          excludedSources.add(
            resolve(dirname(file), specifier.replace(/\/\*\*$/, "")),
          );
        else {
          inspectTarget(specifier, file, { pathOnly: rule.name === "source" });
          if (rule.name === "source") {
            const directory = resolve(
              dirname(file),
              specifier.split(/[*{[]/, 1)[0],
            );
            if (
              !blockedPath(directory) &&
              (inside(directory, references) || inside(directory, snapshot))
            )
              report(
                file,
                `참고 원본 또는 원본값 JSON을 포함하는 Tailwind 탐색 금지: ${specifier}`,
              );
          }
        }
      });
    // 문서와 원본값 JSON은 자동 탐색에서 빼고, 생성 CSS는 명시적으로 import한다.
    if (file === resolve(app, "src/routes/layout.css"))
      for (const directory of [references, resolve(app, "docs")])
        if (!excludedSources.has(directory))
          report(
            file,
            `Tailwind 자동 탐색 제외 누락: ${relative(app, directory)}`,
          );
  }

  function inspectFile(file, configuration = false) {
    if (inspected.has(file)) return;
    inspected.add(file);
    if (blockedPath(file)) {
      report(file, "참고 원본 또는 원본값 JSON에 연결된 파일 금지");
      return;
    }
    const source = readFileSync(file, "utf8");
    if (/\.(?:svelte|html)$/.test(file)) {
      const markup = source.replace(/<!--[\s\S]*?-->/g, "");
      for (const match of markup.matchAll(
        /<(script|style)\b[^>]*>([\s\S]*?)<\/\1>/g,
      )) {
        if (match[1] === "script") inspectScript(match[2], file);
        else inspectCss(match[2], file);
      }
    } else if (/\.(?:css|s[ac]ss)$/.test(file)) inspectCss(source, file);
    else if (extname(file) === ".json") {
      const { config, error } = ts.parseConfigFileTextToJson(file, source);
      if (error) {
        report(file, "앱 설정 JSON을 해석할 수 없습니다.");
        return;
      }
      const base = resolve(
        dirname(file),
        config.compilerOptions?.baseUrl ?? ".",
      );
      if (config.compilerOptions?.baseUrl)
        inspectTarget(base, file, { pathOnly: true });
      for (const [name, targets] of Object.entries(
        config.compilerOptions?.paths ?? {},
      ))
        for (const target of targets) {
          aliases.push([name, target, base]);
          inspectTarget(resolve(base, target), file, { pathOnly: true });
        }
      if (typeof config.extends === "string")
        inspectTarget(config.extends, file);
    } else inspectScript(source, file, configuration);
  }

  function walk(directory) {
    if (!existsSync(directory)) return;
    const target = realpathSync(directory);
    if (blockedPath(directory)) {
      report(directory, "참고 원본 또는 원본값 JSON에 연결된 디렉터리 금지");
      return;
    }
    if (inspected.has(target)) return;
    inspected.add(target);
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = resolve(directory, entry.name);
      if (blockedPath(path))
        report(path, "참고 원본 또는 원본값 JSON에 연결된 경로 금지");
      else if (statSync(path).isDirectory()) walk(path);
      else if (
        sourceExtension.test(entry.name) ||
        /^tsconfig.*\.json$/.test(entry.name)
      )
        inspectFile(path);
    }
  }

  for (const section of [
    "dependencies",
    "devDependencies",
    "peerDependencies",
    "optionalDependencies",
  ])
    for (const [name, version] of Object.entries(packageJson[section] ?? {})) {
      inspectTarget(name, packageFile);
      if (version.startsWith("npm:"))
        inspectTarget(version.slice(4).replace(/@[^/]*$/, ""), packageFile);
      if (/^(?:file:|link:)/.test(version) || version.startsWith("."))
        inspectTarget(version, packageFile, { pathOnly: true });
    }
  function packageAliases(entries) {
    for (const [name, target] of Object.entries(entries ?? {})) {
      const targets = [];
      const collect = (value) => {
        if (typeof value === "string") targets.push(value);
        else if (value && typeof value === "object")
          Object.values(value).forEach(collect);
      };
      collect(target);
      for (const value of targets) {
        aliases.push([name, value, app]);
        inspectTarget(value, packageFile, { pathOnly: value.startsWith(".") });
      }
    }
  }
  packageAliases(packageJson.imports);
  packageAliases(
    typeof packageJson.browser === "object" ? packageJson.browser : {},
  );
  const workspaces = Array.isArray(packageJson.workspaces)
    ? packageJson.workspaces
    : (packageJson.workspaces?.packages ?? []);
  for (const pattern of workspaces) {
    inspectTarget(pattern, packageFile, { pathOnly: true });
    for (const match of globSync(pattern, {
      cwd: app,
      exclude: ["node_modules/**", ".git/**"],
    }))
      if (blockedPath(resolve(app, match)))
        report(packageFile, `참고 환경 workspace 연결 금지: ${pattern}`);
  }
  for (const entry of readdirSync(app))
    if (configName.test(entry) && entry !== "tsconfig.preview.json")
      inspectFile(resolve(app, entry), true);
  walk(resolve(app, "src"));
  walk(resolve(app, "workers"));
  return [...errors];
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const errors = checkCarbonBoundary();
  if (errors.length) {
    console.error(`Carbon 참고 환경 격리 위반\n${errors.join("\n")}`);
    process.exitCode = 1;
  } else console.log("Carbon 참고 환경 격리 확인 완료");
}
