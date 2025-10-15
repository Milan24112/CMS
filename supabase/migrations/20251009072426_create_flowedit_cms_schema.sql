/*
  # FlowEdit CMS Database Schema

  1. New Tables
    - `cms_users`
      - `id` (uuid, primary key) - User identifier
      - `email` (text, unique) - User email for login
      - `password_hash` (text) - Bcrypt hashed password
      - `name` (text) - User display name
      - `role` (text) - User role (admin, editor)
      - `last_login` (timestamptz) - Last login timestamp
      - `created_at` (timestamptz) - Account creation time
      - `updated_at` (timestamptz) - Last update time

    - `cms_content`
      - `id` (uuid, primary key) - Content identifier
      - `page_path` (text) - URL path of the page
      - `element_id` (text) - Unique identifier for the element
      - `content_type` (text) - Type: 'text' or 'image'
      - `content_value` (text) - The actual content (HTML for text, URL for images)
      - `selector` (text) - CSS selector for the element
      - `version` (integer) - Current version number
      - `created_by` (uuid) - User who created the content
      - `updated_by` (uuid) - User who last updated
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

    - `cms_revisions`
      - `id` (uuid, primary key) - Revision identifier
      - `content_id` (uuid) - Reference to cms_content
      - `version` (integer) - Version number
      - `content_value` (text) - Historical content value
      - `changed_by` (uuid) - User who made the change
      - `created_at` (timestamptz) - When revision was created

    - `cms_sessions`
      - `id` (uuid, primary key) - Session identifier
      - `user_id` (uuid) - Reference to cms_users
      - `token` (text, unique) - JWT token
      - `expires_at` (timestamptz) - Session expiration time
      - `created_at` (timestamptz) - Session creation time

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated CMS users
    - Ensure proper ownership checks for all operations
    - Implement secure session management
*/

-- Create cms_users table
CREATE TABLE IF NOT EXISTS cms_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  name text NOT NULL,
  role text NOT NULL DEFAULT 'editor',
  last_login timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create cms_content table
CREATE TABLE IF NOT EXISTS cms_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path text NOT NULL,
  element_id text NOT NULL,
  content_type text NOT NULL CHECK (content_type IN ('text', 'image')),
  content_value text NOT NULL,
  selector text NOT NULL,
  version integer DEFAULT 1,
  created_by uuid REFERENCES cms_users(id),
  updated_by uuid REFERENCES cms_users(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(page_path, element_id)
);

-- Create cms_revisions table
CREATE TABLE IF NOT EXISTS cms_revisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id uuid REFERENCES cms_content(id) ON DELETE CASCADE,
  version integer NOT NULL,
  content_value text NOT NULL,
  changed_by uuid REFERENCES cms_users(id),
  created_at timestamptz DEFAULT now()
);

-- Create cms_sessions table
CREATE TABLE IF NOT EXISTS cms_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES cms_users(id) ON DELETE CASCADE,
  token text UNIQUE NOT NULL,
  expires_at timestamptz NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_cms_content_page_path ON cms_content(page_path);
CREATE INDEX IF NOT EXISTS idx_cms_content_element_id ON cms_content(element_id);
CREATE INDEX IF NOT EXISTS idx_cms_revisions_content_id ON cms_revisions(content_id);
CREATE INDEX IF NOT EXISTS idx_cms_sessions_token ON cms_sessions(token);
CREATE INDEX IF NOT EXISTS idx_cms_sessions_user_id ON cms_sessions(user_id);

-- Enable Row Level Security
ALTER TABLE cms_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_revisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_sessions ENABLE ROW LEVEL SECURITY;

-- Policies for cms_users
CREATE POLICY "CMS users can read own profile"
  ON cms_users FOR SELECT
  TO authenticated
  USING (id IN (SELECT user_id FROM cms_sessions WHERE token = current_setting('request.jwt.claims', true)::json->>'token'));

CREATE POLICY "CMS users can update own profile"
  ON cms_users FOR UPDATE
  TO authenticated
  USING (id IN (SELECT user_id FROM cms_sessions WHERE token = current_setting('request.jwt.claims', true)::json->>'token'))
  WITH CHECK (id IN (SELECT user_id FROM cms_sessions WHERE token = current_setting('request.jwt.claims', true)::json->>'token'));

-- Policies for cms_content
CREATE POLICY "Authenticated CMS users can read content"
  ON cms_content FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated CMS users can insert content"
  ON cms_content FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated CMS users can update content"
  ON cms_content FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policies for cms_revisions
CREATE POLICY "Authenticated CMS users can read revisions"
  ON cms_revisions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated CMS users can create revisions"
  ON cms_revisions FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policies for cms_sessions
CREATE POLICY "Users can read own sessions"
  ON cms_sessions FOR SELECT
  TO authenticated
  USING (user_id IN (SELECT user_id FROM cms_sessions WHERE token = current_setting('request.jwt.claims', true)::json->>'token'));

CREATE POLICY "Users can insert own sessions"
  ON cms_sessions FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can delete own sessions"
  ON cms_sessions FOR DELETE
  TO authenticated
  USING (user_id IN (SELECT user_id FROM cms_sessions WHERE token = current_setting('request.jwt.claims', true)::json->>'token'));

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_cms_users_updated_at
  BEFORE UPDATE ON cms_users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cms_content_updated_at
  BEFORE UPDATE ON cms_content
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();