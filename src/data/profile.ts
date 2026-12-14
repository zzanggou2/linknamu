export type LinkItem = {
  /** 클릭 수 집계 기준. 바꾸면 0부터 다시 집계된다. */
  id: string;
  title: string;
  url: string;
};

export type ProfileData = {
  name: string;
  bio: string;
  /** public/ 기준 경로 (예: "/profile.jpg") 또는 외부 이미지 URL. 없으면 이름 첫 글자를 표시한다. */
  photo?: string;
};

// TODO: 사진은 보여주기용 더미 값. 실제 내용으로 교체할 것.
export const profile: ProfileData = {
  name: "김성철",
  bio: "안전과장 요즘에는 AI 개발에 관심이 많아요",
  photo: "https://placehold.co/150x150/orange/white",
};

export const links: LinkItem[] = [
  { id: "github", title: "🐰 깃허브", url: "https://github.com/zzanggou2" },
  // TODO: 블로그 주소가 정해지면 교체할 것.
  { id: "blog", title: "✍️ 블로그", url: "https://미정" },
  { id: "email", title: "📫 이메일", url: "mailto:zzanggou2@gmail.com" },
];
