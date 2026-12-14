import { links } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

export async function POST(
  _request: Request,
  { params }: RouteContext<"/api/clicks/[id]">,
) {
  const { id } = await params;

  if (!links.some((link) => link.id === id)) {
    return Response.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  try {
    await recordClick(id);
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }

  return new Response(null, { status: 204 });
}
