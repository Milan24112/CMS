/*
  # Seed admin user account

  1. Data
    - Insert admin user with email: admin@emilbroers.nl
    - Password: wachtwoord123 (hashed with bcrypt)
    - Account created timestamp set to now

  2. Notes
    - Password hash generated using bcrypt with 10 salt rounds
    - Only inserts if user doesn't already exist (to avoid errors on re-run)
*/

-- Insert admin user only if they don't exist
INSERT INTO admin_users (email, password_hash, created_at)
VALUES ('admin@emilbroers.nl', '$2b$10$aHwo2TZEqyZeUk.DmbLruuuQLJzQddb1vBBPZXk7V2DgRo5X1bkSe', now())
ON CONFLICT (email) DO NOTHING;
