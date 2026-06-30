import fs from "node:fs/promises";
import path from "node:path";
import http from "node:http";

const [targetId, outputDir = "/tmp/xhs-video-frames"] = process.argv.slice(2);
if (!targetId) {
  console.error("Usage: node sample_xhs_video_frames.mjs <target-id> [output-dir]");
  process.exit(2);
}

const base = "http://localhost:3456";

function request(method, url, body = "") {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const req = http.request(
      {
        method,
        hostname: u.hostname,
        port: u.port,
        path: `${u.pathname}${u.search}`,
        headers: body ? { "content-length": Buffer.byteLength(body) } : {},
      },
      (res) => {
        let data = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => (res.statusCode >= 400 ? reject(new Error(`${res.statusCode}: ${data}`)) : resolve(data)));
      },
    );
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

async function evalInPage(expression) {
  const text = await request("POST", `${base}/eval?target=${encodeURIComponent(targetId)}`, expression);
  const parsed = text ? JSON.parse(text) : {};
  return parsed.value ?? parsed;
}

async function screenshot(file) {
  await request("GET", `${base}/screenshot?target=${encodeURIComponent(targetId)}&file=${encodeURIComponent(file)}`);
}

await fs.mkdir(outputDir, { recursive: true });

const meta = await evalInPage(`(() => {
  const v = document.querySelector('video');
  if (!v) return null;
  v.pause();
  v.muted = true;
  return { title: document.title, url: location.href, duration: v.duration, width: v.videoWidth, height: v.videoHeight };
})()`);

if (!meta || !meta.duration) {
  console.error("No playable video element found.");
  process.exit(1);
}

const times = [0.05, 0.25, 0.5, 0.75, 0.92].map((p) => Math.max(0, Math.min(meta.duration - 0.5, meta.duration * p)));
const frames = [];

for (const [index, time] of times.entries()) {
  await evalInPage(`(() => new Promise(resolve => {
    const v = document.querySelector('video');
    if (!v) return resolve({ ok: false });
    v.pause();
    v.muted = true;
    const done = () => {
      v.removeEventListener('seeked', done);
      setTimeout(() => resolve({ ok: true, currentTime: v.currentTime, duration: v.duration }), 350);
    };
    v.addEventListener('seeked', done, { once: true });
    v.currentTime = ${JSON.stringify(time)};
    setTimeout(done, 2500);
  }))()`);
  const file = path.join(outputDir, `frame-${String(index + 1).padStart(2, "0")}-${Math.round(time)}s.png`);
  await screenshot(file);
  frames.push({ time, file });
}

console.log(JSON.stringify({ meta, frames }, null, 2));
