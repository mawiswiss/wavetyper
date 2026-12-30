import marc from "../assets/marc.jpg";
import miluska from "../assets/miluska.jpg";

export type Person = { name: string; role: string; portrait?: string; url?: string };

export const PEOPLE: Person[] = [
  { name: "Marc Wieland", role: "Indie developer", portrait: marc, url: "https://marcwieland.name" },
  { name: "Miluska Villegas", role: "Marketing & Design", portrait: miluska },
];
export const AUTHOR = "Marc Wieland";
export const GITHUB = "https://github.com/mawiswiss/wavetyper";
export const RELEASES = "https://github.com/mawiswiss/wavetyper/releases";
export const WEBSITE = "https://marcwieland.name";
export const DONATE = "https://donate.stripe.com/dRm14ne1O4In7b82t28AE00";
export const YEAR = 2026;
