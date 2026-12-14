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
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-center font-semibold shadow-xs transition-colors hover:border-sky-500 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 active:bg-sky-100"
    >
      {title}
    </a>
  );
}
