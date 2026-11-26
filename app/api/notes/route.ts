declare function auth(): Promise<{ user: string } | null>;
declare const db: { insert: (table: unknown) => { values: (data: unknown) => Promise<void> } };
declare const notes: unknown;

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return new Response("Unauthorized", { status: 401 });
  const data = await req.json();
  await db.insert(notes).values(data);
  return Response.json({ ok: true });
}
