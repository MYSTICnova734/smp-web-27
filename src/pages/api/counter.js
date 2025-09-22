// API endpoint for the interest form counter
// This endpoint handles both GET and POST requests
// GET: Returns the current counter value
// POST: Increments the counter and returns the new value

export async function GET(request) {
  try {
    // Fetch counter from a static file hosted alongside the app
    // This approach works well for small-scale counters without a database
    const counterUrl = `${process.env.VITE_COUNTER_URL || 'https://samarpana-counter.vercel.app/api/counter'}`;
    const response = await fetch(counterUrl);
    
    if (!response.ok) {
      throw new Error('Failed to fetch counter');
    }
    
    const data = await response.json();
    
    return new Response(JSON.stringify({
      count: data.count || 0,
      success: true
    }), {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      }
    });
  } catch (error) {
    console.error('Error fetching counter:', error);
    
    return new Response(JSON.stringify({
      count: 0, // Fallback count
      success: false,
      error: 'Failed to fetch counter'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}

export async function POST(request) {
  try {
    // Increment counter via the counter service
    const counterUrl = `${process.env.VITE_COUNTER_URL || 'https://samarpana-counter.vercel.app/api/counter'}`;
    const response = await fetch(counterUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ increment: true })
    });
    
    if (!response.ok) {
      throw new Error('Failed to update counter');
    }
    
    const data = await response.json();
    
    return new Response(JSON.stringify({
      count: data.count || 0,
      success: true
    }), {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error updating counter:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to update counter'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}