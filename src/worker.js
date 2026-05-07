function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function getEnv(env, key, fallback) {
  return env?.[key] || fallback;
}

function authorized(request, env) {
  return request.headers.get("authorization") === `Bearer ${getEnv(env, "LOCAL_API_KEY", "local-dev-key")}`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const baseUrl = getEnv(env, "TKEN_BASE_URL", "https://www.tken.shop/v1").replace(/\/$/, "");
    const upstreamKey = getEnv(env, "TKEN_API_KEY", "");
    const lowCostModel = getEnv(env, "LOW_COST_MODEL", "free-model");
    const premiumModel = getEnv(env, "PREMIUM_MODEL", "premium-gpt");
    const demoMode = getEnv(env, "DEMO_MODE", "true") !== "false" || !upstreamKey || upstreamKey === "your_tken_api_key";

    if (url.pathname === "/health") {
      return json({
        ok: true,
        service: "tken-cloudflare-worker-ai-proxy",
        upstream: baseUrl,
        demoMode,
        routes: [lowCostModel, premiumModel],
      });
    }

    if (!authorized(request, env)) {
      return json({ error: { message: "Missing or invalid local API key." } }, 401);
    }

    if (request.method === "GET" && url.pathname === "/v1/models") {
      return json({
        object: "list",
        data: [
          { id: lowCostModel, object: "model", owned_by: "tken" },
          { id: premiumModel, object: "model", owned_by: "tken" },
        ],
      });
    }

    if (request.method === "POST" && url.pathname === "/v1/chat/completions") {
      const payload = await request.json();
      const model = payload.model || lowCostModel;

      if (demoMode) {
        return json({
          id: "demo-chatcmpl",
          object: "chat.completion",
          model,
          choices: [
            { index: 0, message: { role: "assistant", content: `Demo response from ${model}.` }, finish_reason: "stop" },
          ],
        });
      }

      return fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          authorization: `Bearer ${upstreamKey}`,
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
      });
    }

    return json({ error: { message: "Not found." } }, 404);
  },
};
