/*
  # Add Public Read Access to CMS Content

  ## Summary
  This migration enables anonymous (public) users to read published content from the cms_content table.
  This is CRITICAL for allowing website visitors to see content changes made through the CMS.

  ## Changes Made

  1. **New RLS Policy for Anonymous Users**
     - Policy Name: "Anonymous users can read all content"
     - Table: cms_content
     - Operation: SELECT
     - Role: anon (anonymous/unauthenticated users)
     - Access: Read-only access to all published content
     
  2. **Security Notes**
     - Anonymous users can ONLY read (SELECT) content
     - Anonymous users CANNOT insert, update, or delete content
     - Authenticated CMS users retain full read/write access via existing policies
     - No sensitive data is exposed (cms_content only contains public-facing website content)

  ## Why This Is Needed

  Previously, the cms_content table had RLS enabled but NO policy allowing anonymous access.
  This meant:
  - Content saved by CMS admins was stored in the database correctly
  - But regular website visitors couldn't read it due to RLS blocking their queries
  - The useContentHydration hook would fail silently when trying to fetch content
  - Changes appeared to CMS admins (authenticated) but not to public visitors

  With this policy:
  - All website visitors can read published content using the Supabase anon key
  - Content changes made in CMS are immediately visible to everyone
  - The system works like a proper production-grade CMS

  ## Testing This Migration

  After applying, test with:
  1. Use Supabase REST API with anon key to query cms_content table
  2. Load website in incognito/private browser window
  3. Verify content saved via CMS displays correctly to unauthenticated users
  4. Verify authenticated CMS users can still edit content
*/

-- Drop the existing restrictive policy if it exists and create a proper public read policy
DO $$ 
BEGIN
  -- Drop existing overly restrictive authenticated-only read policy if it exists
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
    AND tablename = 'cms_content' 
    AND policyname = 'Authenticated CMS users can read content'
  ) THEN
    DROP POLICY "Authenticated CMS users can read content" ON cms_content;
  END IF;
END $$;

-- Create new policy allowing anonymous users to read all content
CREATE POLICY "Anonymous users can read all content"
  ON cms_content FOR SELECT
  TO anon
  USING (true);

-- Also ensure authenticated users can still read content
CREATE POLICY "Authenticated users can read all content"
  ON cms_content FOR SELECT
  TO authenticated
  USING (true);

-- Note: Write policies (INSERT, UPDATE, DELETE) remain restricted to authenticated users only
-- These existing policies ensure only logged-in CMS users can modify content:
-- - "Authenticated CMS users can insert content"
-- - "Authenticated CMS users can update content"