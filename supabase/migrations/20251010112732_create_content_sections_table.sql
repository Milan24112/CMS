/*
  # Create Content Sections Table

  ## Description
  Creates the content_sections table to store different sections of content for each page.
  Each page can have multiple sections (hero, services, testimonials, etc.) with flexible JSON content.

  ## Tables Created
  1. `content_sections`
    - `id` (uuid, primary key) - Unique identifier for each content section
    - `page_id` (uuid, foreign key) - References the pages table
    - `section_name` (text) - Name of the section (e.g., 'hero', 'services', 'about')
    - `content_type` (text) - Type of content (e.g., 'text', 'html', 'json', 'image')
    - `content_data` (jsonb) - Flexible JSON storage for section content
    - `order_index` (integer) - Order of sections on the page
    - `is_published` (boolean) - Whether the section is visible on the website
    - `created_at` (timestamptz) - Timestamp when section was created
    - `updated_at` (timestamptz) - Timestamp when section was last updated

  ## Security
  - Enable RLS on `content_sections` table
  - Add policy for public read access to published sections
  - Add policy for authenticated users to manage sections (insert, update, delete)
*/

-- Create content_sections table
CREATE TABLE IF NOT EXISTS content_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  section_name text NOT NULL,
  content_type text DEFAULT 'json',
  content_data jsonb DEFAULT '{}'::jsonb,
  order_index integer DEFAULT 0,
  is_published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_content_sections_page_id ON content_sections(page_id);
CREATE INDEX IF NOT EXISTS idx_content_sections_order ON content_sections(page_id, order_index);

-- Enable Row Level Security
ALTER TABLE content_sections ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read published sections
CREATE POLICY "Public read access to published sections"
  ON content_sections
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- Policy: Authenticated users can insert sections
CREATE POLICY "Authenticated users can insert sections"
  ON content_sections
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Authenticated users can update sections
CREATE POLICY "Authenticated users can update sections"
  ON content_sections
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Authenticated users can delete sections
CREATE POLICY "Authenticated users can delete sections"
  ON content_sections
  FOR DELETE
  TO authenticated
  USING (true);

-- Create trigger for updated_at
CREATE TRIGGER update_content_sections_updated_at
  BEFORE UPDATE ON content_sections
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();