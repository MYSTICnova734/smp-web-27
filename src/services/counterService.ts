import { createClient } from '@supabase/supabase-js';

// Make sure these are in your .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

export interface Counter {
  id: string;
  name: string;
  count: number;
  created_at: string;
  updated_at: string;
}

export const counterService = {
  // Get current counter value
  async getCounter(counterName: string = 'cryptic_code_solvers'): Promise<number> {
    try {
      const { data, error } = await supabase
        .from('counter')
        .select('count')
        .eq('name', counterName)
        .single();

      if (error) {
        console.error('Error fetching counter:', error);
        return 0;
      }

      return data?.count || 0;
    } catch (error) {
      console.error('Failed to fetch counter:', error);
      return 0;
    }
  },

  // Increment counter when cryptic code is solved
  async incrementCounter(counterName: string = 'cryptic_code_solvers'): Promise<number> {
    try {
      // First get current count
      const { data: currentData, error: fetchError } = await supabase
        .from('counter')
        .select('count')
        .eq('name', counterName)
        .single();

      if (fetchError) {
        console.error('Error fetching current counter:', fetchError);
        return 0;
      }

      const newCount = (currentData?.count || 0) + 1;

      // Update with new count
      const { data, error } = await supabase
        .from('counter')
        .update({ count: newCount })
        .eq('name', counterName)
        .select('count')
        .single();

      if (error) {
        console.error('Error incrementing counter:', error);
        return currentData?.count || 0;
      }

      return data?.count || newCount;
    } catch (error) {
      console.error('Failed to increment counter:', error);
      return 0;
    }
  },

  // Subscribe to real-time counter changes
  subscribeToCounter(
    counterName: string = 'cryptic_code_solvers',
    callback: (count: number) => void
  ) {
    const subscription = supabase
      .channel('counter-changes')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'counter',
          filter: `name=eq.${counterName}`,
        },
        (payload) => {
          const newCount = (payload.new as Counter).count;
          callback(newCount);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  },
};