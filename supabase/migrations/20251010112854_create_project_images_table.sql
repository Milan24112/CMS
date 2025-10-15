/*
  # Create Project Images Table

  ## Description
  Creates the project_images junction table to link projects with their images.
  This allows multiple images per project with ordering and cover image designation.

  ## Tables Created
  1. `project_images`
    - `id` (uuid, primary key) - Unique identifier for each project-image relationship
    - `project_id` (uuid, foreign key) - References the projects table
    - `image_id` (uuid, foreign key) - References the images table
    - `is_cover` (boolean) - Whether this is the cover/main image for the project
    - `order_index` (integer) - Order of images in project gallery
    - `created_at` (timestamptz) - Timestamp when relationship was created

  ## Security
  - Enable RLS on `project_images` table
  - Add policy for public read access to project images
  - Add policy for authenticated users to manage project images (insert, update, delete)
*/

-- Create project_images table
CREATE TABLE IF NOT EXISTS project_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  image_id uuid NOT NULL REFERENCES images(id) ON DELETE CASCADE,
  is_cover boolean DEFAULT false,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_project_images_project ON project_images(project_id);
CREATE INDEX IF NOT EXISTS idx_project_images_image ON project_images(image_id);
CREATE INDEX IF NOT EXISTS idx_project_images_order ON project_images(project_id, order_index);

-- Ensure unique project-image combinations
CREATE UNIQUE INDEX IF NOT EXISTS idx_project_images_unique ON project_images(project_id, image_id);

-- Enable Row Level Security
ALTER TABLE project_images ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read project images
CREATE POLICY "Public read access to project images"
  ON project_images
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Policy: Authenticated users can insert project images
CREATE POLICY "Authenticated users can insert project images"
  ON project_images
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Authenticated users can update project images
CREATE POLICY "Authenticated users can update project images"
  ON project_images
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Authenticated users can delete project images
CREATE POLICY "Authenticated users can delete project images"
  ON project_images
  FOR DELETE
  TO authenticated
  USING (true);