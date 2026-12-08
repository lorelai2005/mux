/**
 * mux 入口。
 *
 * 当前是脚手架占位：只有版本号、用法文本和命令行分发骨架，
 * 业务能力待实现（见 README 的「下一步」）。
 */

/** 与 package.json 的 version 保持一致，由 test/smoke.test.ts 校验。 */
export const VERSION = "0.1.0";

export const USAGE = `mux ${VERSION}

用法:
  mux <command> [options]

选项:
  -h, --help       显示本帮助
  -v, --version    显示版本号
`;

/**
 * 命令行分发。返回进程退出码：0 表示成功，非 0 表示用法错误。
 *
 * 真实子命令在实现阶段加到这里；在此之前只处理 --help / --version。
 */
export function main(argv: readonly string[] = process.argv.slice(2)): number {
  const [command] = argv;

  if (command === undefined || command === "--help" || command === "-h") {
    process.stdout.write(USAGE);
    return 0;
  }

  if (command === "--version" || command === "-v") {
    process.stdout.write(`${VERSION}\n`);
    return 0;
  }

  process.stderr.write(`未知命令: ${command}\n\n${USAGE}`);
  return 1;
}

// 只在被直接执行时跑 CLI；被 import 时不做任何副作用。
if (process.argv[1] !== undefined) {
  const { pathToFileURL } = await import("node:url");
  if (pathToFileURL(process.argv[1]).href === import.meta.url) {
    process.exitCode = main();
  }
}
