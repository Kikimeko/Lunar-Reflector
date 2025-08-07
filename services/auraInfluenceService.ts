import { HumanDesignChart } from '@/types/user';
import { LunarGateData, LunarGateService } from './lunarGateService';

export interface AuraInfluence {
  type: 'Generator' | 'Manifestor' | 'Projector' | 'Reflector';
  strength: number; // 0-100
  duration: string; // "3 hours", "2 days 4 hours"
  activeCenters: string[];
  isInfluenced: boolean; // false when in pure Reflector state
  guidance: string;
  nextChange: string; // when the influence will change
}

export interface AuraInfluenceResponse {
  success: boolean;
  influence?: AuraInfluence;
  error?: string;
}

export class AuraInfluenceService {
  private static readonly CACHE_KEY = 'aura_influence_cache';
  private static readonly CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

  // Human Design gate-to-center mapping
  private static readonly GATE_CENTER_MAP: Record<number, string> = {
    // Head Center
    64: 'head', 61: 'head',
    // Ajna Center  
    47: 'ajna', 24: 'ajna', 4: 'ajna', 17: 'ajna', 43: 'ajna', 11: 'ajna',
    // Throat Center
    62: 'throat', 23: 'throat', 56: 'throat', 35: 'throat', 12: 'throat', 
    45: 'throat', 33: 'throat', 8: 'throat', 31: 'throat', 20: 'throat', 16: 'throat',
    // G Center
    7: 'g', 1: 'g', 13: 'g', 10: 'g',
    // Heart/Ego Center
    26: 'heart', 51: 'heart', 21: 'heart', 40: 'heart',
    // Spleen Center
    48: 'spleen', 57: 'spleen', 44: 'spleen', 50: 'spleen', 32: 'spleen', 28: 'spleen', 18: 'spleen',
    // Sacral Center
    5: 'sacral', 14: 'sacral', 29: 'sacral', 59: 'sacral', 9: 'sacral', 3: 'sacral', 42: 'sacral', 27: 'sacral', 34: 'sacral',
    // Solar Plexus Center
    6: 'solarPlexus', 37: 'solarPlexus', 22: 'solarPlexus', 36: 'solarPlexus', 25: 'solarPlexus', 17: 'solarPlexus', 49: 'solarPlexus',
    // Root Center
    58: 'root', 38: 'root', 54: 'root', 53: 'root', 60: 'root', 52: 'root', 19: 'root', 39: 'root', 41: 'root'
  };

  // Channel definitions (gate pairs that create channels)
  private static readonly CHANNELS: Record<string, { gates: [number, number], centers: [string, string] }> = {
    '1-8': { gates: [1, 8], centers: ['g', 'throat'] },
    '2-14': { gates: [2, 14], centers: ['g', 'sacral'] },
    '3-60': { gates: [3, 60], centers: ['sacral', 'root'] },
    '4-63': { gates: [4, 63], centers: ['ajna', 'head'] },
    '5-15': { gates: [5, 15], centers: ['sacral', 'g'] },
    '6-59': { gates: [6, 59], centers: ['solarPlexus', 'sacral'] },
    '7-31': { gates: [7, 31], centers: ['g', 'throat'] },
    '9-52': { gates: [9, 52], centers: ['sacral', 'root'] },
    '10-20': { gates: [10, 20], centers: ['g', 'throat'] },
    '11-56': { gates: [11, 56], centers: ['ajna', 'throat'] },
    '12-22': { gates: [12, 22], centers: ['throat', 'solarPlexus'] },
    '13-33': { gates: [13, 33], centers: ['g', 'throat'] },
    '16-48': { gates: [16, 48], centers: ['throat', 'spleen'] },
    '17-62': { gates: [17, 62], centers: ['ajna', 'throat'] },
    '18-58': { gates: [18, 58], centers: ['spleen', 'root'] },
    '19-49': { gates: [19, 49], centers: ['root', 'solarPlexus'] },
    '21-45': { gates: [21, 45], centers: ['heart', 'throat'] },
    '23-43': { gates: [23, 43], centers: ['throat', 'ajna'] },
    '24-61': { gates: [24, 61], centers: ['ajna', 'head'] },
    '25-51': { gates: [25, 51], centers: ['g', 'heart'] },
    '26-44': { gates: [26, 44], centers: ['heart', 'spleen'] },
    '27-50': { gates: [27, 50], centers: ['sacral', 'spleen'] },
    '28-38': { gates: [28, 38], centers: ['spleen', 'root'] },
    '29-46': { gates: [29, 46], centers: ['sacral', 'g'] },
    '30-41': { gates: [30, 41], centers: ['solarPlexus', 'root'] },
    '32-54': { gates: [32, 54], centers: ['spleen', 'root'] },
    '34-57': { gates: [34, 57], centers: ['sacral', 'spleen'] },
    '35-36': { gates: [35, 36], centers: ['throat', 'solarPlexus'] },
    '37-40': { gates: [37, 40], centers: ['solarPlexus', 'heart'] },
    '39-55': { gates: [39, 55], centers: ['root', 'solarPlexus'] },
    '42-53': { gates: [42, 53], centers: ['sacral', 'root'] },
    '47-64': { gates: [47, 64], centers: ['ajna', 'head'] }
  };

