/*
  # Optimize CMS Database Indexes

  1. Performance Improvements
    - Add compound index for faster content lookups by page_path and element_id
    - Improve query performance for content loading operations
    - Enhance session cleanup queries with better indexing

  2. Index Changes
    - Create compound index on cms_content (page_path, element_id) for fast lookups
    - Create index on cms_sessions (expires_at) for efficient cleanup
    - Create index on cms_content (updated_at) for recent content queries
*/

-- Create compound index for fast content lookups
CREATE INDEX IF NOT EXISTS idx_cms_content_page_element
  ON cms_content(page_path, element_id);

-- Create index for session expiry queries (helps with cleanup)
CREATE INDEX IF NOT EXISTS idx_cms_sessions_expires
  ON cms_sessions(expires_at);

-- Create index for recent content updates
CREATE INDEX IF NOT EXISTS idx_cms_content_updated
  ON cms_content(updated_at DESC);

-- Create index for content by creator
CREATE INDEX IF NOT EXISTS idx_cms_content_creator
  ON cms_content(created_by);
