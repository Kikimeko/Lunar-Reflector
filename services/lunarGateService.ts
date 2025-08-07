import AsyncStorage from '@react-native-async-storage/async-storage';

export interface LunarGateData {
  gate: number;
  line: number;
  position: string; // e.g., "23.4" (gate 23, line 4)
  startTime: string;
  endTime: string;
  duration: number; // in hours
  timestamp: number;
}

export interface LunarGateResponse {
  success: boolean;
  data?: LunarGateData;
  error?: string;
  source: 'api' | 'cache' | 'fallback';
}

export class LunarGateService {
  private static readonly CACHE_KEY = 'lunar_gate_cache';
  private static readonly CACHE_DURATION = 6 * 60 * 60 * 1000; // 6 hours in milliseconds
  private static readonly MAX_RETRIES = 3;
  private static readonly RETRY_DELAY = 2000;

  /**
   * Get current lunar gate transit with fallback mechanisms
   */
  static async getCurrentLunarGate(): Promise<LunarGateResponse> {
    try {
      // First, try to get from cache if still valid
      const cachedData = await this.getCachedGate();
      if (cachedData && this.isCacheValid(cachedData)) {
        console.log('Using cached lunar gate data');
        return {
          success: true,
          data: cachedData,
          source: 'cache'
        };
      }

      // Try to fetch from API with retries
      const apiData = await this.fetchFromApiWithRetry();
      if (apiData) {
        await this.cacheGateData(apiData);
        return {
          success: true,
          data: apiData,
          source: 'api'
        };
      }

      // If API fails, use cached data even if expired
      if (cachedData) {
        console.warn('API failed, using expired cache data');
        return {
          success: true,
          data: cachedData,
          source: 'cache'
        };
      }

      // Last resort: calculate approximate gate
      const fallbackData = this.calculateApproximateGate();
      return {
        success: true,
        data: fallbackData,
        source: 'fallback'
      };

    } catch (error) {
      console.error('Failed to get lunar gate:', error);
      
      // Try to return cached data as last resort
      const cachedData = await this.getCachedGate();
      if (cachedData) {
        return {
          success: true,
          data: cachedData,
          source: 'cache'
        };
      }

      return {
        success: false,
        error: 'Failed to retrieve lunar gate data',
        source: 'api'
      };
    }
  }

  /**
   * Fetch lunar gate from API with retry logic
   */
  private static async fetchFromApiWithRetry(): Promise<LunarGateData | null> {
    // Skip API calls on web platform due to CORS restrictions
    if (typeof window !== 'undefined') {
      console.log('Web platform detected, skipping lunar gate API call');
      return null;
    }

    for (let attempt = 1; attempt <= this.MAX_RETRIES; attempt++) {
      try {
        console.log(`Fetching lunar gate from API (attempt ${attempt}/${this.MAX_RETRIES})`);
        
        // TODO: Replace with actual Human Design ephemeris API
        // Example APIs: Genetic Matrix, Jovian Archive, or custom ephemeris service
        const response = await fetch(
          'https://api.geneticmatrix.com/v1/transits/moon', // Example endpoint
          {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${process.env.EXPO_PUBLIC_HD_API_KEY || ''}`,
            },
            timeout: 10000,
          }
        );

        if (!response.ok) {
          throw new Error(`API responded with status: ${response.status}`);
        }

        const data = await response.json();
        return this.parseApiResponse(data);

      } catch (error) {
        console.error(`Lunar gate API attempt ${attempt} failed:`, error);
        
        if (attempt < this.MAX_RETRIES) {
          await this.delay(this.RETRY_DELAY * attempt);
        }
      }
    }

    return null;
  }

  /**
   * Parse API response to standardized format
   */
  private static parseApiResponse(apiData: any): LunarGateData {
    // This would be customized based on the actual API response format
    return {
      gate: apiData.gate || apiData.Gate || 1,
      line: apiData.line || apiData.Line || 1,
      position: `${apiData.gate || 1}.${apiData.line || 1}`,
      startTime: apiData.startTime || apiData.start_time || new Date().toISOString(),
      endTime: apiData.endTime || apiData.end_time || new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
      duration: apiData.duration || 6, // Default 6 hours
      timestamp: Date.now()
    };
  }

  /**
   * Calculate approximate lunar gate using astronomical formulas
   */
  private static calculateApproximateGate(): LunarGateData {
    const now = new Date();
    
    // Simplified calculation based on lunar position
    // In a real implementation, this would use proper ephemeris calculations
    const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    const lunarCycle = (dayOfYear * 13.368) % 384; // Approximate lunar cycle through gates
    
    const gate = Math.floor(lunarCycle / 6) + 1; // 64 gates, ~6 units each
    const line = Math.floor((lunarCycle % 6)) + 1;
    
    // Ensure gate is within valid range (1-64)
    const validGate = Math.max(1, Math.min(64, gate));
    const validLine = Math.max(1, Math.min(6, line));
    
    const startTime = new Date(now.getTime() - (2 * 60 * 60 * 1000)); // 2 hours ago
    const endTime = new Date(now.getTime() + (4 * 60 * 60 * 1000)); // 4 hours from now
    
    return {
      gate: validGate,
      line: validLine,
      position: `${validGate}.${validLine}`,
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
      duration: 6,
      timestamp: Date.now()
    };
  }

  /**
   * Cache lunar gate data
   */
  private static async cacheGateData(data: LunarGateData): Promise<void> {
    try {
      const cacheData = {
        ...data,
        cachedAt: Date.now()
      };
      
      await AsyncStorage.setItem(this.CACHE_KEY, JSON.stringify(cacheData));
      
      console.log('Lunar gate data cached successfully');
    } catch (error) {
      console.error('Failed to cache lunar gate data:', error);
    }
  }

  /**
   * Get cached lunar gate data
   */
  private static async getCachedGate(): Promise<LunarGateData | null> {
    try {
      const cached = await AsyncStorage.getItem(this.CACHE_KEY);
      
      if (cached) {
        const data = JSON.parse(cached);
        return data;
      }
    } catch (error) {
      console.error('Failed to get cached lunar gate:', error);
    }
    
    return null;
  }

  /**
   * Check if cached data is still valid
   */
  private static isCacheValid(data: any): boolean {
    if (!data.cachedAt) return false;
    
    const now = Date.now();
    const cacheAge = now - data.cachedAt;
    
    return cacheAge < this.CACHE_DURATION;
  }

  /**
   * Utility function for delays
   */
  private static delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get next gate transit time
   */
  static async getNextGateTransit(): Promise<LunarGateData | null> {
    try {
      const current = await this.getCurrentLunarGate();
      if (!current.success || !current.data) return null;

      // Calculate next gate
      const nextGate = current.data.gate === 64 ? 1 : current.data.gate + 1;
      const nextStartTime = new Date(current.data.endTime);
      const nextEndTime = new Date(nextStartTime.getTime() + (6 * 60 * 60 * 1000));

      return {
        gate: nextGate,
        line: 1, // Assume line 1 for next gate
        position: `${nextGate}.1`,
        startTime: nextStartTime.toISOString(),
        endTime: nextEndTime.toISOString(),
        duration: 6,
        timestamp: Date.now()
      };
    } catch (error) {
      console.error('Failed to get next gate transit:', error);
      return null;
    }
  }
}