export type LinkItem = {
  /** 클릭 수 집계 기준. 바꾸면 0부터 다시 집계된다. */
  id: string;
  title: string;
  url: string;
};

export type ProfileData = {
  name: string;
  bio: string;
  /** public/ 기준 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 표시한다. */
  photo?: string;
};

// TODO: 아래는 모두 보여주기용 더미 값. 실제 내용으로 교체할 것.
export const profile: ProfileData = {
  name: "김클로",
  bio: "안전 최고",
  photo: "/profile-dummy.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "Linkedin", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];
