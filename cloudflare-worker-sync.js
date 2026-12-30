/**
 * 可选：Cloudflare Worker 免费跨设备同步后端
 * 使用方法：
 * 1. 登录 Cloudflare Dashboard -> Workers & Pages -> 创建一个 KV 命名空间（例如 MEDSTAT_KV）
 * 2. 新建 Worker，粘贴本文件代码，在 Settings -> Bindings 中将 KV 绑定为变量名 `SYNC_KV`
 * 3. 部署后复制 Worker 网址（如 https://medstat-sync.xxx.workers.dev）
 * 4. 在刷题网站右上角「云同步 -> 自定义同步 API」填入该网址和任意房间口令即可多设备实时同步！
 */
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);
    const match = url.pathname.match(/^\/sync\/([^/]+)$/);
    if (!match) {
      return new Response(JSON.stringify({ ok: true, msg: "MedStats Sync Worker Ready" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const room = decodeURIComponent(match[1]).slice(0, 64);
    const key = `room:${room}`;

    if (request.method === "GET") {
      const val = await env.SYNC_KV.get(key);
      return new Response(val || "{}", {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (request.method === "PUT") {
      const body = await request.text();
      if (body.length > 512 * 1024) {
        return new Response(JSON.stringify({ error: "Payload too large" }), {
          status: 413,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      await env.SYNC_KV.put(key, body);
      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response("Method Not Allowed", { status: 405, headers: corsHeaders });
  },
};
