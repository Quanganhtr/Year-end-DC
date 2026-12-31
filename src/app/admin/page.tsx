import { Suspense } from "react";
import Link from "next/link";
import { LoginForm } from "@/components/forms";
import { AdminScreen, Brand } from "@/components/LetterScreen";
import { logout } from "@/app/actions";
import { getMember, getMembers } from "@/lib/members";
import { isAdmin } from "@/lib/session";
import { getAllLetters } from "@/lib/store";

export default function AdminPage() {
  return (
    <main className="flex flex-1 flex-col bg-[#ff6b1f]">
      <Suspense fallback={<p className="m-auto" role="status">Loading…</p>}>
        <AdminContent />
      </Suspense>
    </main>
  );
}

async function AdminContent() {
  if (!(await isAdmin())) return <LoginForm admin />;

  const members = getMembers();
  const letters = await getAllLetters();
  const done = members.filter((m) => letters[m.id]).length;

  return (
    <AdminScreen>
      <div className="mx-auto max-w-5xl px-6 py-8 sm:px-12 sm:py-14">
        <header className="flex items-center justify-between gap-4 pr-12 sm:pr-8 lg:pr-0">
          <div className="max-w-[60%]"><Brand /></div>
          <form action={logout}>
            <button className="cursor-pointer py-2 text-sm underline underline-offset-4">Log out</button>
          </form>
        </header>
        <div className="my-10 flex flex-wrap items-end justify-between gap-6 sm:mt-20">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Year-End Letters</h1>
            <p className="mt-3 text-lg">{done} of {members.length} members have sent their letters</p>
          </div>
          {done > 0 && (
            <Link href="/admin/show" className="flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-black hover:bg-orange-50 sm:w-auto">
              <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true"><path d="M1 1L13 8 1 15Z" /></svg>
              Start slideshow
            </Link>
          )}
        </div>
        <div className="grid grid-cols-[1fr_1fr_6rem] gap-3 border-b border-white/70 pb-4 text-sm">
          <span>From</span><span>To</span><span>Status</span>
        </div>
        <ul>
          {members.map((member) => {
            const pair = letters[member.id];
            const to = getMember(member.writesTo)?.name ?? "?";
            const summary = (
              <div className="grid grid-cols-[1fr_1fr_6rem] items-center gap-3 py-5 text-base wrap-anywhere sm:text-xl">
                <span className="font-semibold">{member.name}</span>
                <span>{to}</span>
                <span className="flex items-center justify-between text-sm">
                  {pair ? "Sent" : "Pending"}
                  {pair && <span aria-hidden="true" className="size-2.5 -translate-y-0.5 rotate-45 border-r-2 border-b-2 group-open:translate-y-0.5 group-open:rotate-225" />}
                </span>
              </div>
            );
            return (
              <li key={member.id} className="border-b border-dashed border-white/60">
                {pair ? (
                  <details className="group">
                    <summary className="cursor-pointer list-none hover:bg-white/10">{summary}</summary>
                    <div className="grid gap-6 pb-7 leading-relaxed wrap-anywhere md:grid-cols-2">
                      <div>
                        <h2 className="mb-2 font-semibold">To themselves</h2>
                        <p className="whitespace-pre-wrap">{pair.toSelf}</p>
                      </div>
                      <div>
                        <h2 className="mb-2 font-semibold">To {to}</h2>
                        <p className="whitespace-pre-wrap">{pair.toOther}</p>
                      </div>
                    </div>
                  </details>
                ) : summary}
              </li>
            );
          })}
        </ul>
      </div>
    </AdminScreen>
  );
}
