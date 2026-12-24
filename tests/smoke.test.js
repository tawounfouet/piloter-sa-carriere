"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const code = fs.readFileSync(path.join(root, "script.js"), "utf8");

function createHarness() {
  class Element {
    constructor() {
      this.events = Object.create(null);
      this.attrs = Object.create(null);
      this.style = {};
      this.dataset = {};
      this.hidden = false;
      this.children = [];
      this.classList = {
        values: new Set(),
        toggle: (key, value) => {
          if (value === undefined) value = !this.classList.values.has(key);
          if (value) this.classList.values.add(key);
          else this.classList.values.delete(key);
          return value;
        },
        remove: key => this.classList.values.delete(key),
        contains: key => this.classList.values.has(key)
      };
    }
    addEventListener(name, fn) { this.events[name] = fn; }
    setAttribute(key, value) { this.attrs[key] = value; }
    getAttribute(key) { return this.attrs[key]; }
    removeAttribute(key) { delete this.attrs[key]; }
    querySelectorAll() { return []; }
    querySelector() { return null; }
    replaceChildren(...children) { this.children = children; }
    focus() { this.focused = true; }
    append() {}
    remove() {}
    click() { this.clicked = true; }
    getBoundingClientRect() { return { top: 1000, bottom: 1500 }; }
  }
  const elements = new Map();
  function get(selector) {
    if (!elements.has(selector)) elements.set(selector, new Element());
    return elements.get(selector);
  }
  const tabs = ["overview", "skills", "goals", "opportunities"].map(tab => Object.assign(new Element(), {dataset: { tab }}));
  const filters = ["all", "parcours", "competences", "emploi", "orientation"].map(filter => Object.assign(new Element(), {dataset: { filter }}));
  const resources = ["parcours", "competences", "emploi", "orientation", "competences", "emploi"].map(category => Object.assign(new Element(), {dataset: { category }}));
  const faq = [new Element(), new Element()];
  get("#dashboard-panel").innerHTML = "<h2>Mon cap professionnel</h2>";
  let goal = "emploi";
  let download;
  let exportedText;
  const document = {
    querySelector: get,
    querySelectorAll: selector => ({ ".dash-tab": tabs, ".filter": filters, ".resource-card": resources, "#faq details": faq })[selector] || [],
    getElementById: name => get("#" + name),
    addEventListener() {},
    documentElement: { scrollTop: 0, scrollHeight: 2000 },
    createElement: tag => {
      const element = new Element();
      if (tag === "a") download = element;
      return element;
    },
    body: new Element()
  };
  const window = {
    scrollY: 0, innerHeight: 800, innerWidth: 1200,
    addEventListener() {},
    requestAnimationFrame: fn => fn()
  };
  class FakeBlob {
    constructor(parts) { exportedText = parts.join(""); }
  }
  vm.runInNewContext(code, {
    document, window, Date, Object,
    FormData: class { get() { return goal; } },
    Blob: FakeBlob,
    URL: { createObjectURL: () => "blob:local-test", revokeObjectURL() {} },
    setTimeout: fn => fn()
  });
  return { get, tabs, filters, resources, faq, setGoal: value => { goal = value; }, getDownload: () => download, getExport: () => exportedText };
}

test("menu mobile : ouvrir et fermer", () => {
  const { get } = createHarness();
  const menu = get(".menu-toggle");
  menu.events.click();
  assert.equal(menu.attrs["aria-expanded"], "true");
  assert.equal(get("#navigation").classList.contains("open"), true);
  menu.events.click();
  assert.equal(menu.attrs["aria-expanded"], "false");
  assert.equal(get("#navigation").classList.contains("open"), false);
});

test("les quatre vues du cockpit répondent", () => {
  const { tabs, get } = createHarness();
  for (const tab of tabs) {
    tab.events.click();
    assert.equal(tab.attrs["aria-pressed"], "true");
    assert.equal(tabs.filter(t => t.attrs["aria-pressed"] === "true").length, 1);
    assert.ok(get("#dashboard-panel").innerHTML.includes("<h2>"));
  }
});

test("les catégories filtrent les six ressources et annoncent le résultat", () => {
  const { filters, resources, get } = createHarness();
  const expected = { all: 6, parcours: 1, competences: 2, emploi: 2, orientation: 1 };
  for (const filter of filters) {
    filter.events.click();
    const count = resources.filter(r => !r.hidden).length;
    assert.equal(count, expected[filter.dataset.filter]);
    assert.equal(filter.attrs["aria-pressed"], "true");
    assert.equal(filters.filter(f => f.attrs["aria-pressed"] === "true").length, 1);
    assert.equal(get("#resource-count").textContent, count + (count === 1 ? " fiche pratique" : " fiches pratiques"));
  }
});

test("les quatre objectifs produisent trois actions, exportables et modifiables", () => {
  const h = createHarness();
  for (const goal of ["emploi", "evolution", "reconversion", "clarte"]) {
    h.setGoal(goal);
    h.get("#goal-form").events.submit({ preventDefault() {} });
    assert.equal(h.get("#goal-result").hidden, false);
    assert.equal(h.get("#result-actions").children.length, 3);
    h.get("#export").events.click();
    assert.equal(h.getDownload().download, "PSC_mon_premier_plan.txt");
    assert.ok(h.getExport().includes(h.get("#result-title").textContent));
    assert.ok(h.getExport().includes("3. "));
    h.get("#reset").events.click();
    assert.equal(h.get("#goal-form").hidden, false);
    assert.equal(h.get("#goal-result").hidden, true);
  }
});

test("la FAQ ferme les autres réponses", () => {
  const { faq } = createHarness();
  faq[0].open = true;
  faq[1].open = true;
  faq[1].events.toggle();
  assert.equal(faq[0].open, false);
  assert.equal(faq[1].open, true);
});

test("les ancres internes ont une cible unique et les ressources attendues existent", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(match[1]), "Ancre manquante : " + match[1]);
  assert.equal([...html.matchAll(/class="resource-card" data-category=/g)].length, 6);
  assert.equal([...html.matchAll(/data-tab=/g)].length, 4);
  assert.equal([...html.matchAll(/name="goal"/g)].length, 4);
});
