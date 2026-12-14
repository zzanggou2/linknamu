"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, url }: LinkItem) {
  // 응답을 기다리지 않으므로 저장에 실패해도 링크 이동에는 영향이 없다.
  const trackClick = () => {
    navigator.sendBeacon(`/api/clicks/${id}`);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      onAuxClick={(event) => {
        // 가운데 버튼으로 새 탭을 여는 경우
        if (event.button === 1) trackClick();
      }}
      className="flex min-h-16 w-full items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-6 py-4 text-center font-semibold shadow-glass backdrop-blur-xl transition duration-200 ease-out hover:bg-white/65 hover:shadow-glass-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent active:bg-white/75 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0"
    >
      {title}
    </a>
  );
}
