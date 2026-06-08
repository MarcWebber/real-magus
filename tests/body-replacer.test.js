const test = require("node:test");
const assert = require("node:assert/strict");
const BodyReplacer = require("../src/body-replacer");

class FakeBody {
  constructor() {
    this.innerHTML = "old";
    this._attributes = new Map([["data-old", "1"]]);
  }

  get attributes() {
    return Array.from(this._attributes, ([name, value]) => ({ name, value }));
  }

  removeAttribute(name) {
    this._attributes.delete(name);
  }

  setAttribute(name, value) {
    this._attributes.set(name, String(value));
  }

  getAttribute(name) {
    return this._attributes.get(name);
  }

  hasAttribute(name) {
    return this._attributes.has(name);
  }
}

test("accepts only the magus member page path", () => {
  assert.equal(BodyReplacer.isTargetMemberPage(new URL("https://magus.ink/member/")), true);
  assert.equal(BodyReplacer.isTargetMemberPage(new URL("https://magus.ink/member")), true);
  assert.equal(BodyReplacer.isTargetMemberPage(new URL("http://magus.ink/member/?from=test")), true);
  assert.equal(BodyReplacer.isTargetMemberPage(new URL("https://magus.ink/members")), false);
  assert.equal(BodyReplacer.isTargetMemberPage(new URL("https://example.com/member/")), false);
});

test("extracts inner markup and attributes from a body document", () => {
  const payload = BodyReplacer.extractBodyPayload(
    '<html><body class="member-page" data-mode=\'replacement\'><main>new</main></body></html>',
  );

  assert.equal(payload.innerHtml, "<main>new</main>");
  assert.deepEqual(payload.bodyAttributes, [
    { name: "class", value: "member-page" },
    { name: "data-mode", value: "replacement" },
  ]);
});

test("uses the whole file when no body tag exists", () => {
  const payload = BodyReplacer.extractBodyPayload("<main>fragment</main>");

  assert.equal(payload.innerHtml, "<main>fragment</main>");
  assert.deepEqual(payload.bodyAttributes, []);
});

test("replaces document body html and body attributes", () => {
  const body = new FakeBody();

  BodyReplacer.replaceDocumentBody(
    { body },
    '<body class="member-page"><main>replacement</main></body>',
  );

  assert.equal(body.innerHTML, "<main>replacement</main>");
  assert.equal(body.getAttribute("class"), "member-page");
  assert.equal(body.hasAttribute("data-old"), false);
});
