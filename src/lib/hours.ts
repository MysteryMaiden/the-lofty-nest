// ZERO IMPORTS. Pure. Unit-tested via `node --test` (no "@/" alias resolution).

export type StoredHoursRow = {
  day: string; // "Monday" -- full name, feeds schema.org dayOfWeek
  short: string; // "Mon"
  closed: boolean;
  open: string | null; // 24h "HH:MM", null iff closed
  close: string | null; // 24h "HH:MM", null iff closed
};

/** Display shape consumed by the /visit table. Mirrors the pre-#14 HoursRow exactly. */
export type DisplayHoursRow = {
  day: string;
  short: string;
  closed: boolean;
  open: string | null; // 12h "10:00 AM"
  close: string | null; // 12h "5:00 PM"
};

export type OpeningHoursSpec = {
  days: string[]; // ["Thursday","Friday","Saturday"]
  opens: string; // 24h "10:00"
  closes: string; // 24h "17:00"
};

/** "10:00" -> "10:00 AM"; "17:00" -> "5:00 PM"; "00:30" -> "12:30 AM" */
export function formatTime12h(t: string): string {
  const [hStr, mStr] = t.split(":");
  const h24 = Number(hStr);
  const meridiem = h24 >= 12 ? "PM" : "AM";
  let h12 = h24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${mStr} ${meridiem}`;
}

/** Stored -> /visit table rows. Closed rows keep null open/close. */
export function renderHoursTable(rows: StoredHoursRow[]): DisplayHoursRow[] {
  return rows.map((row) => ({
    day: row.day,
    short: row.short,
    closed: row.closed,
    open: row.closed || row.open === null ? null : formatTime12h(row.open),
    close: row.closed || row.close === null ? null : formatTime12h(row.close),
  }));
}

// Groups adjacent rows sharing the same (closed, open, close) triple.
// No week wraparound -- Sunday does not join Monday.
function groupConsecutive(rows: StoredHoursRow[]): StoredHoursRow[][] {
  const groups: StoredHoursRow[][] = [];
  for (const row of rows) {
    const last = groups[groups.length - 1];
    const lastRow = last?.[0];
    if (
      lastRow &&
      lastRow.closed === row.closed &&
      lastRow.open === row.open &&
      lastRow.close === row.close
    ) {
      last.push(row);
    } else {
      groups.push([row]);
    }
  }
  return groups;
}

/** "10:00" -> "10"; "17:00" -> "5"; "10:30" -> "10:30" (drops :00 minutes, no meridiem) */
function compact(t: string): string {
  const [hStr, mStr] = t.split(":");
  const h12Raw = Number(hStr) % 12;
  const h12 = h12Raw === 0 ? 12 : h12Raw;
  return mStr === "00" ? `${h12}` : `${h12}:${mStr}`;
}

function groupLabel(group: StoredHoursRow[]): string {
  const first = group[0];
  const last = group[group.length - 1];
  return group.length === 1 ? first.short : `${first.short}–${last.short}`;
}

/** Stored -> "Thu-Sat 10-5 . Sun 11-3 . Mon-Wed closed" */
export function summarizeHours(rows: StoredHoursRow[]): string {
  const groups = groupConsecutive(rows);
  const openParts: string[] = [];
  const closedParts: string[] = [];
  for (const group of groups) {
    const label = groupLabel(group);
    const first = group[0];
    if (first.closed || first.open === null || first.close === null) {
      closedParts.push(`${label} closed`);
    } else {
      openParts.push(`${label} ${compact(first.open)}–${compact(first.close)}`);
    }
  }
  return [...openParts, ...closedParts].join(" · ");
}

/** Stored -> schema.org array. Closed days omitted. Consecutive same-hours days merge into one entry. */
export function toOpeningHoursSpec(rows: StoredHoursRow[]): OpeningHoursSpec[] {
  const groups = groupConsecutive(rows);
  const spec: OpeningHoursSpec[] = [];
  for (const group of groups) {
    const first = group[0];
    if (first.closed || first.open === null || first.close === null) continue;
    spec.push({
      days: group.map((row) => row.day),
      opens: first.open,
      closes: first.close,
    });
  }
  return spec;
}
