"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { LetterFlight } from "./LetterFlight";
import { Brand, LetterScreen } from "./LetterScreen";
import { adminLogin, login, logout, submitLetters, type FormState } from "@/app/actions";

/**
 * Submit via onSubmit instead of <form action>, because React 19 resets a form
 * after an action runs — that would wipe the chosen name or a half-written letter.
 */
function submitWith(action: (formData: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => action(formData));
  };
}

function Message({ state }: { state: FormState }) {
  if (state.error) return <p className="rounded-lg bg-black/60 px-3 py-1 text-sm text-white" role="alert">{state.error}</p>;
  if (state.ok) return <p className="text-sm text-emerald-300" role="status">{state.ok}</p>;
  return null;
}

const row = "grid grid-cols-[min(30%,124px)_1fr] items-center gap-4 border-b border-dashed border-white/60 py-4 focus-within:border-solid focus-within:border-white";
const submit = "w-full shrink-0 cursor-pointer rounded-full bg-white py-4 font-semibold leading-6 text-black transition hover:bg-orange-50 disabled:cursor-default";

type LoginProps = { members: { id: string; name: string }[] } | { admin: true };

export function LoginForm(props: LoginProps) {
  const admin = "admin" in props;
  const [state, action, pending] = useActionState(admin ? adminLogin : login, {});
  return (
    <LetterScreen background="sun">
      <Brand />
      <form onSubmit={submitWith(action)} className="mt-4">
        <label className={row}>
          Username:
          {admin ? (
            <span>Admin</span>
          ) : (
            <select
              name="memberId"
              required
              defaultValue=""
              className="min-w-0 cursor-pointer appearance-none bg-transparent focus:outline-none"
            >
              <option value="" disabled className="text-black">Username</option>
              {props.members.map((m) => (
                <option key={m.id} value={m.id} className="text-black">{m.name}</option>
              ))}
            </select>
          )}
        </label>
        <label className={row}>
          Password:
          <input
            name="pin"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            required
            placeholder={admin ? "Admin PIN" : "6-digit PIN"}
            className="min-w-0 bg-transparent placeholder:text-white focus:outline-none"
          />
        </label>
        <div className="flex min-h-20 items-center">
          <Message state={state} />
        </div>
        <button disabled={pending} className={submit}>{pending ? "Logging in…" : "Log in"}</button>
      </form>
    </LetterScreen>
  );
}

export function LettersForm({
  senderName,
  recipientName,
  initial,
}: {
  senderName: string;
  recipientName: string;
  initial?: { toSelf: string; toOther: string };
}) {
  const [state, action, pending] = useActionState(submitLetters, {});
  const [flying, setFlying] = useState(false);
  const [step, setStep] = useState<"toSelf" | "toOther" | "confirm">("toSelf");
  const [letters, setLetters] = useState({
    toSelf: initial?.toSelf ?? "",
    toOther: initial?.toOther ?? "",
  });
  const self = step === "toSelf";
  const to = self ? "You" : recipientName;

  function advance(event: FormEvent<HTMLFormElement>) {
    if (step === "confirm") {
      setFlying(true);
      submitWith(action)(event);
      return;
    }
    event.preventDefault();
    if (letters[step].trim()) setStep(self ? "toOther" : "confirm");
  }

  if (flying || pending) {
    return (
      <LetterScreen background="sun">
        <p role="status" className={flying ? "sr-only" : "text-center"}>Sending…</p>
        {flying && <LetterFlight onFinish={() => setFlying(false)} />}
      </LetterScreen>
    );
  }

  return (
    <LetterScreen background={step === "toOther" ? "sun" : "arc"}>
      <details className="relative z-10 mb-4 w-fit">
        <summary className="cursor-pointer list-none" aria-label="Account menu" title="Account menu">
          <Brand />
        </summary>
        <div className="absolute top-full z-10 mt-2 grid rounded-xl bg-white p-2 text-base text-black shadow-lg">
          <form action={logout}>
            <button disabled={pending} className="w-full cursor-pointer rounded-lg px-4 py-2 hover:bg-orange-50">Log out</button>
          </form>
        </div>
      </details>
      {state.ok ? (
        <p role="status" className="border-b border-dashed border-white/60 py-4 motion-safe:animate-[letter-in_.4s_ease-out_both]">Thank you for writing. Both letters have been sent.</p>
      ) : (
        <form
          key={step}
          onSubmit={advance}
          className="flex h-[clamp(340px,calc(100dvh-136px),576px)] flex-col"
        >
          {step === "confirm" ? (
            <>
              <input type="hidden" name="toSelf" value={letters.toSelf} />
              <input type="hidden" name="toOther" value={letters.toOther} />
              <h1 className="py-4 text-2xl font-semibold text-balance" aria-live="polite">
                Ready to send both letters?
              </h1>
              <div className="mb-4 min-h-0 flex-1 overflow-y-auto border-y border-dashed border-white/60">
                {(["toSelf", "toOther"] as const).map((key) => (
                  <section key={key} className="py-4 first:border-b first:border-dashed first:border-white/60">
                    <h2 className="mb-2 font-semibold wrap-anywhere">
                      {key === "toSelf" ? "To yourself" : `To ${recipientName}`}
                    </h2>
                    <p className="whitespace-pre-wrap wrap-anywhere">{letters[key].trim()}</p>
                  </section>
                ))}
              </div>
              <Message state={state} />
            </>
          ) : (
            <>
              <p className={row}>From:<span className="break-words">{senderName}</span></p>
              <p className={row} aria-live="polite">To:<span className="break-words">{to}</span></p>
              <textarea
                name={step}
                aria-label={self ? "Message to yourself" : `Message to ${to}`}
                required
                maxLength={5000}
                value={letters[step]}
                onChange={(event) => setLetters({ ...letters, [step]: event.target.value })}
                placeholder="Write your letter here…"
                className="my-4 min-h-0 flex-1 resize-none bg-transparent placeholder:text-white focus:outline-none"
              />
            </>
          )}
          <div className="flex items-center gap-6">
            {!self && (
              <button
                type="button"
                disabled={pending}
                onClick={() => setStep(step === "confirm" ? "toOther" : "toSelf")}
                className="cursor-pointer py-4 pr-2 hover:underline disabled:opacity-60"
              >
                Back
              </button>
            )}
            <div className="min-w-0 flex-1">
              <button type="submit" className={submit} disabled={step !== "confirm" && !letters[step].trim()}>
                {step === "confirm" ? "Send" : self ? "Next" : "Review"}
              </button>
            </div>
          </div>
        </form>
      )}
    </LetterScreen>
  );
}
