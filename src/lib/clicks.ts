import { getDb } from "@/lib/mongodb";

type ClickDoc = {
  /** src/data/profile.ts의 링크 id */
  _id: string;
  count: number;
  lastClickedAt: Date;
};

export async function recordClick(linkId: string): Promise<void> {
  await getDb()
    .collection<ClickDoc>("clicks")
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
}
