import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export const referenceRoot = new URL("./", import.meta.url);
export const readJson = async (url) => JSON.parse(await readFile(url, "utf8"));

const integrityPattern = /^sha512-[A-Za-z0-9+/]{86}==$/;

export function verifyPackageMetadata(
  name,
  expected,
  declared,
  locked,
  installedLock,
  installed,
) {
  if (!/^\d+\.\d+\.\d+$/.test(expected) || declared !== expected) {
    throw new Error(`정확한 의존성 버전이 필요합니다: ${name}`);
  }
  if (
    locked?.version !== expected ||
    installedLock?.version !== expected ||
    installed?.version !== expected ||
    installed.name !== name
  ) {
    throw new Error(`패키지 버전 불일치: ${name}`);
  }
  if (
    !integrityPattern.test(locked.integrity ?? "") ||
    installedLock.integrity !== locked.integrity ||
    installedLock.resolved !== locked.resolved
  ) {
    throw new Error(`npm integrity 또는 배포 주소 불일치: ${name}`);
  }
  if (new URL(locked.resolved).origin !== "https://registry.npmjs.org") {
    throw new Error(`npm 공식 배포 주소가 아닙니다: ${name}`);
  }
  if (installed.license !== "Apache-2.0") {
    throw new Error(`원본 라이선스 확인이 필요합니다: ${name}`);
  }
}

export async function verifyPackages(root = referenceRoot) {
  const manifest = await readJson(new URL("package.json", root));
  const lock = await readJson(new URL("package-lock.json", root));
  const installedLock = await readJson(
    new URL("node_modules/.package-lock.json", root),
  );
  const dependencies = manifest.devDependencies;
  const declared = lock.packages?.[""]?.devDependencies;
  if (
    lock.lockfileVersion !== 3 ||
    installedLock.lockfileVersion !== 3 ||
    !declared ||
    Object.keys(declared).length !== Object.keys(dependencies).length
  ) {
    throw new Error("참고 환경의 package.json과 npm lock이 일치하지 않습니다.");
  }
  const sources = {};
  const preservedLicense = await readFile(
    new URL("licenses/Apache-2.0.txt", root),
    "utf8",
  );
  for (const [name, version] of Object.entries(dependencies)) {
    const isSvelte = name === "carbon-components-svelte";
    const licenseFile = isSvelte
      ? "licenses/carbon-components-svelte-Apache-2.0.txt"
      : "licenses/Apache-2.0.txt";
    const packagePath = `node_modules/${name}/`;
    const installed = await readJson(
      new URL(`${packagePath}package.json`, root),
    );
    const locked = lock.packages[packagePath.slice(0, -1)];
    verifyPackageMetadata(
      name,
      version,
      declared[name],
      locked,
      installedLock.packages[packagePath.slice(0, -1)],
      installed,
    );
    const license = await readFile(
      new URL(`${packagePath}LICENSE`, root),
      "utf8",
    );
    if (
      !license.includes("Apache License") ||
      !license.includes("Version 2.0") ||
      license !==
        (isSvelte
          ? await readFile(new URL(licenseFile, root), "utf8")
          : preservedLicense)
    ) {
      throw new Error(`보존한 라이선스와 원본 LICENSE가 다릅니다: ${name}`);
    }
    if (
      !isSvelte &&
      (!/^[a-f0-9]{40}$/.test(installed.gitHead ?? "") ||
        installed.repository?.url !==
          "https://github.com/carbon-design-system/carbon.git" ||
        installed.repository.directory !==
          `packages/${name.slice("@carbon/".length)}`)
    ) {
      throw new Error(`원본 출처 확인이 필요합니다: ${name}`);
    }
    const svelteSource = isSvelte
      ? await readJson(new URL("svelte-source.json", root))
      : undefined;
    if (
      isSvelte &&
      (svelteSource.package !== name ||
        svelteSource.version !== version ||
        !/^[a-f0-9]{40}$/.test(svelteSource.gitHead) ||
        svelteSource.repository !==
          "https://github.com/carbon-design-system/carbon-components-svelte" ||
        installed.repository?.url !== `git+${svelteSource.repository}.git`)
    )
      throw new Error(`Svelte 원본 출처 확인이 필요합니다: ${name}`);
    sources[name] = {
      version,
      license: installed.license,
      licenseFile: `references/carbon-reference/${licenseFile}`,
      repository: isSvelte
        ? `${svelteSource.repository}/tree/${svelteSource.gitHead}`
        : `https://github.com/carbon-design-system/carbon/tree/${installed.gitHead}/${installed.repository.directory}`,
      gitHead: isSvelte ? svelteSource.gitHead : installed.gitHead,
      npm: { resolved: locked.resolved, integrity: locked.integrity },
    };
  }
  return sources;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    const sources = await verifyPackages();
    console.log(
      `Carbon 참고 패키지 ${Object.keys(sources).length}개의 버전, npm lock integrity, 라이선스를 확인했습니다.`,
    );
  } catch (error) {
    console.error(
      `${error.message}\n먼저 npm --prefix references/carbon-reference ci를 실행하세요.`,
    );
    process.exitCode = 1;
  }
}
