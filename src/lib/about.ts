import marc from "../assets/marc.jpg";
import miluska from "../assets/miluska.jpg";

export type Person = { name: string; role: string; portrait?: string; url?: string };

export const PEOPLE: Person[] = [
  { name: "Marc Wieland", role: "Indie developer", portrait: marc, url: "https://marcwieland.name" },
  { name: "Miluska Villegas", role: "Marketing & Design", portrait: miluska },
];
export const COMPANY = "MaWi Horizons LLC";
export const HOMEPAGE = "https://wavetyper.com";
export const GITHUB = "https://github.com/mawiswiss/wavetyper";
export const RELEASES = "https://github.com/mawiswiss/wavetyper/releases";
export const YEAR = 2026;
