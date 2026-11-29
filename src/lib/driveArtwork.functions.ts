import { createServerFn } from "@tanstack/react-start";
import type { FullArtworkItem } from "@/content/artworkCatalog";

/**
 * Private server-side Google Drive artwork loader.
 * - Never exposes Google Drive folder URLs or edit links to visitors.
 * - Reads artist subfolders & character sheets on the server using a read-only
 *   GOOGLE_DRIVE_API_KEY (kept private in Vercel Environment Variables), so your
 *   Drive folder stays staff-only while new or removed artwork updates live.
 */
const MAIN_DRIVE_FOLDER_ID = process.env["SG_DRIVE_MAIN_FOLDER_ID"] || "1MgOCP8wJidUXNhBpYysVdISm0j72DEXQ";
const CHARACTER_DRIVE_FOLDER_ID = process.env["SG_DRIVE_CHAR_FOLDER_ID"] || "18vAsN95LlolHpPkoX5d9i2zZ-fW9DUD-";

export const DRIVE_CHARACTER_SHEETS: FullArtworkItem[] = [
  { src: "https://lh3.googleusercontent.com/d/18e1Cf9WwIjmZsP09_EMA9WjAtABKCYuk=w1200", title: "Greta Muddle", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Greta Muddle — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/18JJv21aHT4gby9f7FdNTLbZihkGkN0bp=w1200", title: "Andularia", artist: "Stargame Studio", project: "Universal", former: false, alt: "Andularia — Universal" },
  { src: "https://lh3.googleusercontent.com/d/1uLE-OMFG3JEcCEDukT8E7sMuN4DV1QYE=w1200", title: "Oscar", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Oscar — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1ZuN52L5fNZKCBtcL-BcZxXshV8YMx9ro=w1200", title: "Alva", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Alva — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1O60kxsKyKlGPER9TDYb_OgCvk1bxKH7d=w1200", title: "Kilo", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Kilo — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1agLnwpfmstRUm0u0ODkfKI4hSHbLMTOO=w1200", title: "Chilly (Survivor)", artist: "Stargame Studio", project: "Savior", former: false, alt: "Chilly — Savior" },
  { src: "https://lh3.googleusercontent.com/d/1zrW4e22Cu5oZ1vQRghuUD5xZvKkzYC5v=w1200", title: "Timber (Entity)", artist: "Stargame Studio", project: "Savior", former: false, alt: "Timber — Savior" },
  { src: "https://lh3.googleusercontent.com/d/1-b3_t9s7EjKRrDfI6fdF2OgN3EmI3T-o=w1200", title: "Alli (Entity)", artist: "Stargame Studio", project: "Savior", former: false, alt: "Alli — Savior" },
  { src: "https://lh3.googleusercontent.com/d/1pcx_N9x77D3kJk6-UfmePSr4M7euhZbp=w1200", title: "Sile (Survivor 1)", artist: "Stargame Studio", project: "Savior", former: false, alt: "Sile — Savior" },
  { src: "https://lh3.googleusercontent.com/d/1uZwHEKWCVzooiC8rl9RJ_XxvTc1eIFXr=w1200", title: "Sile (Survivor 2)", artist: "Stargame Studio", project: "Savior", former: false, alt: "Sile — Savior" },
  { src: "https://lh3.googleusercontent.com/d/1Als-urnQsZnNmTY7v_Zmn8GIVlIUh4HQ=w1200", title: "Void Crystal (Entity)", artist: "Stargame Studio", project: "Savior", former: false, alt: "Void Crystal — Savior" },
  { src: "https://lh3.googleusercontent.com/d/1xDdURep9-hk-Vcyi04_PlvoAt3FLrpF9=w1200", title: "Yalu (Entity)", artist: "Stargame Studio", project: "Savior", former: false, alt: "Yalu — Savior" },
  { src: "https://lh3.googleusercontent.com/d/1VKlSHxteQqxQ0b8g0BvNUUgWrz0QLqKz=w1200", title: "Molly", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Molly — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1rTiEfjC7PjT6y1KG1oYfu8-68w1dPiuI=w1200", title: "Rosie Belle", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Rosie Belle — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1Cm0nNU7llK_VoJWcbw93EGmmY1EVvyyJ=w1200", title: "Hiro Musubikiki", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Hiro Musubikiki — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1N07_NHkFmjdqfvpx5dUwy1yQqq9ElJyL=w1200", title: "Keka", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Keka — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1jsQ-f4tLv7tgIL5RLoq6ThxcTM5zaNkP=w1200", title: "Linda", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Linda — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1-b8walMBwIBn3rOsbdZRr3l8R3DuivGM=w1200", title: "Rinaka", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Rinaka — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1DDzXNJWxZS5DYwp5jRAFkwFljqsB0y6J=w1200", title: "Zenit", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Zenit — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1W6rnMvRxWkhiEkEw1Tg6opr5OBf84QWX=w1200", title: "Byakko", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Byakko — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1GS8LGzdhW0cChuBYlJS21ILBH15pnXgh=w1200", title: "Aketa", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Aketa — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1z-3rzHMHviJ9CaLJ29dnjgPu7j3Kh70C=w1200", title: "Zarza", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Zarza — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/10RahaTnolMTuKB4pMd78mF7Du42Y-92J=w1200", title: "Anziza", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Anziza — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1G7qHgq3KA_gKwGsol0PzeDoFQTlT1_0I=w1200", title: "The Dreamer", artist: "Stargame Studio", project: "StarCity", former: false, alt: "The Dreamer — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1gMI6ojJRdivr-zQxLv3U0Mzr9kOEZDsW=w1200", title: "Elior", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Elior — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1rh04OQs7iKh69HKCKMj1gGKdpz70dmWc=w1200", title: "Elyria", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Elyria — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1sBIwquBEn42kuj2jVmbEHpEkkBKHrEL1=w1200", title: "Drayki", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Drayki — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1p-zgoHO-uNPbri0YXm1aGJg3UXVrfJuE=w1200", title: "Athanasia", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Athanasia — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1miTGCTizq-k9KiONcL0Ypr5uqygLIWzc=w1200", title: "WanLi", artist: "Stargame Studio", project: "StarCity", former: false, alt: "WanLi — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1XPItIbBUze1GXV5N6zfWjuJOKSNAjQFj=w1200", title: "Fin", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Fin — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/113VSuKE5YWEcYVnnBi52xEpqaTlnxQlf=w1200", title: "Zeshio", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Zeshio — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1NI1reZ626ig0ntmbTQDQNrfjQmk7O4-W=w1200", title: "Runa The Fox", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Runa The Fox — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1tR7qUnuGvCka51pLi9ENUjAgaLiF4jfW=w1200", title: "Akeru Doro", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Akeru Doro — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1SNY1ZGG6fZn-yWYufV6Vs-yaR1m0DoxM=w1200", title: "Yako", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Yako — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1Q5nP5UbQyUNxZAjYPaaY2gax7ag8b4B4=w1200", title: "Yalin", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Yalin — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1G1jFtMd4SBQdV7fRcn2u6gSUXznwxavV=w1200", title: "Mary", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Mary — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/14zm_WuW5gx-5DWDjk63dr09owkRX9xsc=w1200", title: "Yuna", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Yuna — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1A_UTuHCre7ue_s31ulH5LCcb83pNbv7i=w1200", title: "Fayerue", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Fayerue — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1FXbIoJbMdno4gHozH-tgMOYdVkBdHxDu=w1200", title: "Martin", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Martin — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1evWvQMnfHdFFfSOSrWtWu5sZgmDz3BML=w1200", title: "Violey", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Violey — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1SRg5c93w9nKUp_L2IrXTbFFjOSC9QEAo=w1200", title: "Flea", artist: "Stargame Studio", project: "StarCity", former: false, alt: "Flea — StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1chkhxHuwmOEYFS2ujtqe85_sqTP6eu_f=w1200", title: "Eunoia", artist: "Stargame Studio", project: "The Outbreak", former: false, alt: "Eunoia — The Outbreak" },
  { src: "https://lh3.googleusercontent.com/d/15NpO8cp85LQi9UhIcU1roixqb7cc72oA=w1200", title: "Shiva", artist: "Stargame Studio", project: "The Outbreak", former: false, alt: "Shiva — The Outbreak" },
  { src: "https://lh3.googleusercontent.com/d/1f76FAmTr8lC9ILMQsDgcl5dnbdhMMkI1=w1200", title: "Molira", artist: "Stargame Studio", project: "The Outbreak", former: false, alt: "Molira — The Outbreak" },
  { src: "https://lh3.googleusercontent.com/d/1tNawBectcUykJJwiqw7IujCVw_Ij4bCd=w1200", title: "Cyle", artist: "Stargame Studio", project: "The Outbreak", former: false, alt: "Cyle — The Outbreak" },
  { src: "https://lh3.googleusercontent.com/d/1z7QWjGuApE8AyEBnDjoa2K7F-DixIash=w1200", title: "The Puppeteer", artist: "Stargame Studio", project: "The Outbreak", former: false, alt: "The Puppeteer — The Outbreak" },
  { src: "https://lh3.googleusercontent.com/d/1A7iuRzhHXToJJECmy-wkWt3_ul1fkuuE=w1200", title: "Reiko", artist: "Stargame Studio", project: "The Outbreak", former: false, alt: "Reiko — The Outbreak" },
  { src: "https://lh3.googleusercontent.com/d/1bOt8LZCUER-qtVEABCpieyFTaAxNjc1L=w1200", title: "Julius", artist: "Stargame Studio", project: "The Outbreak", former: false, alt: "Julius — The Outbreak" },
  { src: "https://lh3.googleusercontent.com/d/1FcewNP5adwgPhtQk9zsrde8hecC2oAmf=w1200", title: "Shiir", artist: "Stargame Studio", project: "The Outbreak", former: false, alt: "Shiir — The Outbreak" },
  { src: "https://lh3.googleusercontent.com/d/17lr1iLk6_s_F56eJjDywiyS8KgrmdPY8=w1200", title: "Outbreak OC 1", artist: "Stargame Studio", project: "The Outbreak", former: false, alt: "Outbreak OC 1 — The Outbreak" },
  { src: "https://lh3.googleusercontent.com/d/1JTCEK2L0e2DTsi7mQR2HNnf5kDEdc2rs=w1200", title: "Shopkeeper", artist: "Stargame Studio", project: "Universal", former: false, alt: "Shopkeeper — Universal" },
  { src: "https://lh3.googleusercontent.com/d/105tM0-JBjOm0ilSpRmjnEsEYefwUm5wg=w1200", title: "Settings NPC", artist: "Stargame Studio", project: "Universal", former: false, alt: "Settings NPC — Universal" },
];

const EXCLUDED_FOLDERS = ["waste_artworks", "trash", "private", "do not publish"];
const FORMER_HINTS = ["cigerd", "polar", "cleona", "liyopy", "former", "alumni"];

function cleanArtistFromFolder(name: string): string {
  return (
    name
      .replace(/['’]s\s*(artworks?|models?|builds?|works?|designs?|blenderworks!?|tasks?)/gi, "")
      .replace(/\b(artworks?|models?|builds?|works?|designs?|blenderworks!?|tasks?)\b/gi, "")
      .replace(/\s*\/\s*$/g, "")
      .replace(/\s+/g, " ")
      .trim() || name
  );
}

export function detectGameSection(filename: string, fallback = "Studio Art"): string {
  const n = filename.replace(/\.[^.]+$/, "");
  if (/(^|[\s_-])(sc)($|[\s_-])|sc$/i.test(n) || /starcity/i.test(n)) return "StarCity";
  if (/(^|[\s_-])(to)($|[\s_-])/i.test(n) || /outbreak/i.test(n)) return "The Outbreak";
  if (/(entity|savior|survivor)/i.test(n)) return "Savior";
  if (/(^|[\s_-])(uni)($|[\s_-])|universal/i.test(n)) return "Universal";
  if (/starry/i.test(n)) return "Starry Simulator";
  if (/badge|gamepass/i.test(n)) return "Badges & Gamepasses";
  if (/wallpaper/i.test(n)) return "Wallpapers";
  if (/comic/i.test(n)) return "Comics";
  if (/icon|logo|banner/i.test(n)) return "Icons & Banners";
  return fallback;
}

function cleanPieceTitle(filename: string): string {
  return (
    filename
      .replace(/\.[^.]+$/, "")
      .replace(/^Copy of\s+/i, "")
      .replace(/^(SC|TO|UNI)[\s_-]+/i, "")
      .replace(/[\s_-]+(SC|TO|UNI)$/i, "")
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim() || "Untitled"
  );
}

interface DriveApiFile {
  id: string;
  name: string;
  mimeType: string;
}

/** Paginate through ALL items inside a Drive folder using Google Drive API v3 (unlimited files) */
async function listDriveFolderViaApi(folderId: string, apiKey: string): Promise<DriveApiFile[]> {
  const out: DriveApiFile[] = [];
  let pageToken = "";
  do {
    const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
    const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=nextPageToken,files(id,name,mimeType)&pageSize=1000${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ""}&key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url);
    if (!res.ok) break;
    const data = (await res.json()) as { files?: DriveApiFile[]; nextPageToken?: string };
    if (data.files) out.push(...data.files);
    pageToken = data.nextPageToken || "";
  } while (pageToken);
  return out;
}

/**
 * Server-only loader: fetches all artist artwork directly into your site's gallery
 * without ever exposing your Google Drive folder or edit links to visitors.
 */
export const getLiveDriveArtwork = createServerFn({ method: "GET" }).handler(async () => {
  const apiKey = process.env["GOOGLE_DRIVE_API_KEY"]?.trim();
  if (!apiKey) {
    return { items: [] as FullArtworkItem[], syncedAt: new Date().toISOString() };
  }

  const liveItems: FullArtworkItem[] = [];
  const seen = new Set<string>();

  const rootItems = await listDriveFolderViaApi(MAIN_DRIVE_FOLDER_ID, apiKey);
  const artistFolders = rootItems.filter(
    (f) => f.mimeType === "application/vnd.google-apps.folder" && !EXCLUDED_FOLDERS.some((ex) => f.name.toLowerCase().includes(ex)),
  );

  // Scan every artist folder in parallel with unlimited pagination
  const folderLists = await Promise.all(
    artistFolders.map(async (folder) => ({
      folder,
      files: await listDriveFolderViaApi(folder.id, apiKey),
    })),
  );

  for (const { folder, files } of folderLists) {
    const artist = cleanArtistFromFolder(folder.name);
    const former = FORMER_HINTS.some((h) => folder.name.toLowerCase().includes(h));
    for (const f of files) {
      if (!f.mimeType.startsWith("image/") || seen.has(f.id)) continue;
      seen.add(f.id);
      const project = detectGameSection(f.name, "Studio Art");
      const title = cleanPieceTitle(f.name);
      liveItems.push({
        src: `https://lh3.googleusercontent.com/d/${f.id}=w1200`,
        title,
        artist,
        project,
        former,
        alt: `${title} — ${artist}`,
      });
    }
  }

  // Scan Character Sheets folder live
  const charFiles = await listDriveFolderViaApi(CHARACTER_DRIVE_FOLDER_ID, apiKey);
  for (const c of charFiles) {
    if (!c.mimeType.startsWith("image/") || seen.has(c.id)) continue;
    seen.add(c.id);
    const project = detectGameSection(c.name, "Character Sheets");
    const title = cleanPieceTitle(c.name);
    liveItems.push({
      src: `https://lh3.googleusercontent.com/d/${c.id}=w1200`,
      title,
      artist: "Stargame Studio",
      project,
      former: false,
      alt: `${title} — ${project}`,
    });
  }

  return { items: liveItems, syncedAt: new Date().toISOString() };
});
