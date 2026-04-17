i18n-ready

## 📁 Resume Storage & Auto-Cleanup Setup

This project uses **Supabase Storage** to handle resume uploads. To optimize storage usage and comply with data privacy (GDPR), we implement a temporary upload folder with an automated cleanup policy.

### 1\. Storage Configuration

1.  Go to the **Supabase Dashboard** -> **Storage**.
2.  Create a new bucket named cvs.
3.  Set the bucket to **Private** (Ensures only authorized users/AI can access files).
4.  Allowed file types: application/pdf.

### 2\. Database Extensions

To enable automated cleanup of orphaned files, you must enable the pg_cron extension. Run the following in the **SQL Editor**:

```sql
-- Enable the cron extension
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- Grant usage to the postgres user
GRANT USAGE ON SCHEMA cron TO postgres;
```

### 3\. Automated Cleanup Policy (Lifecycle)

We use a background job to delete files in the pending/ directory that are older than 24 hours. This prevents the storage from filling up with abandoned uploads. Run this in the **SQL Editor**:

```sql
SELECT cron.schedule(
  'clear-pending-uploads',
  '0 0 * * *',
  $$
  DELETE FROM storage.objects
  WHERE bucket_id = 'cvs'
  AND name LIKE '%/pending/%'
  AND created_at < NOW() - INTERVAL '1 day';
  $$
);
```

### 4\. Row Level Security (RLS) Policies

To ensure strict data isolation, users can only access files within their own {user_id} directory.

### Unified Access Policy
- **Operations:** SELECT, INSERT, DELETE
- **Target Roles:** authenticated
- **Definition**

```sql
(bucket_id = 'cvs'::text)
AND (auth.uid() = (storage.foldername(name))[1]::uuid)
```

### 5\. Implementation Workflow

Files are organized by User ID to ensure strict isolation:

- `cvs/{user_id}/pending/`: Temporary uploads (auto-deleted after 24h).
- `cvs/{user_id}/processed/`: Confirmed resumes.

> Note:
> Any file remaining in pending/ after 24 hours is automatically purged by the database cron job