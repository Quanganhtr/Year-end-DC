import { Suspense } from "react";
import { redirect } from "next/navigation";
import { LettersForm } from "@/components/forms";
import { getMember } from "@/lib/members";
import { getMemberSession } from "@/lib/session";
import { getLetters } from "@/lib/store";

export default function WritePage() {
  return (
    <main className="flex flex-1 bg-[#ff6b1f]">
      <Suspense fallback={<p className="m-auto" role="status">Loading…</p>}>
        <WriteContent />
      </Suspense>
    </main>
  );
}

async function WriteContent() {
  const memberId = await getMemberSession();
  const member = memberId ? getMember(memberId) : undefined;
  if (!member) redirect("/");

  const recipient = getMember(member.writesTo);
  const existing = await getLetters(member.id);

  return (
    <LettersForm
      senderName={member.name}
      recipientName={recipient?.name ?? "your teammate"}
      initial={existing}
    />
  );
}
