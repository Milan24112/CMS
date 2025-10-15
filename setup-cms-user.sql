-- Setup initial CMS user for FlowEdit
-- Run this script to create your first admin user
-- Replace the email and password with your desired credentials

-- Example: Create admin user
-- Password: admin123 (this is hashed using bcrypt)
-- Email: admin@example.com

INSERT INTO cms_users (email, password_hash, name, role)
VALUES (
  'admin@example.com',
  '$2a$10$YourBcryptHashHere',
  'Admin User',
  'admin'
)
ON CONFLICT (email) DO NOTHING;

-- To generate a password hash, you can use the edge function endpoint:
-- POST to /cms-auth/register with:
-- {
--   "email": "admin@example.com",
--   "password": "your-secure-password",
--   "name": "Admin User"
-- }

-- Or use an online bcrypt generator to hash your password
-- and replace the password_hash value above
