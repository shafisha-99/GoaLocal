const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("homepage links the stylesheet and application script", () => {
  const html = read("index.html");
  assert.match(html, /href=["']\.\/style\.css["']|href=["']style\.css["']/);
  assert.match(html, /src=["']\.\/script\.js["']|src=["']script\.js["']/);
});

test("homepage includes the main marketplace sections", () => {
  const html = read("index.html");
  for (const section of ['id="categories"', 'id="products"', 'id="seller"']) {
    assert.ok(html.includes(section), `Missing section: ${section}`);
  }
});

test("catalogue contains products from the four demo categories", () => {
  const js = read("script.js");
  for (const category of ["Food", "Handicrafts", "Fashion", "Home"]) {
    assert.ok(js.includes(`category:"${category}"`), `Missing category: ${category}`);
  }
});

test("demo cart, search, and sorting controls are wired", () => {
  const html = read("index.html");
  const js = read("script.js");
  for (const id of ["cartButton", "searchInput", "sortSelect", "productGrid"]) {
    assert.ok(html.includes(`id="${id}"`), `Missing control: ${id}`);
  }
  assert.match(js, /addEventListener\("input",render\)/);
  assert.match(js, /addEventListener\("change",render\)/);
  assert.match(js, /cart\.push\(product\)/);
});
