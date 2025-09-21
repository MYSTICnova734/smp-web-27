# Code of Honour 2.0 - Interest Form Setup

This document provides instructions for setting up the backend infrastructure for the hackathon interest form.

## Supabase Table Setup

### 1. Create the Database Table

Run the SQL script in your Supabase dashboard:

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `supabase-setup.sql`
4. Execute the script

### 2. Environment Variables

Make sure your `.env` file contains the Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Table Structure

The `hackathon_interest` table will be created with the following structure:

```sql
CREATE TABLE hackathon_interest (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    college VARCHAR(255) NOT NULL,
    student_id VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 4. Features Included

- **Unique Constraints**: Prevents duplicate submissions by email and student ID
- **Indexes**: Optimized for fast lookups on email, student_id, and created_at
- **Row Level Security**: Secure access control
- **Auto-timestamps**: Automatic creation and update timestamps
- **Validation**: Client-side and database-level validation

### 5. Security Policies

- **Public Insert**: Anyone can submit the interest form
- **Authenticated Read**: Only authenticated users can view submissions (for admin purposes)

### 6. Usage

The interest form is now available as the 6th tab in the hackathon page. Users can:

- Fill out their details (Name, College, Student ID, Phone, Email)
- Submit their interest in the hackathon
- Receive confirmation of successful submission
- Get error messages for duplicate entries or validation issues

### 7. Admin Access

To view all interest submissions:

1. Authenticate with Supabase
2. Use the `hackathonService.getAllInterests()` function
3. Or query the table directly in Supabase dashboard

### 8. Testing

Test the form by:

1. Running the development server: `npm run dev`
2. Navigating to the hackathon page
3. Clicking on the "Interest Form" tab
4. Filling out and submitting the form
5. Checking the Supabase dashboard for the new entry

## Troubleshooting

### Common Issues

1. **"Supabase not configured" error**: Check your environment variables
2. **Permission denied**: Verify RLS policies are set up correctly
3. **Duplicate entry errors**: The form handles these gracefully with user-friendly messages

### Support

For issues with the interest form setup, check:
- Supabase dashboard for table creation
- Browser console for client-side errors
- Network tab for API call errors
