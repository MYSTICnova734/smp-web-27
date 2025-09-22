import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Create a proper Supabase client or mock if not configured
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : {
      from: () => ({
        insert: () => Promise.resolve({ error: new Error('Supabase not configured'), data: null }),
        select: () => Promise.resolve({ error: new Error('Supabase not configured'), data: null }),
        update: () => Promise.resolve({ error: new Error('Supabase not configured'), data: null }),
        delete: () => Promise.resolve({ error: new Error('Supabase not configured'), data: null }),
        single: () => Promise.resolve({ error: new Error('Supabase not configured'), data: null }),
        eq: function() { return this; },
      }),
      rpc: () => Promise.resolve({ error: new Error('Supabase not configured'), data: null }),
      channel: () => ({
        on: () => ({ subscribe: () => {} }),
      }),
      removeChannel: () => {},
    } as any;

export const counterService = {
  // Get current counter value
  async getCounter(counterName: string = 'cryptic_code_solvers'): Promise<number> {
    try {
      if (!supabaseUrl || !supabaseAnonKey) {
        console.warn('Supabase not configured, using localStorage fallback');
        const localCounter = localStorage.getItem('cryptic_counter');
        return localCounter ? parseInt(localCounter) : 0;
      }

      const { data, error } = await supabase
        .from('counter')
        .select('count')
        .eq('name', counterName)
        .single();

      if (error) {
        console.error('Error fetching counter:', error);
        // Fallback to localStorage
        const localCounter = localStorage.getItem('cryptic_counter');
        return localCounter ? parseInt(localCounter) : 0;
      }

      return data?.count || 0;
    } catch (error) {
      console.error('Failed to fetch counter:', error);
      // Fallback to localStorage
      const localCounter = localStorage.getItem('cryptic_counter');
      return localCounter ? parseInt(localCounter) : 0;
    }
  },

  // Increment counter
  async incrementCounter(counterName: string = 'cryptic_code_solvers'): Promise<number> {
    try {
      if (!supabaseUrl || !supabaseAnonKey) {
        console.warn('Supabase not configured, using localStorage fallback');
        const localCounter = localStorage.getItem('cryptic_counter');
        const currentCount = localCounter ? parseInt(localCounter) : 0;
        const newCount = currentCount + 1;
        localStorage.setItem('cryptic_counter', newCount.toString());
        return newCount;
      }

      // Try to use RPC for atomic increment
      const { data, error } = await supabase.rpc('increment_counter', {
        counter_name: counterName
      });

      if (error) {
        console.error('Error incrementing counter with RPC:', error);
        // Fallback to manual increment
        return await this.manualIncrement(counterName);
      }

      return data || 0;
    } catch (error) {
      console.error('Failed to increment counter:', error);
      return await this.manualIncrement(counterName);
    }
  },

  // Manual increment as fallback
  async manualIncrement(counterName: string): Promise<number> {
    try {
      if (!supabaseUrl || !supabaseAnonKey) {
        const localCounter = localStorage.getItem('cryptic_counter');
        const currentCount = localCounter ? parseInt(localCounter) : 0;
        const newCount = currentCount + 1;
        localStorage.setItem('cryptic_counter', newCount.toString());
        return newCount;
      }

      // Get current count
      const { data: currentData, error: fetchError } = await supabase
        .from('counter')
        .select('count')
        .eq('name', counterName)
        .single();

      if (fetchError) {
        console.error('Error fetching current counter:', fetchError);
        // Fallback to localStorage
        const localCounter = localStorage.getItem('cryptic_counter');
        const currentCount = localCounter ? parseInt(localCounter) : 0;
        const newCount = currentCount + 1;
        localStorage.setItem('cryptic_counter', newCount.toString());
        return newCount;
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
        console.error('Error updating counter:', error);
        return currentData?.count || 0;
      }

      return data?.count || newCount;
    } catch (error) {
      console.error('Manual increment failed:', error);
      // Final fallback to localStorage
      const localCounter = localStorage.getItem('cryptic_counter');
      const currentCount = localCounter ? parseInt(localCounter) : 0;
      const newCount = currentCount + 1;
      localStorage.setItem('cryptic_counter', newCount.toString());
      return newCount;
    }
  },

  // Subscribe to real-time counter changes
  subscribeToCounter(
    counterName: string = 'cryptic_code_solvers',
    callback: (count: number) => void
  ) {
    if (!supabaseUrl || !supabaseAnonKey) {
      console.warn('Supabase not configured, real-time updates not available');
      // Return a no-op unsubscribe function
      return () => {};
    }

    try {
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
            const newCount = (payload.new as any).count;
            callback(newCount);
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(subscription);
      };
    } catch (error) {
      console.error('Failed to subscribe to counter changes:', error);
      return () => {};
    }
  },
};