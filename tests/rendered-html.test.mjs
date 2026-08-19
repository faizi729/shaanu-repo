import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the finished portfolio homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Shahanawaz Khan/i);
  assert.doesNotMatch(html, /shahanawaz-khan-profile\.png|heroPortrait/i);
  assert.match(html, /Current work/i);
  assert.match(html, /Production focus/i);
  assert.match(html, /Real-time visuals that stay performant/i);
  assert.doesNotMatch(html, /Current focus/i);
  assert.match(html, /Senior Technical Artist/i);
  assert.match(html, /View My Work/i);
  assert.match(html, /Shahanawaz_Khan_Senior_Technical_Artist\.pdf/i);
  assert.doesNotMatch(html, /Watch Showreel/i);
  assert.match(html, /Platforms/i);
  assert.match(html, /AR, VR, WebGL, Quest, PC, Mobile, and WebAR/i);
  assert.match(html, /AR Product Visualization App/i);
  assert.match(html, /Dynamic Music-Reactive VR Event/i);
  assert.match(html, /Bridging art and technology to build polished real-time experiences/i);
  assert.match(html, /Engines &amp; Rendering/i);
  assert.match(html, /Optimization &amp; Platforms/i);
  assert.match(html, /Tools &amp; Production/i);
  assert.doesNotMatch(html, /Selected portfolio|Engines and Runtime|Implementation Support|Platforms and Tools/i);
  assert.match(html, />Featured<\/button>/i);
  assert.match(html, />AR<\/button>/i);
  assert.match(html, />VR<\/button>/i);
  assert.match(html, />WebGL<\/button>/i);
  assert.match(html, />PC<\/button>/i);
  assert.match(html, />Shaders<\/button>/i);
  assert.match(html, />VFX<\/button>/i);
  assert.doesNotMatch(
    html,
    />All<\/button>|>Unity<\/button>|>Mobile<\/button>|>Unreal Engine<\/button>|>WebAR<\/button>|>Technical Art<\/button>|>Lighting<\/button>|>Optimization<\/button>|>Tools Development<\/button>|>Level Design<\/button>|>Interactive Experiences<\/button>/i,
  );
  assert.doesNotMatch(
    html,
    /Add videos by pasting each Vimeo URL|View Complete Vimeo Portfolio|vimeoUrl field/i,
  );
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/i);
});

test("server-renders a portfolio case study route", async () => {
  const response = await render("/case-studies/ar-product-visualization-app");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /AR Product Visualization App/i);
  assert.match(html, /Project Overview/i);
  assert.match(html, /Optimization Work/i);
  assert.match(html, /Final Result/i);
  assert.doesNotMatch(html, /Additional Images or Breakdowns|Key Learnings/i);
});

test("removes disposable starter preview code", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /codex-preview|SkeletonPreview|_sites-preview/i);
  assert.match(page, /formsubmit\.co\/ajax/i);
  assert.doesNotMatch(page, /window\.location\.href = `mailto:/i);
  assert.doesNotMatch(layout, /Starter Project|codex-preview|_sites-preview/i);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/i);

  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
  await assert.rejects(access(new URL("public/_sites-preview", templateRoot)));
});
