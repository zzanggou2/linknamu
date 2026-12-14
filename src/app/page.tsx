import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex min-h-dvh justify-center sm:items-center">
      <main className="flex w-full max-w-md flex-col gap-12 px-7 pt-20 pb-16 sm:px-6 sm:py-16">
        <Profile {...profile} />
        <LinkList links={links} />
      </main>
    </div>
  );
}
