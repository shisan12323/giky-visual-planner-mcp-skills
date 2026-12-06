---
name: giky-product-launch-reveal
description: "A launch lead needs a stylized teaser before the final product footage is ready. Uses Giky API text-to-video with a live quote and an approval step."
---

# Product launch teaser

Use this workflow when a user asks for the following outcome. A launch lead needs a stylized teaser before the final product footage is ready.

**Service** [Giky API](https://gikyapi.com/) · [Model catalog](https://gikyapi.com/api/catalog) · [Hosted MCP setup](https://gikyapi.com/docs/mcp/)

## Inputs

Approved teaser theme, objects allowed in silhouette, runtime and disclosure rules. Work from the supplied brief and ask for any missing detail that affects the quote or the review.

## Workflow

1. Prepare the brief. Create a single reveal beat using lighting and abstract silhouettes. Reserve exact product footage for assets that come from the team.
2. Use the Giky MCP endpoint `https://gikyapi.com/mcp`. Call `list_models` for the media kind and `get_model` for an available model with a `text-to-video` schema. The example candidate is `kling-4-0`. Read its current capabilities, required fields and exact price row. Supply only fields allowed by the live schema. The catalog and these discovery tools are public.
3. Return a plan and itemized USD and credit quote before any generation. Match operation, resolution, duration and all row conditions. Multiply second-based rates by duration and include any applicable per-input-image fee. If a price or setting is ambiguous, finish the plan and resolve the mismatch before quoting a runnable task.
4. Assemble the unsubmitted input and itemized quote for the selected model. Use the installed Giky API plugin for catalog reads. Only consider a later generation call after explicit approval of the exact model, input and prepaid charge, and only when the connected account is authorized. Follow https://gikyapi.com/docs/mcp/ and keep the approved settings and an idempotency key.
5. Return a teaser clip candidate and timing notes for the final logo and copy overlays. For a quote-only request return the plan, live settings and quote. For a previously submitted task, review any results or errors supplied by the user.

## Example model input

```json
{
  "prompt": "An abstract unbranded rounded silhouette behind paper diffusion, slowly revealed by a moving band of soft light. Locked-off camera.",
  "aspect_ratio": "16:9",
  "resolution": "720p",
  "duration_seconds": 5
}
```

## Authentication, cost and limits

Generation uses prepaid credits. Use the current billing documentation and catalog for conversion and pricing. Account balance, current availability, model feature constraints, OAuth allowance and content review can affect execution. Direct REST integrations require a Giky API key. Keep credentials out of prompts and output. Save approved results promptly to user-controlled storage and leave external publishing to the user. See https://gikyapi.com/docs/mcp/ and https://gikyapi.com/docs/billing/.
