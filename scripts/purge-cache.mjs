// Cloudflare keeps the HTML pages at the edge after a deploy; this empties that cache so the new pages show at once.
// Needs the cf CLI signed in.
import { execSync } from "node:child_process";

const body = JSON.stringify({ hosts: ["synrgs.tech", "www.synrgs.tech"] }).replace(/"/g, '\\"');
execSync(`cf cache purge -z synrgs.tech -f --body "${body}"`, { stdio: "inherit" });
