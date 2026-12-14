import { fetchServer, jsonReply, planQuery } from "@/lib/planner";

// Journey planner for /plannen and /en/plan. Live data, so never cached.
export async function GET(request: Request) {
  const query = planQuery(new URL(request.url).searchParams);
  if (!query) return jsonReply({ error: "bad request" }, 400, "no-store");
  const result = await fetchServer(`/api/plan?${query}`);
  if ("error" in result) return result.error;
  return jsonReply(result.data, 200, "no-store");
}
