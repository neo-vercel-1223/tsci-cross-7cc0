const urls = process.env.VERCEL_DEPLOYMENT_URLS || "{}";
console.log("URLS=" + urls);
console.log("TARGETS=" + (process.env.VERCEL_DEPLOYMENT_TARGETS || "{}"));
let o; try { o = JSON.parse(urls); } catch (e) { o = {}; }
const { execFileSync } = require("child_process");
for (const h of Object.values(o)) {
  const host = String(h).replace(/^https?:\/\//, "");
  for (const path of ["/api/echo", "/relay"]) {
    try {
      const out = execFileSync("curl", ["-sS", "--max-time", "20", "-i", "https://" + host + path], {encoding: "utf8"});
      console.log("ECHO_BEGIN path=" + path + " host=" + host);
      console.log(out);
      console.log("ECHO_END");
    } catch (e) { console.log("CURL_ERR " + path + " " + e.message); }
  }
}
