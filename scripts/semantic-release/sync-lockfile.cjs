const fs = require("node:fs/promises");
const path = require("node:path");

module.exports = {
  async prepare(_pluginConfig, { cwd, nextRelease }) {
    const lockfilePath = path.join(cwd, "package-lock.json");
    const lockfile = JSON.parse(await fs.readFile(lockfilePath, "utf8"));

    lockfile.version = nextRelease.version;

    if (lockfile.packages && lockfile.packages[""]) {
      lockfile.packages[""].version = nextRelease.version;
    }

    await fs.writeFile(
      lockfilePath,
      `${JSON.stringify(lockfile, null, 2)}\n`,
      "utf8"
    );
  }
};
