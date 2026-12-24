import marc from "../assets/marc.jpg";

export type Person = { name: string; role: string; portrait?: string; links: { label: string; url: string }[] };

export const PEOPLE: Person[] = [
  { name: "Marc Wieland", role: "Indie developer", portrait: marc, links: [{ label: "Website", url: "https://marcwieland.name" }] },
  { name: "Milu", role: "Designer", links: [] },
];
export const COMPANY = "MaWi Horizons LLC";
export const GITHUB = "https://github.com/mawiswiss/wavetyper";
export const RELEASES = "https://github.com/mawiswiss/wavetyper/releases";
export const YEAR = 2026;
