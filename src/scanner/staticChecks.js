import fs from "fs";
import path from "path";

export async function runStaticChecks(rootPath) {
  const findings = [];
  function record(file, line, rule, excerpt) {
    findings.push({ file, line, rule, excerpt });
  }

  // Example: package.json scripts check
  const pkgPath = path.join(rootPath, "package.json");
  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    if (pkg.scripts) {
      Object.entries(pkg.scripts).forEach(([k, v]) => {
        if (/postinstall|preinstall|install/i.test(k) || /curl|wget|rm -rf/.test(v)) {
          record(pkgPath, 0, "dangerous-npm-script", `${k}: ${v}`);
        }
      });
    }
    if (pkg.dependencies) {
      if (pkg.dependencies["event-stream"]) {
        record(pkgPath, 0, "known-malicious-dep", "event-stream is present");
      }
    }
  }

  // Dockerfile check
  const df = path.join(rootPath, "Dockerfile");
  if (fs.existsSync(df)) {
    const lines = fs.readFileSync(df, "utf8").split("\n");
    lines.forEach((ln, i) => {
      if (/USER\s+root/i.test(ln)) record(df, i+1, "docker-root-user", ln.trim());
      if (/ADD\s+.*credentials|secret/i.test(ln)) record(df, i+1, "docker-add-secret", ln.trim());
    });
  }

  // .env leakage
  const env = path.join(rootPath, ".env");
  if (fs.existsSync(env)) {
    record(env, 1, "env-file-present", "Local .env file present — check for secrets");
  }

  return findings;
}
