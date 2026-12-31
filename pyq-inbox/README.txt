VAJRA OFFLINE PDF-TO-DATABASE MACHINE (ZERO API CALLS)
=====================================================

1. Drop any solved exam PDF(s) into the matching exam folder:
   - pyq-inbox/jee-main/
   - pyq-inbox/jee-advanced/
   - pyq-inbox/bitsat/
   - pyq-inbox/tg-eapcet/
   - pyq-inbox/mht-cet/
   - pyq-inbox/viteee/

2. Preview parsed questions, chapters, answer keys & diagrams (no DB writes):
   npm run ingest:pyq:dry

3. Upload directly to VAJRA Supabase (questions + pyq-diagrams storage):
   npm run ingest:pyq

   Optional flags:
   --keep    Keep PDFs in the exam folder instead of moving to _processed/
   --force   Re-upload even if a similar question exists in the same shift
