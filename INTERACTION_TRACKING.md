# Interaction Tracking System

This document explains the client-side interaction tracking system implemented for the Code of Honour 2.0 interest form.

## Overview

The interaction tracking system allows you to:
- Track user interactions with the interest form
- Display real-time counters without external database dependencies
- Store form submissions locally
- Deploy easily on Vercel without backend setup

## Features

### 1. **Interaction Counting**
- Tracks unique user interactions (one count per user session)
- Persists across browser sessions using localStorage
- Updates in real-time as users interact with the form

### 2. **Form Submission Tracking**
- Stores form submissions locally
- Prevents duplicate submissions (email and student ID validation)
- Maintains submission count for display

### 3. **Visual Counters**
- Displays both interaction count and submission count
- Multiple display variants (full, compact, minimal)
- Real-time updates without page refresh

## Components

### `InteractionCounter`
A reusable component for displaying interaction statistics.

```tsx
// Full display with both counters
<InteractionCounter variant="full" showSubmissions={true} />

// Compact display
<InteractionCounter variant="compact" showSubmissions={true} />

// Minimal display
<InteractionCounter variant="minimal" />
```

### `InterestForm`
The main form component with integrated interaction tracking.

## Services

### `interactionService`
Centralized service for managing interaction data.

```tsx
// Get current interaction count
const count = interactionService.getInteractionCount();

// Increment interaction (once per user)
const newCount = interactionService.incrementInteraction();

// Add form submission
const success = interactionService.addSubmission(formData);

// Get all submissions
const submissions = interactionService.getSubmissions();
```

## Data Storage

All data is stored in browser localStorage with the following keys:
- `hackathon_interaction_count`: Total interaction count
- `hackathon_user_interacted`: User interaction flag
- `hackathon_submissions`: Array of form submissions

## Deployment

This system works perfectly with Vercel deployment:
- No external dependencies required
- No database setup needed
- Client-side only implementation
- Automatic persistence across sessions

## Usage Examples

### Adding to Other Pages
```tsx
import InteractionCounter from "@/components/InteractionCounter";

// In your component
<InteractionCounter variant="compact" />
```

### Manual Interaction Tracking
```tsx
import { interactionService } from "@/services/interactionService";

// Track when user clicks a button
const handleClick = () => {
  interactionService.incrementInteraction();
};
```

## Benefits

1. **No Backend Required**: Works entirely client-side
2. **Vercel Compatible**: Deploys without additional setup
3. **Real-time Updates**: Counters update immediately
4. **Persistent Data**: Survives browser restarts
5. **Duplicate Prevention**: Prevents multiple submissions
6. **Easy Integration**: Drop-in components for any page

## Limitations

- Data is stored per browser/device
- No cross-device synchronization
- Data can be cleared by user
- No server-side analytics

## Future Enhancements

For production use, consider:
- Vercel Analytics integration
- Server-side API for global counters
- Database integration for persistent storage
- Cross-device synchronization
