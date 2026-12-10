// Starts the production server (builds first when there is no production build yet).
// Hosting panels set SERVER_PORT, which `next start` does not read on its own, so the port is
// resolved here: SERVER_PORT, then PORT, then 8080. Binds to all interfaces, like the old server.
import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const started = Date.now();
const root = fileURLToPath(new URL("..", import.meta.url));
const port = Number(process.env.SERVER_PORT || process.env.PORT || 8080);
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

// The old site needed no build, so a host that only runs `npm start` after pulling would
// otherwise crash with "Could not find a production build".
if (!existsSync(join(root, ".next", "BUILD_ID"))) {
  console.log("No production build found, running `next build` first.");
  const build = spawnSync(process.execPath, [nextBin, "build"], {
    cwd: root,
    stdio: "inherit",
  });
  if (build.status !== 0) process.exit(build.status ?? 1);
}

const server = spawn(
  process.execPath,
  [nextBin, "start", "-p", String(port), "-H", "0.0.0.0"],
  { cwd: root, stdio: ["inherit", "pipe", "inherit"] },
);

// The hosting panel marks the site as running when it sees the "Ready in" line the old server
// printed. Next.js words it differently ("Ready in 380ms"), so the old line is repeated once
// Next.js reports that it is listening.
let announced = false;
server.stdout.on("data", (chunk) => {
  process.stdout.write(chunk);
  if (!announced && chunk.includes("Ready in")) {
    announced = true;
    console.log(
      `Ultra OV NL website Ready in ${Date.now() - started} ms on port ${port}`,
    );
  }
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}
server.on("exit", (code) => process.exit(code ?? 1));
