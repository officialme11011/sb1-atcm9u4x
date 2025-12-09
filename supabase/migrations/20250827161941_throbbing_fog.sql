/*
  # Create Osko Payments System Tables

  1. New Tables
    - `osko_transactions`
      - Transaction records with NPP compliance
      - Real-time payment tracking
      - Status management and reconciliation
    - `payid_registry`
      - PayID to account mapping
      - Support for email, phone, ABN identifiers
    - `osko_payment_limits`
      - User payment limits and controls
    - `osko_fraud_monitoring`
      - Fraud detection and monitoring logs

  2. Security
    - Enable RLS on all tables
    - Add appropriate policies for user access
    - Audit trail for all transactions

  3. Indexes
    - Performance optimization for real-time queries
    - Transaction lookup optimization
*/

-- Osko Transactions Table
CREATE TABLE IF NOT EXISTS osko_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  transaction_type text NOT NULL CHECK (transaction_type IN ('send', 'receive')),
  amount decimal(15,2) NOT NULL CHECK (amount > 0),
  currency text DEFAULT 'AUD' NOT NULL,
  
  -- Sender Information
  sender_account_number text,
  sender_bsb text,
  sender_name text,
  sender_payid text,
  sender_payid_type text CHECK (sender_payid_type IN ('email', 'phone', 'abn', 'account')),
  
  -- Receiver Information
  receiver_account_number text,
  receiver_bsb text,
  receiver_name text,
  receiver_payid text,
  receiver_payid_type text CHECK (receiver_payid_type IN ('email', 'phone', 'abn', 'account')),
  
  -- Transaction Details
  reference text,
  description text,
  npp_transaction_id text UNIQUE, -- NPP network transaction ID
  end_to_end_id text UNIQUE, -- End-to-end identification
  
  -- Status and Timing
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'cancelled', 'returned')),
  initiated_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  settlement_date date,
  
  -- Error Handling
  error_code text,
  error_message text,
  retry_count integer DEFAULT 0,
  
  -- Fraud and Security
  fraud_score decimal(3,2) DEFAULT 0.00,
  fraud_flags jsonb DEFAULT '[]',
  security_checks_passed boolean DEFAULT false,
  
  -- Metadata
  channel text DEFAULT 'mobile_app', -- mobile_app, web, api
  device_fingerprint text,
  ip_address inet,
  metadata jsonb DEFAULT '{}',
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- PayID Registry Table
CREATE TABLE IF NOT EXISTS payid_registry (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  payid text NOT NULL,
  payid_type text NOT NULL CHECK (payid_type IN ('email', 'phone', 'abn')),
  account_number text NOT NULL,
  bsb text NOT NULL,
  account_name text NOT NULL,
  is_active boolean DEFAULT true,
  is_verified boolean DEFAULT false,
  verification_code text,
  verification_expires_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  
  UNIQUE(payid, payid_type)
);

-- Payment Limits Table
CREATE TABLE IF NOT EXISTS osko_payment_limits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  daily_limit decimal(15,2) DEFAULT 10000.00,
  monthly_limit decimal(15,2) DEFAULT 100000.00,
  per_transaction_limit decimal(15,2) DEFAULT 10000.00,
  daily_spent decimal(15,2) DEFAULT 0.00,
  monthly_spent decimal(15,2) DEFAULT 0.00,
  last_reset_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Fraud Monitoring Table
CREATE TABLE IF NOT EXISTS osko_fraud_monitoring (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_id uuid REFERENCES osko_transactions(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  risk_level text CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
  fraud_indicators jsonb DEFAULT '[]',
  ml_score decimal(5,4),
  action_taken text,
  reviewed_by text,
  reviewed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE osko_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payid_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE osko_payment_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE osko_fraud_monitoring ENABLE ROW LEVEL SECURITY;

-- RLS Policies for osko_transactions
CREATE POLICY "Users can view own transactions"
  ON osko_transactions FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own transactions"
  ON osko_transactions FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own transactions"
  ON osko_transactions FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid());

-- RLS Policies for payid_registry
CREATE POLICY "Users can manage own PayIDs"
  ON payid_registry FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- RLS Policies for payment limits
CREATE POLICY "Users can view own limits"
  ON osko_payment_limits FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- RLS Policies for fraud monitoring (read-only for users)
CREATE POLICY "Users can view own fraud monitoring"
  ON osko_fraud_monitoring FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Indexes for performance
CREATE INDEX idx_osko_transactions_user_id ON osko_transactions(user_id);
CREATE INDEX idx_osko_transactions_status ON osko_transactions(status);
CREATE INDEX idx_osko_transactions_created_at ON osko_transactions(created_at DESC);
CREATE INDEX idx_osko_transactions_npp_id ON osko_transactions(npp_transaction_id);
CREATE INDEX idx_payid_registry_payid ON payid_registry(payid, payid_type);
CREATE INDEX idx_payid_registry_user_id ON payid_registry(user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_osko_transactions_updated_at BEFORE UPDATE ON osko_transactions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_payid_registry_updated_at BEFORE UPDATE ON payid_registry FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_osko_payment_limits_updated_at BEFORE UPDATE ON osko_payment_limits FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default payment limits for existing users
INSERT INTO osko_payment_limits (user_id)
SELECT id FROM users
WHERE id NOT IN (SELECT user_id FROM osko_payment_limits WHERE user_id IS NOT NULL)
ON CONFLICT (user_id) DO NOTHING;