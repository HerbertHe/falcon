import fs from "fs/promises";
import path from "path";
import os from "os";
import { xdgCache, xdgConfig, xdgData, xdgState } from "xdg-basedir";

// TODO 对这些代码进行审计，并进行优化
const app = "falcon";

const data = path.join(xdgData!, app);
const cache = path.join(xdgCache!, app);
const config = path.join(xdgConfig!, app);
const state = path.join(xdgState!, app);

export namespace Global {
  export const Path = {
    // Allow override via FALCON_TEST_HOME for test isolation
    get home() {
      return process.env.FALCON_TEST_HOME || os.homedir();
    },
    data,
    cache,
    config,
    state,
    bin: path.join(cache, "bin"),
    log: path.join(data, "log"),
  };
}

async function writeText(filepath: string, content: string) {
  await fs.mkdir(path.dirname(filepath), { recursive: true });
  await fs.writeFile(filepath, content, "utf-8");
}

async function readText(filepath: string): Promise<string> {
  return fs.readFile(filepath, "utf-8");
}

const CACHE_VERSION = "1";

await Promise.all([
  fs.mkdir(Global.Path.data, { recursive: true }),
  fs.mkdir(Global.Path.config, { recursive: true }),
  fs.mkdir(Global.Path.state, { recursive: true }),
  fs.mkdir(Global.Path.log, { recursive: true }),
  fs.mkdir(Global.Path.bin, { recursive: true }),
]);

const version = await readText(path.join(Global.Path.cache, "version")).catch(() => "0");

if (version !== CACHE_VERSION) {
  try {
    const contents = await fs.readdir(Global.Path.cache);
    await Promise.all(
      contents.map((item) =>
        fs.rm(path.join(Global.Path.cache, item), {
          recursive: true,
          force: true,
        }),
      ),
    );
  } catch {
    // ignore
  }
  await writeText(path.join(Global.Path.cache, "version"), CACHE_VERSION);
}

