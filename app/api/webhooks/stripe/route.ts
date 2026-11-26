export async function POST(req: Request) {
  const body = await req.text();
  const event = JSON.parse(body);
  switch (event.type) {
    case "checkout.session.completed":
      // grant access
      break;
  }
  return new Response("ok");
}
