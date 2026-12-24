import { useEffect, useState, type ComponentType } from "react";
import type { Line } from "./run";

export type ExportJob = {
  file: string;
  expected: string;
  title: string;
  lines: Line[];
  timestamps: boolean;
  speakers: string[];
};

export type ProFormat = { id: string; name: string };

export type RecorderProps = {
  /** The model for live text, which may be faster than the one files use. */
  model: { id: string; name: string } | null;
  /** A model to download that would keep live text closer to the speech. */
  faster: { id: string; name: string; size: number; progress: number | null } | null;
  onDownload: (id: string) => void;
  /** A language code, or "auto" to take the language of the first line. */
  language: string;
  /** While true, the recorder holds the engine and no file run may start. */
  onBusy: (busy: boolean) => void;
  /** Leaves the recorder for the file picker. */
  onChoose: () => void;
  /** The recording and its lines are in the history under this id. */
  onSaved: (id: number) => void;
};

export type ProModule = {
  /** Empty where Pro cannot be unlocked, such as on phones or in a build without the pro feature. */
  formats(): Promise<ProFormat[]>;
  /** Saves the export and returns its path, or opens the licence dialog when locked and returns null. */
  exportAs(format: string, job: ExportJob): Promise<string | null>;
  beforeUpdate(version: string): Promise<void>;
  /** Shown in the footer. It renders nothing where Pro is neither offered nor planned. */
  Licence: ComponentType;
  /** Shown in the header of About. `onOpen` runs before it opens the licence dialog. It renders nothing where `Licence` does not. */
  LicenceNote: ComponentType<{ onOpen: () => void }>;
  /** Mounted once, it shows Pro's own dialogs. */
  Dialogs: ComponentType<{ onOpenUrl: (url: string) => void }>;
  /** Shown on the drop zone. It renders nothing where recording is not offered. */
  RecordEntry: ComponentType<{ onOpen: () => void }>;
  /** Takes the place of the drop zone while it is open. */
  Recorder: ComponentType<RecorderProps>;
  /** Fills a window of its own, such as the floating bar of a recording, named by the window's label. */
  Floating: ComponentType<{ view: string }>;
};

const found = import.meta.env.MODE === "web" ? {} : import.meta.glob<ProModule>("../../pro/web/index.tsx", { import: "default" });
const load = Object.values(found)[0];

export const loadPro: Promise<ProModule | null> = load ? load().catch(() => null) : Promise.resolve(null);

let loaded: ProModule | null = null;
void loadPro.then((pro) => (loaded = pro));

export function usePro(): ProModule | null {
  const [pro, setPro] = useState(loaded);
  useEffect(() => {
    if (!pro) void loadPro.then(setPro);
  }, [pro]);
  return pro;
}

/** The Pro module fires this event on `window` when the licence changes. */
export const PRO_CHANGED = "wavetyper-pro";

export function useProFormats(): ProFormat[] {
  const [formats, setFormats] = useState<ProFormat[]>([]);
  useEffect(() => {
    let live = true;
    const load = () => {
      void loadPro
        .then((pro) => pro?.formats() ?? [])
        .then((list) => live && setFormats(list))
        .catch(() => {});
    };
    load();
    window.addEventListener(PRO_CHANGED, load);
    return () => {
      live = false;
      window.removeEventListener(PRO_CHANGED, load);
    };
  }, []);
  return formats;
}
