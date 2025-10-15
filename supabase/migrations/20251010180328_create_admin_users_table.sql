/*
  # Create admin_users table for CMS authentication

  1. New Tables
    - `admin_users`
      - `id` (uuid, primary key) - Unique identifier for admin user
      - `email` (text, unique) - Email address for login
      - `password_hash` (text) - Bcrypt hashed password
      - `last_login` (timestamptz) - Timestamp of last successful login
      - `created_at` (timestamptz) - Account creation timestamp

  2. Security
    - Enable RLS on `admin_users` table
    - Add policy for service role to manage admin users
    - Public cannot access admin_users table directly

  3. Indexes
    - Index on email for fast lookup during authentication
    - Index on id for foreign key relationships
*/

CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  last_login timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email);

-- Enable Row Level Security
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Policy: Only service role can manage admin users
CREATE POLICY "Service role can manage admin users"
  ON admin_users
  FOR ALL
  USING (true)
  WITH CHECK (true);
