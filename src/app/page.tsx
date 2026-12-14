import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    // 모바일은 화면 전체를 쓰고, 넓은 화면에서는 와이어프레임처럼 둥근 테두리 안에 담는다.
    <div className="flex min-h-dvh justify-center sm:items-center sm:p-8">
      <main className="flex w-full flex-col gap-12 px-6 py-12 sm:min-h-176 sm:max-w-96 sm:rounded-4xl sm:border sm:border-slate-300 sm:bg-white/70 sm:shadow-lg">
        <Profile {...profile} />
        <LinkList links={links} />
      </main>
    </div>
  );
}
