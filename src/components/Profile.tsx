import Image from "next/image";
import type { ProfileData } from "@/data/profile";

export default function Profile({ name, bio, photo }: ProfileData) {
  return (
    <header className="flex flex-col items-center text-center">
      {photo ? (
        <Image
          src={photo}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          preload
          className="size-28 rounded-full object-cover ring-6 ring-sky-500/15"
        />
      ) : (
        <div
          aria-hidden="true"
          className="grid size-28 place-items-center rounded-full bg-sky-600 text-5xl font-bold text-white ring-6 ring-sky-500/15"
        >
          {Array.from(name)[0]}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-slate-600">{bio}</p>
    </header>
  );
}
