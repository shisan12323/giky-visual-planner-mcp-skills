# Giky API Visual Planner for Skills over MCP

Browse and retrieve 20 [Giky API](https://gikyapi.com/) visual planning skills from one local MCP server. The catalog covers product photos, marketplace campaigns, explainer videos and storyboards. These are planning instructions you can review and approve before use.

## Run locally

Download the publisher release or clone its tagged source. Use Node.js 20 or later.

```sh
npm ci --omit=dev --ignore-scripts
node server.mjs
```

Use that same command in the MCP settings of a host that supports the Skills extension. Set an absolute path so the host can start from any working directory.

```json
{
  "mcpServers": {
    "giky-visual-planner": {
      "command": "node",
      "args": ["/absolute/path/to/giky-visual-planner-mcp-skills/server.mjs"]
    }
  }
}
```

For a loopback HTTP client, start `node server.mjs --http 4174` and connect to `http://127.0.0.1:4174/mcp`. The process binds to IPv4 loopback. It needs no API key and makes no Giky requests. A compatible host controls approval and activation.

## Sample planning task

Select `giky-sku-lifestyle` for a fictional kitchen product. Give the host a synthetic product brief and ask it to list suitable shot concepts, input files and review decisions. Review that plan before making any separate media request.

For a narrated explainer, the `giky-b2b-explainer-motion` skill also ships an [edit review checklist](skills/giky-b2b-explainer-motion/references/edit-review.md) that a client can retrieve as a supporting file.

The server supplies text and per-file digests. It performs no model inference, media generation or billable action. Pricing, credentials and model availability for any later API use are documented at [Giky API](https://gikyapi.com/docs/).

## Verify the package

Run `npm ci --ignore-scripts` and then `npm run verify`. The verifier connects with the official MCP SDK and checks each Skill's length, SHA-256, frontmatter and manifest readability against the published source catalog. The recorded release workflow also tests the local HTTP transport. The unit of distribution is this one server containing the 20 original instructions.

The Skill files match [the first-party Visual Planner source](https://github.com/shisan12323/giky-api-claude-code/tree/1efedd965dc7fd7d8828892a42f85a3c856f07d9/plugins/giky-api/skills). The source commit and file hashes are recorded in `skill-provenance.json`. The publisher has not declared a public license for the included instructions.
