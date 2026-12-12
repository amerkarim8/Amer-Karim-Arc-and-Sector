import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const A = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("degrees and radians", () => {
  close(A.degToRad(180), Math.PI);
  close(A.degToRad(90), Math.PI / 2);
  close(A.radToDeg(Math.PI / 3), 60);
  close(A.degToRad(60), Math.PI / 3);
});

test("a quarter of a circle of radius 2", () => {
  const q = Math.PI / 2;
  close(A.arcLength(2, q), Math.PI);
  close(A.sectorArea(2, q), Math.PI);
  close(A.chordLength(2, q), 2 * Math.SQRT2);
  close(A.segmentArea(2, q), 2 * (q - 1));
  close(A.sectorPerimeter(2, q), Math.PI + 4);
});

test("a whole turn is the whole circle", () => {
  const full = 2 * Math.PI;
  close(A.arcLength(3, full), 2 * Math.PI * 3);
  close(A.sectorArea(3, full), Math.PI * 9);
  close(A.chordLength(3, full), 0, 1e-9);
  close(A.segmentArea(3, full), Math.PI * 9, 1e-9);
});

test("everything about one sector", () => {
  const s = A.sector(2, Math.PI / 2);
  assert.equal(s.radius, 2);
  close(s.degrees, 90);
  close(s.arc, Math.PI);
  close(s.area, Math.PI);
  close(s.segment, 2 * (Math.PI / 2 - 1));
});

test("angular speed, the rim speed and the period", () => {
  close(A.angularSpeed(3, 0.5), 6);
  close(A.linearSpeed(6, 0.5), 3);
  close(A.period(6), 2 * Math.PI / 6);
  close(A.revolutions(6, 2 * Math.PI / 6), 1, 1e-12);
  close(A.revolutions(Math.PI, 2), 1, 1e-12);
});

test("what is refused", () => {
  assert.throws(() => A.arcLength(0, 1), /نصف القطر/);
  assert.throws(() => A.sectorArea(-1, 1), /نصف القطر/);
  assert.throws(() => A.arcLength(1, 0), /أكبر من صفر/);
  assert.throws(() => A.arcLength(1, 7), /لحد 2π/);
  assert.throws(() => A.chordLength(1, -1), /أكبر من صفر/);
  assert.throws(() => A.angularSpeed(0, 1), /السرعة/);
  assert.throws(() => A.degToRad("abc"), /رقم/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.ArcAndSector, "object");
  assert.ok(Math.abs(context.ArcAndSector.arcLength(2, Math.PI / 2) - Math.PI) < 1e-9);
});