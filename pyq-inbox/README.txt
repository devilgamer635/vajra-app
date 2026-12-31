VAJRA OFFLINE PDF-TO-DATABASE MACHINE (ZERO API CALLS)
=====================================================

1. Name your PDFs as:  <yyyy>-<dd>-<mon>-<shift>.pdf
   Example:            2026-21-jan-s1.pdf
   Drop into:          pyq-inbox/jee-main/  (or jee-advanced, bitsat, tg-eapcet, mht-cet, viteee)

2. Check or clear old questions safely (clean slate before testing):
   npm run db:clear-pyq                              (preview counts only)
   npm run db:clear-pyq -- --exam=jee-main --confirm (clear JEE Main questions)

3. Dry-run preview + local KaTeX verification (zero DB writes):
   npm run ingest:pyq:dry

4. Upload live into VAJRA Supabase (questions + cropped diagrams):
   npm run ingest:pyq
