/** The client's names for each space (2026-11-24), with what kind of space it
 * is, so anyone reading a booking, ticket or invoice knows what they booked:
 * "Origin (Executive Cabin)", not just "Origin" or "C-01". Codes stay the
 * internal keys; change a name here and every page follows. */

type Named = { name: string; type: string };

export const SPACE_NAMES: Record<string, Named> = {
  "C-01": { name: "Origin", type: "Executive Cabin" },
  "C-02": { name: "Axis", type: "Executive Cabin" },
  "C-03": { name: "Summit", type: "Executive Cabin" },
  "C-04": { name: "Vertex", type: "4-Seater Meeting Room" },
  "C-05": { name: "Nexus", type: "4-Seater Meeting Room" },
  "M-01": { name: "The Boardroom", type: "8-Seater Conference Room" },
  // The micro pods are desks (booked with any desk plan) with names of their
  // own, top to bottom down the right wall (lib/floorplan.ts `pods`).
  "D-29": { name: "Focus", type: "Micro Pod" },
  "D-30": { name: "Pulse", type: "Micro Pod" },
  "D-31": { name: "Spark", type: "Micro Pod" },
};

const deskNo = (code: string) => code.replace(/^D-/, "");

/** A desk without a name of its own: shown by its number. */
const plainDesk = (code: string) => code.startsWith("D-") && !SPACE_NAMES[code];

/** "Origin", "The Boardroom", "Focus" or "Desk 07". */
export function spaceName(code: string): string {
  if (plainDesk(code)) return `Desk ${deskNo(code)}`;
  return SPACE_NAMES[code]?.name ?? code;
}

/** "Executive Cabin", "Micro Pod", "Shared Desk"; "" if unknown. */
export function spaceType(code: string): string {
  if (plainDesk(code)) return "Shared Desk";
  return SPACE_NAMES[code]?.type ?? "";
}

/** "Origin (Executive Cabin)"; a desk is just "Desk 07". */
export function spaceLabel(code: string): string {
  const named = SPACE_NAMES[code];
  return named ? `${named.name} (${named.type})` : spaceName(code);
}

/** For staff, who also know the codes: "Origin (C-01)", or "D-07" for a desk. */
export function staffSpace(code: string): string {
  const named = SPACE_NAMES[code];
  return named ? `${named.name} (${code})` : code;
}

/** Several spaces in one line: numbered desks grouped ("Desks 12, 14"), then
 * each named space (pod, cabin, room) by its label, joined with commas. */
export function spacesText(codes: string[]): string {
  const desks = codes.filter(plainDesk).map(deskNo).sort();
  const rooms = codes.filter((c) => !plainDesk(c)).sort();
  const parts = [
    desks.length ? `${desks.length === 1 ? "Desk" : "Desks"} ${desks.join(", ")}` : "",
    ...rooms.map(spaceLabel),
  ];
  return parts.filter(Boolean).join(", ");
}
