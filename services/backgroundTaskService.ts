import * as TaskManager from 'expo-task-manager';
import { Platform } from 'react-native';
import * as BackgroundFetch from 'expo-background-fetch';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LunarPhaseService } from './lunarPhaseService';
import { LunarGateService } from './lunarGateService';

const LUNAR_PHASE_TASK = 'lunar-phase-update';
const LUNAR_GATE_TASK = 'lunar-gate-update';

export class BackgroundTaskService {
  /**
   * Initialize background task for lunar phase updates
   */
  static async initializeLunarPhaseTask(): Promise<void> {
    // Background tasks are not supported on web
    if (Platform.OS === 'web') {
      console.warn('Background tasks not supported on web platform');
      return;
    }

    try {
      // Define the background task
      TaskManager.defineTask(LUNAR_PHASE_TASK, async () => {
        try {
          console.log('Background task: Updating lunar phase...');
          
          const result = await LunarPhaseService.getCurrentLunarPhase();
          
          if (result.success && result.data) {
            // Store in database
            await this.updateLunarPhaseInDatabase(result.data);
            console.log('Background task: Lunar phase updated successfully');
            
            return BackgroundFetch.BackgroundFetchResult.NewData;
          } else {
            console.error('Background task: Failed to get lunar phase');
            return BackgroundFetch.BackgroundFetchResult.Failed;
          }
        } catch (error) {
          console.error('Background task error:', error);
          return BackgroundFetch.BackgroundFetchResult.Failed;
        }
      });

      // Register the background fetch task
      await BackgroundFetch.registerTaskAsync(LUNAR_PHASE_TASK, {
        minimumInterval: 24 * 60 * 60, // 24 hours in seconds
        stopOnTerminate: false,
        startOnBoot: true,
      });

      console.log('Lunar phase background task registered successfully');
    } catch (error) {
      console.error('Failed to initialize lunar phase background task:', error);
    }

    // Also initialize lunar gate task
    await this.initializeLunarGateTask();
  }

  /**
   * Initialize background task for lunar gate updates
   */
  static async initializeLunarGateTask(): Promise<void> {
    // Background tasks are not supported on web
    if (Platform.OS === 'web') {
      console.warn('Lunar gate background tasks not supported on web platform');
      return;
    }

    try {
      // Define the background task
      TaskManager.defineTask(LUNAR_GATE_TASK, async () => {
        try {
          console.log('Background task: Updating lunar gate...');
          
          const result = await LunarGateService.getCurrentLunarGate();
          
          if (result.success && result.data) {
            // Store in database
            await this.updateLunarGateInDatabase(result.data);
            console.log('Background task: Lunar gate updated successfully');
            
            return BackgroundFetch.BackgroundFetchResult.NewData;
          } else {
            console.error('Background task: Failed to get lunar gate');
            return BackgroundFetch.BackgroundFetchResult.Failed;
          }
        } catch (error) {
          console.error('Background task error:', error);
          return BackgroundFetch.BackgroundFetchResult.Failed;
        }
      });

      // Register the background fetch task (every 6 hours)
      await BackgroundFetch.registerTaskAsync(LUNAR_GATE_TASK, {
        minimumInterval: 6 * 60 * 60, // 6 hours in seconds
        stopOnTerminate: false,
        startOnBoot: true,
      });

      console.log('Lunar gate background task registered successfully');
    } catch (error) {
      console.error('Failed to initialize lunar gate background task:', error);
    }
  }

  /**
   * Check if background task is registered
   */
  static async isTaskRegistered(): Promise<boolean> {
    try {
      const isRegistered = await TaskManager.isTaskRegisteredAsync(LUNAR_PHASE_TASK);
      const isGateRegistered = await TaskManager.isTaskRegisteredAsync(LUNAR_GATE_TASK);
      return isRegistered && isGateRegistered;
    } catch (error) {
      console.error('Error checking task registration:', error);
      return false;
    }
  }

