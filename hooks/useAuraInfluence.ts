import { useState, useEffect, useCallback, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { AuraInfluence, AuraInfluenceService } from '@/services/auraInfluenceService';
import { HumanDesignChart } from '@/types/user';

export interface UseAuraInfluenceReturn {
  influence: AuraInfluence | null;
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refreshInfluence: () => Promise<void>;
  upcomingInfluences: AuraInfluence[];
}

export function useAuraInfluence(userChart: HumanDesignChart | undefined): UseAuraInfluenceReturn {
  const [influence, setInfluence] = useState<AuraInfluence | null>(null);
  const [upcomingInfluences, setUpcomingInfluences] = useState<AuraInfluence[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  
  // Use ref to store lastUpdated to prevent infinite re-renders
  const lastUpdatedRef = useRef<Date | null>(null);
  const mountedRef = useRef<boolean>(false);
  
  // Update ref whenever lastUpdated state changes
  useEffect(() => {
    lastUpdatedRef.current = lastUpdated;
  }, [lastUpdated]);

  /**
   * Load aura influence data
   */
  const loadAuraInfluence = useCallback(async () => {
    if (!userChart) {
      if (mountedRef.current) {
        setIsLoading(false);
      }
      return;
    }

    try {
      if (mountedRef.current) {
        setError(null);
      }

      const result = await AuraInfluenceService.calculateAuraInfluence(userChart);
      
      if (result.success && result.influence) {
        if (mountedRef.current) {
          setInfluence(result.influence);
          setLastUpdated(new Date());
        }
        
        // Load upcoming influences
        const upcoming = await AuraInfluenceService.getUpcomingInfluences(userChart);
        if (mountedRef.current) {
          setUpcomingInfluences(upcoming);
        }
      } else {
        if (mountedRef.current) {
          setError(result.error || 'Failed to calculate aura influence');
          setInfluence(null);
        }
      }
    } catch (err) {
      console.error('Failed to load aura influence:', err);
      if (mountedRef.current) {
        setError('Failed to load aura influence data');
        setInfluence(null);
      }
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [userChart]);

  /**
   * Refresh aura influence data
   */
  const refreshInfluence = useCallback(async () => {
    if (!userChart) return;

    try {
      if (mountedRef.current) {
        setError(null);
      }

      const result = await AuraInfluenceService.calculateAuraInfluence(userChart);
      
      if (result.success && result.influence) {
        if (mountedRef.current) {
          setInfluence(result.influence);
          setLastUpdated(new Date());
        }
        
        // Refresh upcoming influences
        const upcoming = await AuraInfluenceService.getUpcomingInfluences(userChart);
        if (mountedRef.current) {
          setUpcomingInfluences(upcoming);
        }
      } else {
        if (mountedRef.current) {
          setError(result.error || 'Failed to refresh aura influence');
        }
      }
    } catch (err) {
      console.error('Failed to refresh aura influence:', err);
      if (mountedRef.current) {
        setError('Failed to refresh aura influence data');
      }
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [userChart]);

  /**
   * Handle app state changes
   */
  const handleAppStateChange = useCallback((nextAppState: AppStateStatus) => {
    if (nextAppState === 'active' && userChart) {
      // App came to foreground, check if we need to refresh
      const now = Date.now();
      const lastUpdateTime = lastUpdatedRef.current?.getTime() || 0;
      const hoursSinceUpdate = (now - lastUpdateTime) / (1000 * 60 * 60);
      
      // Refresh if more than 6 hours old
      if (hoursSinceUpdate > 6) {
        refreshInfluence();
      }
    }
  }, [refreshInfluence, userChart]);

  /**
   * Initialize hook
   */
  useEffect(() => {
    mountedRef.current = true;
    
    if (userChart) {
      loadAuraInfluence();
    }
    
    // Listen for app state changes
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    
    return () => {
      mountedRef.current = false;
      subscription?.remove();
    };
  }, [loadAuraInfluence, handleAppStateChange, userChart]);

  /**
   * Set up periodic refresh timer
   */
  useEffect(() => {
    if (!userChart) return;

    const setupPeriodicRefresh = () => {
      // Refresh every 6 hours
      const intervalId = setInterval(() => {
        refreshInfluence();
      }, 6 * 60 * 60 * 1000);
      
      return () => clearInterval(intervalId);
    };

    const cleanup = setupPeriodicRefresh();
    return cleanup;
  }, [refreshInfluence, userChart]);

  return {
    influence,
    isLoading,
    error,
    lastUpdated,
    refreshInfluence,
    upcomingInfluences
  };
}