  // Motor centers that can create Manifestor energy
  private static readonly MOTOR_CENTERS = ['sacral', 'heart', 'solarPlexus', 'root'];

  /**
   * Calculate current aura influence for a Reflector
   */
  static async calculateAuraInfluence(userChart: HumanDesignChart): Promise<AuraInfluenceResponse> {
    try {
      // Get current lunar gate
      const gateResult = await LunarGateService.getCurrentLunarGate();
      if (!gateResult.success || !gateResult.data) {
        return {
          success: false,
          error: 'Failed to get lunar gate data'
        };
      }

      const lunarGate = gateResult.data;
      
      // Calculate influence
      const influence = this.performInfluenceCalculation(userChart, lunarGate);
      
      // Cache the result
      await this.cacheInfluence(influence);
      
      return {
        success: true,
        influence
      };

    } catch (error) {
      console.error('Failed to calculate aura influence:', error);
      
      // Try to return cached influence
      const cached = await this.getCachedInfluence();
      if (cached) {
        return {
          success: true,
          influence: cached
        };
      }

      return {
        success: false,
        error: 'Failed to calculate aura influence'
      };
    }
  }

  /**
   * Core influence calculation logic
   */
  private static performInfluenceCalculation(userChart: HumanDesignChart, lunarGate: LunarGateData): AuraInfluence {
    // Step 1: Determine which center the lunar gate affects
    const affectedCenter = this.GATE_CENTER_MAP[lunarGate.gate];
    
    // Step 2: Check if lunar gate completes any channels
    const completedChannels = this.findCompletedChannels(userChart.gates, lunarGate.gate);
    
    // Step 3: Determine temporarily defined centers
    const temporaryDefinedCenters = this.calculateTemporaryDefinedCenters(
      userChart.centers,
      affectedCenter,
      completedChannels
    );
    
    // Step 4: Determine aura type based on center definitions
    const auraType = this.determineAuraType(temporaryDefinedCenters);
    
    // Step 5: Calculate influence strength
    const strength = this.calculateInfluenceStrength(
      userChart,
      lunarGate,
      temporaryDefinedCenters,
      completedChannels
    );
    
    // Step 6: Calculate duration
    const duration = this.calculateDuration(lunarGate);
    
    // Step 7: Get guidance text
    const guidance = this.getGuidanceText(auraType, temporaryDefinedCenters);
    
    // Step 8: Calculate next change time
    const nextChange = this.calculateNextChange(lunarGate);

    return {
      type: auraType,
      strength,
      duration,
      activeCenters: temporaryDefinedCenters,
      isInfluenced: auraType !== 'Reflector',
      guidance,
      nextChange
    };
  }

  /**
   * Find channels completed by the lunar gate
   */
  private static findCompletedChannels(userGates: number[], lunarGate: number): string[] {
    const completedChannels: string[] = [];
    
    for (const [channelKey, channelData] of Object.entries(this.CHANNELS)) {
      const [gate1, gate2] = channelData.gates;
      
      // Check if lunar gate completes a channel
      if (gate1 === lunarGate && userGates.includes(gate2)) {
        completedChannels.push(channelKey);
      } else if (gate2 === lunarGate && userGates.includes(gate1)) {
        completedChannels.push(channelKey);
      }
    }
    
    return completedChannels;
  }

