import { spawn } from "node:child_process";

const command = process.argv[2] ?? "dev";
const executable =
  process.platform === "win32"
    ? "node_modules\\.bin\\vinext.cmd"
    : "node_modules/.bin/vinext";

process.env.WRANGLER_LOG_PATH ??= ".wrangler/wrangler.log";

const child = spawn(executable, [command], {
  env: process.env,
  shell: process.platform === "win32",
  stdio: "inherit",
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
