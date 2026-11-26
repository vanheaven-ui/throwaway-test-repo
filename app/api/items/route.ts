// db and items are provided elsewhere in a real app
declare const db: { insert: (table: unknown) => { values: (data: unknown) => Promise<void> } };
declare const items: unknown;

export async function POST(req: Request) {
  const data = await req.json();
  await db.insert(items).values(data);
  return Response.json({ ok: true });
}