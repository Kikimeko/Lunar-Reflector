import { useState, useEffect, useCallback, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LunarPhaseService, LunarPhaseResponse } from '@/services/lunarPhaseService';
import { BackgroundTaskService } from '@/services/backgroundTaskService';

export interface UseLunarPhaseReturn {
  currentPhase: string;
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refreshPhase: () => Promise<void>;
  source: 'api' | 'cache' | 'fallback' | 'database';
}

export function useLunarPhase(): UseLunarPhaseReturn {
  const [currentPhase, setCurrentPhase] = useState<string>('Loading...');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [source, setSource] = useState<'api' | 'cache' | 'fallback' | 'database'>('database');
  
  // Use ref to store lastUpdated to prevent infinite re-renders
  const lastUpdatedRef = useRef<Date | null>(null);
  const mountedRef = useRef<boolean>(false);
  
  // Update ref whenever lastUpdated state changes
  useEffect(() => {
    lastUpdatedRef.current = lastUpdated;
  }, [lastUpdated]);

  /**
   * Load lunar phase data
   */
  const loadLunarPhase = useCallback(async () => {
    try {
      if (mountedRef.current) {
        setError(null);
      }

      // First, try to get from database
      const dbData = await BackgroundTaskService.getLunarPhaseFromDatabase();
      
      if (dbData && dbData.Current_Lunar_Phase) {
        if (mountedRef.current) {
          setCurrentPhase(dbData.Current_Lunar_Phase);
          setLastUpdated(new Date(dbData.last_updated));
          setSource('database');
          setIsLoading(false);
        }

        // Check if data is recent (within last 25 hours to account for timezone changes)
        const lastUpdate = new Date(dbData.last_updated);
        const hoursOld = (Date.now() - lastUpdate.getTime()) / (1000 * 60 * 60);
        
        if (hoursOld > 25) {
          // Data is old, try to refresh in background
          refreshPhaseInBackground();
        }
        
        return;
      }

      // If no database data, fetch fresh data
      await refreshPhase();
      
    } catch (err) {
      console.error('Failed to load lunar phase:', err);
      if (mountedRef.current) {
        setError('Failed to load lunar phase data');
        setCurrentPhase('Unknown');
        setIsLoading(false);
      }
    }
  }, []);

  /**
   * Refresh lunar phase data
   */
  const refreshPhase = useCallback(async () => {
    try {
      if (mountedRef.current) {
        setError(null);
      }

      const result: LunarPhaseResponse = await LunarPhaseService.getCurrentLunarPhase();
      
      if (result.success && result.data) {
        if (mountedRef.current) {
          setCurrentPhase(result.data.phase);
          setLastUpdated(new Date(result.data.timestamp));
          setSource(result.source);
        }
        
        // Update database with fresh data
        if (result.source === 'api') {
          await updateDatabase(result.data);
        }
      } else {
        if (mountedRef.current) {
          setError(result.error || 'Failed to get lunar phase');
        }
        
        // Try to use any available cached data
        const dbData = await BackgroundTaskService.getLunarPhaseFromDatabase();
        if (dbData && dbData.Current_Lunar_Phase) {
          if (mountedRef.current) {
            setCurrentPhase(dbData.Current_Lunar_Phase);
            setLastUpdated(new Date(dbData.last_updated));
            setSource('database');
          }
        } else {
          if (mountedRef.current) {
            setCurrentPhase('Unknown');
          }
        }
      }
    } catch (err) {
      console.error('Failed to refresh lunar phase:', err);
      if (mountedRef.current) {
        setError('Failed to refresh lunar phase data');
      }
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  /**
   * Refresh phase in background without loading state
   */
  const refreshPhaseInBackground = useCallback(async () => {
    try {
      const result: LunarPhaseResponse = await LunarPhaseService.getCurrentLunarPhase();
      
      if (result.success && result.data) {
        if (mountedRef.current) {
          setCurrentPhase(result.data.phase);
          setLastUpdated(new Date(result.data.timestamp));
          setSource(result.source);
        }
        
        if (result.source === 'api') {
          await updateDatabase(result.data);
        }
      }
    } catch (err) {
      console.error('Background refresh failed:', err);
    }
  }, []);

  /**
   * Update database with new phase data
   */
  const updateDatabase = async (phaseData: any) => {
    try {
      
      const lunarCycleData = {
        Current_Lunar_Phase: phaseData.phase,
        illumination: phaseData.illumination,
        age: phaseData.age,
        last_updated: new Date().toISOString(),
        timestamp: Date.now()
      };

      await AsyncStorage.setItem('Lunar_Cycle', JSON.stringify(lunarCycleData));
    } catch (error) {
      console.error('Failed to update database:', error);
    }
  };

  /**
   * Handle app state changes
   */
  const handleAppStateChange = useCallback((nextAppState: AppStateStatus) => {
    if (nextAppState === 'active') {
      // App came to foreground, check if we need to refresh
      const now = Date.now();
      const lastUpdateTime = lastUpdatedRef.current?.getTime() || 0;
      const hoursSinceUpdate = (now - lastUpdateTime) / (1000 * 60 * 60);
      
      // Refresh if more than 12 hours old
      if (hoursSinceUpdate > 12) {
        refreshPhaseInBackground();
      }
    }
  }, [refreshPhaseInBackground]);

  /**
   * Initialize hook
   */
  useEffect(() => {
    mountedRef.current = true;
    
    loadLunarPhase();
    
    // Listen for app state changes
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    
    return () => {
      mountedRef.current = false;
      subscription?.remove();
    };
  }, [loadLunarPhase, handleAppStateChange]);

  /**
   * Set up daily refresh timer
   */
  useEffect(() => {
    const setupDailyRefresh = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 1, 0, 0); // 00:01 tomorrow
      
      const msUntilMidnight = tomorrow.getTime() - now.getTime();
      
      const timeoutId = setTimeout(() => {
        refreshPhase();
        
        // Set up recurring daily refresh
        const intervalId = setInterval(refreshPhase, 24 * 60 * 60 * 1000); // Every 24 hours
        
        return () => clearInterval(intervalId);
      }, msUntilMidnight);
      
      return () => clearTimeout(timeoutId);
    };

    const cleanup = setupDailyRefresh();
    return cleanup;
  }, [refreshPhase]);

  return {
    currentPhase,
    isLoading,
    error,
    lastUpdated,
    refreshPhase,
    source
  };
}