-- Create the hackathon_interest table
CREATE TABLE IF NOT EXISTS hackathon_interest (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    college VARCHAR(255) NOT NULL,
    student_id VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_hackathon_interest_email ON hackathon_interest(email);

-- Create an index on student_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_hackathon_interest_student_id ON hackathon_interest(student_id);

-- Create an index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_hackathon_interest_created_at ON hackathon_interest(created_at);

-- Add a unique constraint on email to prevent duplicate submissions
ALTER TABLE hackathon_interest ADD CONSTRAINT unique_hackathon_interest_email UNIQUE (email);

-- Add a unique constraint on student_id to prevent duplicate submissions
ALTER TABLE hackathon_interest ADD CONSTRAINT unique_hackathon_interest_student_id UNIQUE (student_id);

-- Enable Row Level Security (RLS)
ALTER TABLE hackathon_interest ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert (submit the form)
CREATE POLICY "Allow public insert on hackathon_interest" ON hackathon_interest
    FOR INSERT WITH CHECK (true);

-- Create a policy that allows authenticated users to read (for admin purposes)
CREATE POLICY "Allow authenticated read on hackathon_interest" ON hackathon_interest
    FOR SELECT USING (auth.role() = 'authenticated');

-- Create a function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create a trigger to automatically update the updated_at column
CREATE TRIGGER update_hackathon_interest_updated_at 
    BEFORE UPDATE ON hackathon_interest 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
