import { Poppins } from "next/font/google";
import { LoginForm } from "@/components/forms";
import { YearEndIntro } from "@/components/YearEndIntro";
import { getMemberNames } from "@/lib/members";

const title = Poppins({ weight: "400", subsets: ["latin"] });

export default function Home() {
  return (
    <main className="relative flex flex-1 bg-[#ff6b1f]">
      <h1 className="sr-only">Digital Channels Year-End Letters 2026</h1>
      <YearEndIntro className={title.className} />
      <LoginForm members={getMemberNames()} />
    </main>
  );
}
