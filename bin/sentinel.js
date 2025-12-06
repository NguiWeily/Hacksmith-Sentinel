#!/usr/bin/env node
import { Command } from "commander";
import { runStaticChecks } from "../src/scanner/staticChecks.js";
import { runDynamic } from "../src/scanner/dynamicRunner.js";
import { EvidenceStore } from "../src/evidence/store.js";

const program = new Command();
program.name("sentinel").description("HackSmith Sentinel CLI");

program
  .command("scan")
  .description("Scan a local project path (safe, non-destructive)")
  .requiredOption("--path <path>", "path to repo")
  .option("--output <file>", "sqlite output", "./sentinel-evidence.sqlite")
  .option("--dynamic", "run dynamic HTTP tests", false)
  .action(async (opts) => {
    console.log("Starting static checks on", opts.path);
    const store = new EvidenceStore(opts.output);
    const staticFindings = await runStaticChecks(opts.path);
    store.saveFindings(staticFindings);
    if (opts.dynamic) {
      console.log("Running dynamic checks (safe payloads)...");
      const dyn = await runDynamic(opts.path, store);
      store.saveFindings(dyn);
    }
    console.log("Scan complete. Evidence saved to", opts.output);
    process.exit(0);
  });

program.parse(process.argv);
