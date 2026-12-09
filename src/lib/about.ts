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
// Base64, so the address never sits in Lite's script as plain text.
export const FEEDBACK = () => atob("aGVsbG9Ad2F2ZXR5cGVyLmNvbQ==");
export const feedbackMail = (version: string) =>
  `mailto:${FEEDBACK()}?subject=${encodeURIComponent(`wavetyper${version ? ` ${version}` : ""}: feedback`)}`;
export const YEAR = 2026;