  /**
   * Calculate temporarily defined centers
   */
  private static calculateTemporaryDefinedCenters(
    userCenters: HumanDesignChart['centers'],
    affectedCenter: string | undefined,
    completedChannels: string[]
  ): string[] {
    const definedCenters = new Set<string>();
    
    // Add user's naturally defined centers
    Object.entries(userCenters).forEach(([center, isDefined]) => {
      if (isDefined) {
        definedCenters.add(center);
      }
    });
    
    // Add center affected by lunar gate
    if (affectedCenter) {
      definedCenters.add(affectedCenter);
    }
    
    // Add centers from completed channels
    completedChannels.forEach(channelKey => {
      const channelData = this.CHANNELS[channelKey];
      if (channelData) {
        channelData.centers.forEach(center => {
          definedCenters.add(center);
        });
      }
    });
    
    return Array.from(definedCenters);
  }

  /**
   * Determine aura type based on defined centers
   */
  private static determineAuraType(definedCenters: string[]): 'Generator' | 'Manifestor' | 'Projector' | 'Reflector' {
    // No centers defined = pure Reflector state
    if (definedCenters.length === 0) {
      return 'Reflector';
    }
    
    // Sacral defined = Generator
    if (definedCenters.includes('sacral')) {
      return 'Generator';
    }
    
    // Throat connected to motor center = Manifestor
    if (definedCenters.includes('throat')) {
      const hasMotorConnection = this.MOTOR_CENTERS.some(motor => 
        definedCenters.includes(motor) && this.isThroatConnectedToMotor(definedCenters, motor)
      );
      
      if (hasMotorConnection) {
        return 'Manifestor';
      }
    }
    
    // Other centers defined but no sacral or throat-motor connection = Projector
    return 'Projector';
  }

  /**
   * Check if throat is connected to a motor center
   */
  private static isThroatConnectedToMotor(definedCenters: string[], motorCenter: string): boolean {
    // Simplified check - in real implementation, would verify actual channel connections
    const throatMotorChannels = [
      { throat: 'throat', motor: 'heart', channels: ['21-45'] },
      { throat: 'throat', motor: 'solarPlexus', channels: ['12-22', '35-36'] },
      { throat: 'throat', motor: 'sacral', channels: [] }, // No direct connection
      { throat: 'throat', motor: 'root', channels: [] } // No direct connection
    ];
    
    return definedCenters.includes('throat') && definedCenters.includes(motorCenter);
  }

  /**
   * Calculate influence strength (0-100)
   */
  private static calculateInfluenceStrength(
    userChart: HumanDesignChart,
    lunarGate: LunarGateData,
    temporaryDefinedCenters: string[],
    completedChannels: string[]
  ): number {
    let strength = 50; // Base strength
    
    // +10% for each temporarily defined center (max 5 additions = 50%)
    const newCenters = temporaryDefinedCenters.filter(center => !userChart.centers[center as keyof typeof userChart.centers]);
    strength += Math.min(newCenters.length * 10, 50);
    
    // +10% bonus if Sacral or Root center is activated
    if (temporaryDefinedCenters.includes('sacral') || temporaryDefinedCenters.includes('root')) {
      strength += 10;
    }
    
    // +10% bonus if transit amplifies existing defined gate
    if (userChart.gates.includes(lunarGate.gate)) {
      strength += 10;
    }
    
    // +5% for each completed channel
    strength += completedChannels.length * 5;
    
    // Cap at 100%
    return Math.min(strength, 100);
  }

  /**
   * Calculate duration until next change
   */
  private static calculateDuration(lunarGate: LunarGateData): string {
    const now = new Date();
    const endTime = new Date(lunarGate.endTime);
    const diffMs = endTime.getTime() - now.getTime();
    
    if (diffMs <= 0) {
      return 'Ending soon';
    }
    
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    
    if (days > 0) {
      return remainingHours > 0 ? `${days} days ${remainingHours} hours` : `${days} days`;
    } else {
      return `${hours} hours`;
    }
  }

