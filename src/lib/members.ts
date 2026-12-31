import "server-only";
import membersData from "../../data/members.json";

export type Member = {
  id: string;
  name: string;
  pin: string;
  writesTo: string;
};

const members = membersData as Member[];

export function getMembers(): Member[] {
  return members;
}

export function getMember(id: string): Member | undefined {
  return members.find((m) => m.id === id);
}

/** Names only — safe to send to the browser (no PINs, no pairings). */
export function getMemberNames(): { id: string; name: string }[] {
  return members
    .map(({ id, name }) => ({ id, name }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
