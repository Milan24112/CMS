/*
  # Create Images Table

  ## Description
  Creates the images table to store metadata for all images used across the website.
  This table tracks image files stored in Supabase Storage with metadata like dimensions, alt text, etc.

  ## Tables Created
  1. `images`
    - `id` (uuid, primary key) - Unique identifier for each image
    - `filename` (text) - Original filename of the image
    - `storage_path` (text, unique) - Full path in Supabase Storage
    - `alt_text` (text) - Alternative text for accessibility and SEO
    - `category` (text) - Category of image (e.g., 'hero', 'project', 'service', 'general')
    - `width` (integer) - Image width in pixels
    - `height` (integer) - Image height in pixels
    - `file_size` (integer) - File size in bytes
    - `created_at` (timestamptz) - Timestamp when image was uploaded
    - `updated_at` (timestamptz) - Timestamp when metadata was last updated

  ## Security
  - Enable RLS on `images` table
  - Add policy for public read access to all images
  - Add policy for authenticated users to manage images (insert, update, delete)
*/

-- Create images table
CREATE TABLE IF NOT EXISTS images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  filename text NOT NULL,
  storage_path text UNIQUE NOT NULL,
  alt_text text DEFAULT '',
  category text DEFAULT 'general',
  width integer DEFAULT 0,
  height integer DEFAULT 0,
  file_size integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_images_category ON images(category);

-- Enable Row Level Security
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read images
CREATE POLICY "Public read access to images"
  ON images
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Policy: Authenticated users can insert images
CREATE POLICY "Authenticated users can insert images"
  ON images
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Authenticated users can update images
CREATE POLICY "Authenticated users can update images"
  ON images
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Authenticated users can delete images
CREATE POLICY "Authenticated users can delete images"
  ON images
  FOR DELETE
  TO authenticated
  USING (true);

-- Create trigger for updated_at
CREATE TRIGGER update_images_updated_at
  BEFORE UPDATE ON images
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();