  /**
   * Get guidance text for aura type
   */
  private static getGuidanceText(auraType: string, activeCenters: string[]): string {
    const guidanceMap: Record<string, string> = {
      'Generator': `With Generator energy influencing you today, you may experience increased responsiveness to life's invitations. A clearer sense of what lights you up. More sustainable energy when following your excitement. Trust in your gut reactions and sacral responses.`,
      
      'Manifestor': `Under Manifestor influence, you may feel more initiating energy than usual. This is a time to inform others before taking action. Notice any urges to start new projects or make bold moves. Remember to communicate your intentions clearly.`,
      
      'Projector': `With Projector energy present, you may find yourself naturally guiding others or seeing systems more clearly. Wait for invitations and recognition before sharing your insights. This is a time for wisdom and guidance rather than initiation.`,
      
      'Reflector': `You are in your natural Reflector state, sampling environmental energies without fixed definition. This is a time for pure observation and reflection. Notice how different environments and people affect your energy.`
    };
    
    return guidanceMap[auraType] || guidanceMap['Reflector'];
  }

  /**
   * Calculate when the next influence change will occur
   */
  private static calculateNextChange(lunarGate: LunarGateData): string {
    const endTime = new Date(lunarGate.endTime);
    const now = new Date();
    
    if (endTime <= now) {
      return 'Now';
    }
    
    const options: Intl.DateTimeFormatOptions = {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    };
    
    return endTime.toLocaleDateString('en-US', options);
  }

  /**
   * Cache influence data
   */
  private static async cacheInfluence(influence: AuraInfluence): Promise<void> {
    try {
      const cacheData = {
        ...influence,
        cachedAt: Date.now()
      };
      
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.setItem(this.CACHE_KEY, JSON.stringify(cacheData));
      
      console.log('Aura influence cached successfully');
    } catch (error) {
      console.error('Failed to cache aura influence:', error);
    }
  }

  /**
   * Get cached influence data
   */
  private static async getCachedInfluence(): Promise<AuraInfluence | null> {
    try {
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      const cached = await AsyncStorage.getItem(this.CACHE_KEY);
      
      if (cached) {
        const data = JSON.parse(cached);
        
        // Check if cache is still valid
        if (data.cachedAt && (Date.now() - data.cachedAt) < this.CACHE_DURATION) {
          return data;
        }
      }
    } catch (error) {
      console.error('Failed to get cached aura influence:', error);
    }
    
    return null;
  }

  /**
   * Get upcoming influences for the next 24 hours
   */
  static async getUpcomingInfluences(userChart: HumanDesignChart): Promise<AuraInfluence[]> {
    try {
      const influences: AuraInfluence[] = [];
      const current = await LunarGateService.getCurrentLunarGate();
      
      if (!current.success || !current.data) {
        return influences;
      }

      // Calculate next 4 gate transits (approximately 24 hours)
      for (let i = 1; i <= 4; i++) {
        const nextGate = (current.data.gate + i - 1) % 64 + 1;
        const startTime = new Date(current.data.endTime);
        startTime.setHours(startTime.getHours() + (i - 1) * 6);
        
        const mockLunarGate: LunarGateData = {
          gate: nextGate,
          line: 1,
          position: `${nextGate}.1`,
          startTime: startTime.toISOString(),
          endTime: new Date(startTime.getTime() + 6 * 60 * 60 * 1000).toISOString(),
          duration: 6,
          timestamp: Date.now()
        };
        
        const influence = this.performInfluenceCalculation(userChart, mockLunarGate);
        influences.push(influence);
      }
      
      return influences;
    } catch (error) {
      console.error('Failed to get upcoming influences:', error);
      return [];
    }
  }

  /**
   * Format center names for display
   */
  static formatCenterName(center: string): string {
    const centerMap: Record<string, string> = {
      'head': 'Head',
      'ajna': 'Ajna',
      'throat': 'Throat',
      'g': 'G-Center',
      'heart': 'Heart',
      'spleen': 'Spleen',
      'sacral': 'Sacral',
      'solarPlexus': 'Solar Plexus',
      'root': 'Root'
    };
    
    return centerMap[center] || center;
  }

  /**
   * Get center colors for UI display
   */
  static getCenterColor(center: string): string {
    const colorMap: Record<string, string> = {
      'head': '#9f7aea',
      'ajna': '#4299e1',
      'throat': '#48bb78',
      'g': '#ed8936',
      'heart': '#f56565',
      'spleen': '#38b2ac',
      'sacral': '#f6ad55',
      'solarPlexus': '#fc8181',
      'root': '#ed64a6'
    };
    
    return colorMap[center] || '#718096';
  }
}