  /**
   * Unregister background task
   */
  static async unregisterTask(): Promise<void> {
    try {
      await TaskManager.unregisterTaskAsync(LUNAR_PHASE_TASK);
      await TaskManager.unregisterTaskAsync(LUNAR_GATE_TASK);
      console.log('Lunar phase background task unregistered');
    } catch (error) {
      console.error('Failed to unregister background task:', error);
    }
  }

  /**
   * Update lunar phase in database
   */
  private static async updateLunarPhaseInDatabase(phaseData: any): Promise<void> {
    try {
      // Store in AsyncStorage as primary storage
      
      const lunarCycleData = {
        Current_Lunar_Phase: phaseData.phase,
        illumination: phaseData.illumination,
        age: phaseData.age,
        last_updated: new Date().toISOString(),
        timestamp: Date.now()
      };

      await AsyncStorage.setItem('Lunar_Cycle', JSON.stringify(lunarCycleData));
      
      console.log('Lunar phase stored in database:', lunarCycleData.Current_Lunar_Phase);
    } catch (error) {
      console.error('Failed to update lunar phase in database:', error);
    }
  }

  /**
   * Update lunar gate in database
   */
  private static async updateLunarGateInDatabase(gateData: any): Promise<void> {
    try {
      // Store in AsyncStorage as primary storage
      
      const lunarGateData = {
        Current_Lunar_Gate: gateData.gate,
        gate_line: gateData.line,
        gate_position: gateData.position,
        start_time: gateData.startTime,
        end_time: gateData.endTime,
        duration: gateData.duration,
        last_updated: new Date().toISOString(),
        timestamp: Date.now()
      };

      await AsyncStorage.setItem('Lunar_Gate', JSON.stringify(lunarGateData));
      
      console.log('Lunar gate stored in database:', lunarGateData.Current_Lunar_Gate);
    } catch (error) {
      console.error('Failed to update lunar gate in database:', error);
    }
  }

  /**
   * Get current lunar phase from database
   */
  static async getLunarPhaseFromDatabase(): Promise<any> {
    try {
      const data = await AsyncStorage.getItem('Lunar_Cycle');
      
      if (data) {
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Failed to get lunar phase from database:', error);
    }
    
    return null;
  }

  /**
   * Get current lunar gate from database
   */
  static async getLunarGateFromDatabase(): Promise<any> {
    try {
      const data = await AsyncStorage.getItem('Lunar_Gate');
      
      if (data) {
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Failed to get lunar gate from database:', error);
    }
    
    return null;
  }

  /**
   * Manual update trigger (for testing or immediate updates)
   */
  static async triggerManualUpdate(): Promise<boolean> {
    try {
      console.log('Manual lunar phase update triggered...');
      
      const result = await LunarPhaseService.getCurrentLunarPhase();
      
      if (result.success && result.data) {
        await this.updateLunarPhaseInDatabase(result.data);
        
        // Also update lunar gate
        const gateResult = await LunarGateService.getCurrentLunarGate();
        if (gateResult.success && gateResult.data) {
          await this.updateLunarGateInDatabase(gateResult.data);
        }
        
        console.log('Manual update completed successfully');
        return true;
      } else {
        console.error('Manual update failed:', result.error);
        return false;
      }
    } catch (error) {
      console.error('Manual update error:', error);
      return false;
    }
  }

  /**
   * Manual gate update trigger
   */
  static async triggerManualGateUpdate(): Promise<boolean> {
    try {
      console.log('Manual lunar gate update triggered...');
      
      const result = await LunarGateService.getCurrentLunarGate();
      
      if (result.success && result.data) {
        await this.updateLunarGateInDatabase(result.data);
        console.log('Manual gate update completed successfully');
        return true;
      } else {
        console.error('Manual gate update failed:', result.error);
        return false;
      }
    } catch (error) {
      console.error('Manual gate update error:', error);
      return false;
    }
  }
}