// Interaction tracking service for Code of Honour 2.0
// This service tracks user interactions without external dependencies

export interface InteractionData {
  count: number;
  lastUpdated: string;
  submissions: any[];
}

class InteractionService {
  private readonly STORAGE_KEY = 'hackathon_interaction_count';
  private readonly SUBMISSIONS_KEY = 'hackathon_submissions';
  private readonly USER_INTERACTED_KEY = 'hackathon_user_interacted';

  // Get current interaction count
  getInteractionCount(): number {
    if (typeof window === 'undefined') return 0;
    
    const savedCount = localStorage.getItem(this.STORAGE_KEY);
    return savedCount ? parseInt(savedCount, 10) : 0;
  }

  // Increment interaction count (only once per user session)
  incrementInteraction(): number {
    if (typeof window === 'undefined') return 0;
    
    const hasInteracted = localStorage.getItem(this.USER_INTERACTED_KEY);
    if (hasInteracted) {
      return this.getInteractionCount();
    }

    const currentCount = this.getInteractionCount();
    const newCount = currentCount + 1;
    
    localStorage.setItem(this.STORAGE_KEY, newCount.toString());
    localStorage.setItem(this.USER_INTERACTED_KEY, 'true');
    
    return newCount;
  }

  // Get all form submissions
  getSubmissions(): any[] {
    if (typeof window === 'undefined') return [];
    
    const submissions = localStorage.getItem(this.SUBMISSIONS_KEY);
    return submissions ? JSON.parse(submissions) : [];
  }

  // Add a new challenge completion
  async addSubmission(challengeData: any): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    
    const submissions = this.getSubmissions();
    
    // Check for duplicates (prevent multiple completions from same user)
    const userCompleted = localStorage.getItem('hackathon_challenge_completed');
    if (userCompleted) {
      return false;
    }
    
    const newSubmission = {
      ...challengeData,
      completedAt: new Date().toISOString(),
      id: Date.now(),
      type: 'challenge_completion'
    };
    
    submissions.push(newSubmission);
    localStorage.setItem(this.SUBMISSIONS_KEY, JSON.stringify(submissions));
    
    // Disabled global counter increment - using constant value instead
    // try {
    //   const response = await fetch('/api/counter', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json'
    //     }
    //   });
    //   
    //   if (!response.ok) {
    //     console.error('Failed to increment global counter');
    //   }
    // } catch (error) {
    //   console.error('Error updating global counter:', error);
    // }
    
    return true;
  }

  // Get submission count - returns constant value of 10
  async getSubmissionCount(): Promise<number> {
    // Return constant value instead of fetching from API
    return 10;
    
    // Try to get the global count first
    // try {
    //   const response = await fetch('/api/counter');
    //   if (response.ok) {
    //     const data = await response.json();
    //     return data.count || 0;
    //   }
    // } catch (error) {
    //   console.error('Error fetching global counter:', error);
    // }
    // 
    // // Fall back to local count if API fails
    // return this.getSubmissions().length;
  }

  // Reset all data (for testing purposes)
  resetData(): void {
    if (typeof window === 'undefined') return;
    
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.SUBMISSIONS_KEY);
    localStorage.removeItem(this.USER_INTERACTED_KEY);
  }

  // Get comprehensive interaction data
  getInteractionData(): InteractionData {
    return {
      count: this.getInteractionCount(),
      lastUpdated: new Date().toISOString(),
      submissions: this.getSubmissions()
    };
  }
}

export const interactionService = new InteractionService();
