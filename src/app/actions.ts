"use server";

import { redirect } from "next/navigation";
import { getMember } from "@/lib/members";
import { saveLetters } from "@/lib/store";
import {
  clearSessions,
  getMemberSession,
  isAdmin,
  setAdminSession,
  setMemberSession,
} from "@/lib/session";

export type FormState = { error?: string; ok?: string };

const MAX_LETTER_LENGTH = 5000;

export async function login(_: FormState, formData: FormData): Promise<FormState> {
  const id = String(formData.get("memberId") ?? "");
  const pin = String(formData.get("pin") ?? "").trim();
  const member = getMember(id);
  if (!member || member.pin !== pin) {
    return { error: "That name and PIN don't match. Try again." };
  }
  await setMemberSession(member.id);
  redirect("/write");
}

export async function submitLetters(_: FormState, formData: FormData): Promise<FormState> {
  const memberId = await getMemberSession();
  if (!memberId || !getMember(memberId)) redirect("/");

  const toSelf = String(formData.get("toSelf") ?? "").trim();
  const toOther = String(formData.get("toOther") ?? "").trim();
  if (!toSelf || !toOther) {
    return { error: "Please write both letters before saving." };
  }
  if (toSelf.length > MAX_LETTER_LENGTH || toOther.length > MAX_LETTER_LENGTH) {
    return { error: `Each letter can be at most ${MAX_LETTER_LENGTH} characters.` };
  }
  await saveLetters(memberId, { toSelf, toOther });
  return { ok: "Saved! You can come back and edit anytime before the party." };
}

export async function adminLogin(_: FormState, formData: FormData): Promise<FormState> {
  const pin = String(formData.get("pin") ?? "").trim();
  const adminPin = process.env.ADMIN_PIN;
  if (!adminPin || pin !== adminPin) {
    return { error: "Wrong admin PIN." };
  }
  await setAdminSession();
  redirect("/admin");
}

export async function logout() {
  const wasAdmin = await isAdmin();
  await clearSessions();
  redirect(wasAdmin ? "/admin" : "/");
}
