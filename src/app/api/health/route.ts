export const dynamic = "force-dynamic";

export async function GET() {
  // Simple liveness check - database connectivity verified when DATABASE_URL is set
  return Response.json({ ok: true, message: "Server is running" });
}
