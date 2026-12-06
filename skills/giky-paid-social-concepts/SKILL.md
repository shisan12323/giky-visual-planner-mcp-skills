---
name: giky-paid-social-concepts
description: "A media buyer needs backgrounds for an A/B test across two paid-social angles. Uses Giky API text-to-image with a live quote and an approval step."
---

# Paid social concept variants

Use this workflow when a user asks for the following outcome. A media buyer needs backgrounds for an A/B test across two paid-social angles.

**Service** [Giky API](https://gikyapi.com/) · [Model catalog](https://gikyapi.com/api/catalog) · [Hosted MCP setup](https://gikyapi.com/docs/mcp/)

## Inputs

Audience, placement, two test hypotheses, visual style and controlled variable. Work from the supplied brief and ask for any missing detail that affects the quote or the review.

## Workflow

1. Prepare the brief. Hold framing and product role constant. Generate separate hypotheses with space for copy that will be added after generation.
2. Use the Giky MCP endpoint `https://gikyapi.com/mcp`. Call `list_models` for the media kind and `get_model` for an available model with a `text-to-image` schema. The example candidate is `seedream-5-lite`. Read its current capabilities, required fields and exact price row. Supply only fields allowed by the live schema. The catalog and these discovery tools are public.
3. Return a plan and itemized USD and credit quote before any generation. Match operation, resolution, duration and all row conditions. Multiply second-based rates by duration and include any applicable per-input-image fee. If a price or setting is ambiguous, finish the plan and resolve the mismatch before quoting a runnable task.
4. Assemble the unsubmitted input and itemized quote for the selected model. Use the installed Giky API plugin for catalog reads. Only consider a later generation call after explicit approval of the exact model, input and prepaid charge, and only when the connected account is authorized. Follow https://gikyapi.com/docs/mcp/ and keep the approved settings and an idempotency key.
5. Return each variation against its hypothesis and identify the changed creative variable. Keep ad copy and claims outside the asset. For a quote-only request return the plan, live settings and quote. For a previously submitted task, review any results or errors supplied by the user.

## Example model input

```json
{
  "prompt": "Overhead arrangement of plain reusable bottles with a clean blue background and a clear upper third for approved text.",
  "aspect_ratio": "1:1",
  "resolution": "2K"
}
```

## Authentication, cost and limits

Generation uses prepaid credits. Use the current billing documentation and catalog for conversion and pricing. Account balance, current availability, model feature constraints, OAuth allowance and content review can affect execution. Direct REST integrations require a Giky API key. Keep credentials out of prompts and output. Save approved results promptly to user-controlled storage and leave external publishing to the user. See https://gikyapi.com/docs/mcp/ and https://gikyapi.com/docs/billing/.
