/*
  # Create users table for sign-up functionality

  1. New Tables
    - `users`
      - `id` (uuid, primary key)
      - `first_name` (text)
      - `last_name` (text)
      - `date_of_birth` (date)
      - `email` (text, unique)
      - `phone` (text)
      - `address` (text)
      - `city` (text)
      - `zip_code` (text)
      - `password` (text, hashed)
      - `verified` (boolean, default false)
      - `suspended` (boolean, default false)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `users` table
    - Add policies for user access
*/

-- Create users table if it doesn't exist
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  date_of_birth date,
  email text UNIQUE NOT NULL,
  phone text,
  address text,
  city text,
  zip_code text,
  password text NOT NULL,
  verified boolean DEFAULT false,
  suspended boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id AND suspended = false);

CREATE POLICY "Users can update own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id AND suspended = false);

CREATE POLICY "Users can insert own data"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);