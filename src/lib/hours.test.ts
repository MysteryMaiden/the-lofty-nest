import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatTime12h,
  renderHoursTable,
  summarizeHours,
  toOpeningHoursSpec,
  type StoredHoursRow,
} from "./hours.ts";

// Local literal copy of today's seven rows -- do NOT import HOURS from
// @/content/site (the alias will not resolve under node --test, and a test
// that imports the data it asserts against cannot detect a data regression).
const HOURS_FIXTURE: StoredHoursRow[] = [
  { day: "Monday", short: "Mon", closed: true, open: null, close: null },
  { day: "Tuesday", short: "Tue", closed: true, open: null, close: null },
  { day: "Wednesday", short: "Wed", closed: true, open: null, close: null },
  { day: "Thursday", short: "Thu", closed: false, open: "10:00", close: "17:00" },
  { day: "Friday", short: "Fri", closed: false, open: "10:00", close: "17:00" },
  { day: "Saturday", short: "Sat", closed: false, open: "10:00", close: "17:00" },
  { day: "Sunday", short: "Sun", closed: false, open: "11:00", close: "15:00" },
];

const ALL_CLOSED_FIXTURE: StoredHoursRow[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
].map((day) => ({
  day,
  short: day.slice(0, 3),
  closed: true,
  open: null,
  close: null,
}));

test("formatTime12h converts 24h to 12h display", () => {
  assert.equal(formatTime12h("10:00"), "10:00 AM");
  assert.equal(formatTime12h("17:00"), "5:00 PM");
  assert.equal(formatTime12h("00:30"), "12:30 AM");
});

test("summarizeHours exactly matches today's data string", () => {
  assert.equal(
    summarizeHours(HOURS_FIXTURE),
    "Thu–Sat 10–5 · Sun 11–3 · Mon–Wed closed",
  );
});

test("toOpeningHoursSpec merges consecutive same-hours days", () => {
  assert.deepEqual(toOpeningHoursSpec(HOURS_FIXTURE), [
    { days: ["Thursday", "Friday", "Saturday"], opens: "10:00", closes: "17:00" },
    { days: ["Sunday"], opens: "11:00", closes: "15:00" },
  ]);
});

test("an all-closed week produces sane output", () => {
  assert.equal(summarizeHours(ALL_CLOSED_FIXTURE), "Mon–Sun closed");
  assert.deepEqual(toOpeningHoursSpec(ALL_CLOSED_FIXTURE), []);
});

test("renderHoursTable produces 12h display rows, null for closed", () => {
  const table = renderHoursTable(HOURS_FIXTURE);
  const thursday = table.find((r) => r.day === "Thursday");
  assert.equal(thursday?.open, "10:00 AM");
  assert.equal(thursday?.close, "5:00 PM");
  const monday = table.find((r) => r.day === "Monday");
  assert.equal(monday?.open, null);
  assert.equal(monday?.close, null);
});
