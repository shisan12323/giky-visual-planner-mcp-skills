import { fileURLToPath } from "node:url";

import { serve } from "@hono/node-server";
import { createMcpHonoApp } from "@modelcontextprotocol/hono";
import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import { loadSkills } from "@modelcontextprotocol/server/ext/skills/node";
import { serveStdio } from "@modelcontextprotocol/server/stdio";

const args = process.argv.slice(2);
const useHttp = args[0] === "--http";
const port = useHttp ? Number(args[1] ?? "4174") : null;
if (
    (!useHttp && args.length) ||
    (useHttp && (args.length > 2 || !Number.isInteger(port) || port < 0 || port > 65535))
) {
    console.error("Usage: node server.mjs [--http [port]]");
    process.exit(64);
}

const root = fileURLToPath(new URL("./skills/", import.meta.url));
const catalog = await loadSkills(root, {strict: true, prefix: "giky-visual-planner"});
if (catalog.entries.length !== 20) {
    throw new Error("Expected exactly 20 published Visual Planner skills.");
}

function buildServer() {
    const server = new McpServer({name: "giky-visual-planner-skills", version: "0.1.0"});
    catalog.attach(server);
    return server;
}

if (useHttp) {
    const host = "127.0.0.1";
    const handler = createMcpHandler(buildServer, {legacy: "stateless"});
    const app = createMcpHonoApp({host});
    app.all("/mcp", (context) => handler.fetch(context.req.raw, {
        parsedBody: context.get("parsedBody")
    }));
    serve({fetch: app.fetch, hostname: host, port}, (address) => {
        console.error(`Local MCP endpoint: http://${host}:${address.port}/mcp`);
    });
} else {
    await serveStdio(buildServer);
}
