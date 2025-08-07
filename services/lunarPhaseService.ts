import AsyncStorage from '@react-native-async-storage/async-storage';

export interface LunarPhaseData {
  phase: string;
  illumination: number;
  age: number;
  distance: number;
  angular_diameter: number;
  sun_distance: number;
  sun_angular_diameter: number;
  date: string;
  timestamp: number;
}

export interface LunarPhaseResponse {
  success: boolean;
  data?: LunarPhaseData;
  error?: string;
  source: 'api' | 'cache' | 'fallback';
}

export class LunarPhaseService {
  private static readonly PRIMARY_API = 'https://api.farmsense.net/v1/moonphases/';
  private static readonly CACHE_KEY = 'lunar_phase_cache';
  private static readonly CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
  private static readonly MAX_RETRIES = 3;
  private static readonly RETRY_DELAY = 2000; // 2 seconds

  /**
   * Get current lunar phase with fallback mechanisms
   */
  static async getCurrentLunarPhase(): Promise<LunarPhaseResponse> {
    try {
      // First, try to get from cache if still valid
      const cachedData = await this.getCachedPhase();
      if (cachedData && this.isCacheValid(cachedData)) {
        console.log('Using cached lunar phase data');
        return {
          success: true,
          data: cachedData,
          source: 'cache'
        };
      }

      // Try to fetch from API with retries
      const apiData = await this.fetchFromApiWithRetry();
      if (apiData) {
        await this.cachePhaseData(apiData);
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

      // Last resort: calculate approximate phase
      const fallbackData = this.calculateApproximatePhase();
      return {
        success: true,
        data: fallbackData,
        source: 'fallback'
      };

    } catch (error) {
      console.error('Failed to get lunar phase:', error);
      
      // Try to return cached data as last resort
      const cachedData = await this.getCachedPhase();
      if (cachedData) {
        return {
          success: true,
          data: cachedData,
          source: 'cache'
        };
      }

      return {
        success: false,
        error: 'Failed to retrieve lunar phase data',
        source: 'api'
      };
    }
  }

  /**
   * Fetch lunar phase from API with retry logic
   */
  private static async fetchFromApiWithRetry(): Promise<LunarPhaseData | null> {
    for (let attempt = 1; attempt <= this.MAX_RETRIES; attempt++) {
      try {
        console.log(`Fetching lunar phase from API (attempt ${attempt}/${this.MAX_RETRIES})`);
        
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth() + 1; // JavaScript months are 0-indexed
        
        const response = await fetch(
          `${this.PRIMARY_API}?d=1&m=${month}&y=${year}`,
          {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(`API responded with status: ${response.status}`);
        }

        const data = await response.json();
        
        // Find today's phase from the response
        const todayPhase = this.findTodaysPhase(data);
        if (todayPhase) {
          return todayPhase;
        }

        throw new Error('Today\'s phase not found in API response');

      } catch (error) {
        console.error(`API attempt ${attempt} failed:`, error);
        
        if (attempt < this.MAX_RETRIES) {
          await this.delay(this.RETRY_DELAY * attempt); // Exponential backoff
        }
      }
    }

    return null;
  }

  /**
   * Find today's phase from API response
   */
  private static findTodaysPhase(apiResponse: any[]): LunarPhaseData | null {
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0]; // YYYY-MM-DD format

    for (const phase of apiResponse) {
      const phaseDate = new Date(phase.Date || phase.date);
      const phaseDateStr = phaseDate.toISOString().split('T')[0];
      
      if (phaseDateStr === todayStr) {
        return {
          phase: this.normalizePhaseString(phase.Phase || phase.phase),
          illumination: phase.Illumination || phase.illumination || 0,
          age: phase.Age || phase.age || 0,
          distance: phase.Distance || phase.distance || 0,
          angular_diameter: phase.AngularDiameter || phase.angular_diameter || 0,
          sun_distance: phase.SunDistance || phase.sun_distance || 0,
          sun_angular_diameter: phase.SunAngularDiameter || phase.sun_angular_diameter || 0,
          date: todayStr,
          timestamp: Date.now()
        };
      }
    }

    return null;
  }

  /**
   * Normalize phase string to consistent format
   */
  private static normalizePhaseString(phase: string): string {
    const phaseMap: Record<string, string> = {
      'new': 'New Moon',
      'new moon': 'New Moon',
      'waxing crescent': 'Waxing Crescent',
      'first quarter': 'First Quarter',
      'waxing gibbous': 'Waxing Gibbous',
      'full': 'Full Moon',
      'full moon': 'Full Moon',
      'waning gibbous': 'Waning Gibbous',
      'last quarter': 'Last Quarter',
      'third quarter': 'Last Quarter',
      'waning crescent': 'Waning Crescent'
    };

    const normalized = phaseMap[phase.toLowerCase()];
    return normalized || phase;
  }

  /**
   * Calculate approximate lunar phase using astronomical formulas
   */
  private static calculateApproximatePhase(): LunarPhaseData {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();

    // Simplified lunar age calculation
    // This is an approximation - real calculation would be more complex
    const c = Math.floor((year - 1900) / 100);
    const e = 2 * c - Math.floor(c / 4);
    const f = Math.floor((year - 1900) - 100 * c);
    const g = Math.floor(f / 4);
    const h = f - 4 * g;
    
    const lunarAge = ((((month - 1) * 30.6) + day + e + g + h) % 29.53);
    
    let phase: string;
    if (lunarAge < 1.84566) {
      phase = 'New Moon';
    } else if (lunarAge < 5.53699) {
      phase = 'Waxing Crescent';
    } else if (lunarAge < 9.22831) {
      phase = 'First Quarter';
    } else if (lunarAge < 12.91963) {
      phase = 'Waxing Gibbous';
    } else if (lunarAge < 16.61096) {
      phase = 'Full Moon';
    } else if (lunarAge < 20.30228) {
      phase = 'Waning Gibbous';
    } else if (lunarAge < 23.99361) {
      phase = 'Last Quarter';
    } else {
      phase = 'Waning Crescent';
    }

    const illumination = Math.abs(Math.cos((lunarAge / 29.53) * 2 * Math.PI)) * 100;

    return {
      phase,
      illumination,
      age: lunarAge,
      distance: 384400, // Average distance to moon in km
      angular_diameter: 0.5, // Average angular diameter in degrees
      sun_distance: 149597870, // Average distance to sun in km
      sun_angular_diameter: 0.53, // Average angular diameter of sun
      date: now.toISOString().split('T')[0],
      timestamp: Date.now()
    };
  }

  /**
   * Cache lunar phase data
   */
  private static async cachePhaseData(data: LunarPhaseData): Promise<void> {
    try {
      const cacheData = {
        ...data,
        cachedAt: Date.now()
      };
      
      // Store in AsyncStorage for React Native
      await AsyncStorage.setItem(this.CACHE_KEY, JSON.stringify(cacheData));
      
      console.log('Lunar phase data cached successfully');
    } catch (error) {
      console.error('Failed to cache lunar phase data:', error);
    }
  }

  /**
   * Get cached lunar phase data
   */
  private static async getCachedPhase(): Promise<LunarPhaseData | null> {
    try {
      const cached = await AsyncStorage.getItem(this.CACHE_KEY);
      
      if (cached) {
        const data = JSON.parse(cached);
        return data;
      }
    } catch (error) {
      console.error('Failed to get cached lunar phase:', error);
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
   * Get phase emoji for display
   */
  static getPhaseEmoji(phase: string): string {
    const emojiMap: Record<string, string> = {
      'New Moon': '🌑',
      'Waxing Crescent': '🌒',
      'First Quarter': '🌓',
      'Waxing Gibbous': '🌔',
      'Full Moon': '🌕',
      'Waning Gibbous': '🌖',
      'Last Quarter': '🌗',
      'Waning Crescent': '🌘'
    };

    return emojiMap[phase] || '🌙';
  }

  /**
   * Format phase for display
   */
  static formatPhaseForDisplay(phase: string, includeEmoji: boolean = false): string {
    if (includeEmoji) {
      const emoji = this.getPhaseEmoji(phase);
      return `${emoji} ${phase}`;
    }
    return phase;
  }
}