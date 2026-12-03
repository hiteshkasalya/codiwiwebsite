import { getDesktopRelease } from "@/lib/desktop-release";

export const dynamic = "force-dynamic";

export function GET() {
  const release = getDesktopRelease();
  return Response.json(release ? { version: release.version } : {}, {
    status: release ? 200 : 404,
    headers: { "Cache-Control": "no-store" },
  });
}
