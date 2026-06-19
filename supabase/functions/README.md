# Supabase Edge Functions

Deno-based Edge Functions that hold server-side secrets (notably
`ANTHROPIC_API_KEY`) and verify the caller's Supabase JWT before responding.
**No secret key is ever shipped in the mobile bundle.**

| Function                   | Phase | Purpose                                                         |
| -------------------------- | ----- | --------------------------------------------------------------- |
| `analyze-meal-photo`       | 5     | Calls Claude vision on a meal photo, returns structured items.  |
| `lookup-barcode`           | 4     | Proxies/caches Open Food Facts product lookups.                 |
| `coach-chat`               | 7     | Streaming nutrition coach, contextualised with profile/journal. |
| `generate-recommendations` | 8     | Suggests meals for the remaining daily calories/macros.         |

## Secrets (server-side only)

```bash
supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
```

Each directory will contain an `index.ts` entrypoint, implemented in its phase.
