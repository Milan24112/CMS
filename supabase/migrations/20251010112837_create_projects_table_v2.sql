/*
  # Create Projects Table

  ## Description
  Creates the projects table to store completed projects/portfolio items.
  This replaces hardcoded project data with database-managed content.

  ## Tables Created
  1. `projects`
    - `id` (uuid, primary key) - Unique identifier for each project
    - `title` (text) - Project title
    - `description` (text) - Detailed project description
    - `category` (text) - Project category (e.g., 'Renovatie', 'CV Installatie', 'Dakwerk')
    - `location` (text) - Project location (city/area)
    - `completion_date` (date) - When the project was completed
    - `is_featured` (boolean) - Whether to feature this project on homepage
    - `is_published` (boolean) - Whether the project is visible on the website
    - `created_at` (timestamptz) - Timestamp when project was created
    - `updated_at` (timestamptz) - Timestamp when project was last updated

  ## Security
  - Enable RLS on `projects` table
  - Add policy for public read access to published projects
  - Add policy for authenticated users to manage projects (insert, update, delete)
*/

-- Drop table if exists to start fresh
DROP TABLE IF EXISTS projects CASCADE;

-- Create projects table
CREATE TABLE projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  category text DEFAULT 'Algemeen',
  location text DEFAULT '',
  completion_date date DEFAULT CURRENT_DATE,
  is_featured boolean DEFAULT false,
  is_published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for faster queries
CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_projects_featured ON projects(is_featured);
CREATE INDEX idx_projects_published ON projects(is_published);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read published projects
CREATE POLICY "Public read access to published projects"
  ON projects
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- Policy: Authenticated users can insert projects
CREATE POLICY "Authenticated users can insert projects"
  ON projects
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Authenticated users can update projects
CREATE POLICY "Authenticated users can update projects"
  ON projects
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Authenticated users can delete projects
CREATE POLICY "Authenticated users can delete projects"
  ON projects
  FOR DELETE
  TO authenticated
  USING (true);

-- Create trigger for updated_at
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();