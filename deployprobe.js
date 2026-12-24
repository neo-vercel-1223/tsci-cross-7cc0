const urls = process.env.VERCEL_DEPLOYMENT_URLS || "{}";
const tgts = process.env.VERCEL_DEPLOYMENT_TARGETS || "{}";
const purls = process.env.VERCEL_OIDC_PROJECT_URLS || "{}";
console.log("URLS=" + urls);
console.log("TARGETS=" + tgts);
console.log("PROJECT_URLS=" + purls);
let o; try { o = JSON.parse(urls); } catch (e) { o = {}; }
let po; try { po = JSON.parse(purls); } catch (e) { po = {}; }
const { execFileSync } = require("child_process");
for (const [label, h] of [...Object.values(o).map(h=>["own",h]), ...Object.values(po).map(h=>["project",h])]) {
  const host = String(h).replace(/^https?:\/\//, "");
  try {
    const out = execFileSync("curl", ["-sS", "--max-time", "20", "-i", "https://" + host + "/api/echo"], {encoding: "utf8"});
    console.log("ECHO_BEGIN kind=" + label + " host=" + host);
    console.log(out);
    console.log("ECHO_END");
  } catch (e) { console.log("CURL_ERR " + label + " " + host + " " + e.message); }
}
