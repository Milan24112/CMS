/*
  # Create Pages Table

  ## Description
  Creates the main pages table to store website pages like Homepage, About Us, Contact, etc.
  This table holds the core page information including SEO metadata.

  ## Tables Created
  1. `pages`
    - `id` (uuid, primary key) - Unique identifier for each page
    - `slug` (text, unique) - URL-friendly identifier (e.g., 'home', 'about-us', 'contact')
    - `title` (text) - Page title for display and SEO
    - `meta_description` (text) - SEO meta description
    - `created_at` (timestamptz) - Timestamp when page was created
    - `updated_at` (timestamptz) - Timestamp when page was last updated

  ## Security
  - Enable RLS on `pages` table
  - Add policy for public read access to all pages
  - Add policy for authenticated users to manage pages (insert, update, delete)
*/

-- Create pages table
CREATE TABLE IF NOT EXISTS pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  meta_description text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read pages
CREATE POLICY "Public read access to pages"
  ON pages
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Policy: Authenticated users can insert pages
CREATE POLICY "Authenticated users can insert pages"
  ON pages
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Authenticated users can update pages
CREATE POLICY "Authenticated users can update pages"
  ON pages
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Authenticated users can delete pages
CREATE POLICY "Authenticated users can delete pages"
  ON pages
  FOR DELETE
  TO authenticated
  USING (true);

-- Create trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_pages_updated_at
  BEFORE UPDATE ON pages
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();