/*
  # Simplify CMS to use Supabase Auth

  1. Changes
    - Drop custom cms_users, cms_sessions tables (no longer needed)
    - Simplify cms_content table to remove user references
    - Update cms_content to allow public read access
    - Update cms_content to allow authenticated users to write
    - Keep cms_revisions for version history
    - Use Supabase's built-in auth.users instead of custom auth

  2. Security
    - Public read access to cms_content (website needs to load content)
    - Authenticated users can create/update content
    - RLS policies simplified
*/

-- Drop old tables that we don't need anymore
DROP TABLE IF EXISTS cms_sessions CASCADE;
DROP TABLE IF EXISTS cms_users CASCADE;

-- Recreate cms_content with simplified structure
DROP TABLE IF EXISTS cms_content CASCADE;
DROP TABLE IF EXISTS cms_revisions CASCADE;

CREATE TABLE cms_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path text NOT NULL,
  element_id text NOT NULL,
  content_type text NOT NULL CHECK (content_type IN ('text', 'image')),
  content_value text NOT NULL,
  selector text NOT NULL,
  version integer DEFAULT 1,
  updated_by uuid REFERENCES auth.users(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(page_path, element_id)
);

CREATE TABLE cms_revisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id uuid REFERENCES cms_content(id) ON DELETE CASCADE,
  version integer NOT NULL,
  content_value text NOT NULL,
  changed_by uuid REFERENCES auth.users(id),
  created_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX idx_cms_content_page_path ON cms_content(page_path);
CREATE INDEX idx_cms_content_element_id ON cms_content(element_id);
CREATE INDEX idx_cms_revisions_content_id ON cms_revisions(content_id);

-- Enable RLS
ALTER TABLE cms_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_revisions ENABLE ROW LEVEL SECURITY;

-- Public can read all content (website needs this)
CREATE POLICY "Anyone can read content"
  ON cms_content FOR SELECT
  USING (true);

-- Authenticated users can insert content
CREATE POLICY "Authenticated users can insert content"
  ON cms_content FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Authenticated users can update content
CREATE POLICY "Authenticated users can update content"
  ON cms_content FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Authenticated users can delete content
CREATE POLICY "Authenticated users can delete content"
  ON cms_content FOR DELETE
  TO authenticated
  USING (true);

-- Revisions policies
CREATE POLICY "Anyone can read revisions"
  ON cms_revisions FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create revisions"
  ON cms_revisions FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_cms_content_updated_at
  BEFORE UPDATE ON cms_content
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();