/*
  # Create Testimonials Table

  ## Description
  Creates the testimonials table to store customer reviews and testimonials.
  This replaces the hardcoded reviews with database-managed content.

  ## Tables Created
  1. `testimonials`
    - `id` (uuid, primary key) - Unique identifier for each testimonial
    - `name` (text) - Customer name
    - `rating` (integer) - Rating from 1 to 5 stars
    - `comment` (text) - The testimonial text/review
    - `project_type` (text) - Type of project (e.g., 'Renovatie', 'CV Installatie', 'Dakwerk')
    - `is_published` (boolean) - Whether the testimonial is visible on the website
    - `created_at` (timestamptz) - Timestamp when testimonial was created
    - `updated_at` (timestamptz) - Timestamp when testimonial was last updated

  ## Security
  - Enable RLS on `testimonials` table
  - Add policy for public read access to published testimonials
  - Add policy for authenticated users to manage testimonials (insert, update, delete)
*/

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  rating integer NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL,
  project_type text DEFAULT 'Algemeen',
  is_published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_testimonials_published ON testimonials(is_published);

-- Enable Row Level Security
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read published testimonials
CREATE POLICY "Public read access to published testimonials"
  ON testimonials
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- Policy: Authenticated users can insert testimonials
CREATE POLICY "Authenticated users can insert testimonials"
  ON testimonials
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Authenticated users can update testimonials
CREATE POLICY "Authenticated users can update testimonials"
  ON testimonials
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Authenticated users can delete testimonials
CREATE POLICY "Authenticated users can delete testimonials"
  ON testimonials
  FOR DELETE
  TO authenticated
  USING (true);

-- Create trigger for updated_at
CREATE TRIGGER update_testimonials_updated_at
  BEFORE UPDATE ON testimonials
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();