import "server-only";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * TEST-ONLY storage: letters are kept in data/letters.json on this computer.
 * This does NOT work once deployed (Vercel's disk is read-only / temporary).
 * Before going live, swap these two functions for a real database.
 */

export type Letters = {
  toSelf: string;
  toOther: string;
  updatedAt: string;
};

const FILE = path.join(process.cwd(), "data", "letters.json");

export async function getAllLetters(): Promise<Record<string, Letters>> {
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch {
    return {};
  }
}

export async function getLetters(memberId: string): Promise<Letters | undefined> {
  return (await getAllLetters())[memberId];
}

export async function saveLetters(
  memberId: string,
  letters: Omit<Letters, "updatedAt">,
): Promise<void> {
  const all = await getAllLetters();
  all[memberId] = { ...letters, updatedAt: new Date().toISOString() };
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(all, null, 2));
}
