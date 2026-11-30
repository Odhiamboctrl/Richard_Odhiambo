// Postbuild fix for static hosting. Next 16's export writes segment-prefetch payloads as nested
// folders (out/work/<slug>/__next.work/$d$slug/__PAGE__.txt), but the client router requests the
// flat, dot-joined name (__next.work.$d$slug.__PAGE__.txt). Next's server maps one to the other;
// GitHub Pages can't, so client navigation would log 404s. Copy each nested file to its flat name.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function visit(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(p)) {
        const flat = join(dir, [name, ...relative(p, file).split(sep)].join("."));
        if (!existsSync(flat)) {
          copyFileSync(file, flat);
          copied++;
        }
      }
    } else if (name !== "_next") {
      visit(p);
    }
  }
}

if (!existsSync(OUT)) {
  console.error("flatten-segments: out/ not found; run next build first");
  process.exit(1);
}
visit(OUT);
console.log(`flatten-segments: wrote ${copied} flat segment file(s)`);
