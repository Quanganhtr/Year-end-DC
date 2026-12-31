import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Slideshow, type Slide } from "@/components/Slideshow";
import { getMember, getMembers } from "@/lib/members";
import { isAdmin } from "@/lib/session";
import { getAllLetters } from "@/lib/store";

export default function ShowPage() {
  return (
    <main className="flex-1 bg-[#ff6b1f]">
      <Suspense fallback={null}>
        <ShowContent />
      </Suspense>
    </main>
  );
}

async function ShowContent() {
  if (!(await isAdmin())) redirect("/admin");

  const letters = await getAllLetters();
  const toOther: Slide[] = [];
  const toSelf: Slide[] = [];
  for (const m of getMembers()) {
    const l = letters[m.id];
    if (!l) continue;
    toOther.push({ kind: "toOther", to: getMember(m.writesTo)?.name ?? "?", text: l.toOther });
    toSelf.push({ kind: "toSelf", to: m.name, text: l.toSelf });
  }

  return <Slideshow slides={[...toOther, ...toSelf]} />;
}
