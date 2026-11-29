import fs from "node:fs";
const h = fs.readFileSync("reference/index.html", "utf8");
const start = h.indexOf('<div class="p-b-80 who-we-work-with">');
const end = h.indexOf("<!--", start + 50);
const block = h.slice(start, end > start ? end : start + 8000);
console.log("len", block.length);
console.log(block);