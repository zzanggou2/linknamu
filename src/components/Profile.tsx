import Image from "next/image";
import type { ProfileData } from "@/data/profile";

export default function Profile({ name, bio, photo }: ProfileData) {
  return (
    <header className="flex flex-col items-center text-center">
      {photo ? (
        <Image
          src={photo}
          alt={`${name} 프로필 사진`}
          width={128}
          height={128}
          preload
          // placehold.co는 SVG로 응답하는데, 이미지 최적화는 외부 SVG를 차단하므로 원본을 그대로 쓴다.
          unoptimized
          className="size-32 rounded-full border-4 border-white object-cover shadow-portrait"
        />
      ) : (
        <div
          aria-hidden="true"
          className="grid size-32 place-items-center rounded-full border-4 border-white bg-accent text-5xl font-bold text-white shadow-portrait"
        >
          {Array.from(name)[0]}
        </div>
      )}
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">{name}</h1>
      <p className="mt-3 leading-relaxed text-balance text-ink-soft">{bio}</p>
    </header>
  );
}
