import { fetchServer, jsonReply } from "@/lib/planner";

type ServerStop = {
  id?: unknown;
  name?: unknown;
  town?: unknown;
  type?: unknown;
};

// Station and stop search for the planner fields. The stop list changes rarely, so Vercel's
// edge may keep an answer for a day; only id, name, town and type go to the browser.
export async function GET(request: Request) {
  const q = (new URL(request.url).searchParams.get("q") ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
  if (q.length < 2 || q.length > 60) {
    return jsonReply({ error: "bad request" }, 400, "no-store");
  }
  const result = await fetchServer(`/api/search/stops?q=${encodeURIComponent(q)}`);
  if ("error" in result) return result.error;
  const list = Array.isArray(result.data) ? (result.data as ServerStop[]) : [];
  const places = list
    .filter((s) => typeof s.id === "string" && typeof s.name === "string")
    .slice(0, 10)
    .map((s) => ({
      id: s.id,
      name: s.name,
      town: typeof s.town === "string" ? s.town : null,
      type: typeof s.type === "string" ? s.type : null,
    }));
  return jsonReply(places, 200, "public, max-age=300, s-maxage=86400");
}
