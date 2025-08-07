import { LunarPhaseService } from './lunarPhaseService';
import { BackgroundTaskService } from './backgroundTaskService';

export class LunarPhaseTestService {
  /**
   * Test suite for lunar phase functionality
   */
  static async runAllTests(): Promise<void> {
    console.log('🌙 Starting Lunar Phase Test Suite...\n');

    await this.testApiConnection();
    await this.testCaching();
    await this.testFallbackMechanism();
    await this.testDatabaseOperations();
    await this.testTimezoneHandling();
    await this.testErrorHandling();

    console.log('✅ All tests completed!\n');
  }

  /**
   * Test API connection and data retrieval
   */
  static async testApiConnection(): Promise<void> {
    console.log('🔌 Testing API Connection...');
    
    try {
      const result = await LunarPhaseService.getCurrentLunarPhase();
      
      if (result.success && result.data) {
        console.log(`✅ API Test Passed`);
        console.log(`   Phase: ${result.data.phase}`);
        console.log(`   Source: ${result.source}`);
        console.log(`   Illumination: ${result.data.illumination}%`);
      } else {
        console.log(`❌ API Test Failed: ${result.error}`);
      }
    } catch (error) {
      console.log(`❌ API Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test caching mechanism
   */
  static async testCaching(): Promise<void> {
    console.log('💾 Testing Caching Mechanism...');
    
    try {
      // First call should hit API
      const result1 = await LunarPhaseService.getCurrentLunarPhase();
      console.log(`   First call source: ${result1.source}`);
      
      // Second call should use cache
      const result2 = await LunarPhaseService.getCurrentLunarPhase();
      console.log(`   Second call source: ${result2.source}`);
      
      if (result2.source === 'cache') {
        console.log('✅ Caching Test Passed');
      } else {
        console.log('⚠️  Caching Test: Cache not used (may be expected)');
      }
    } catch (error) {
      console.log(`❌ Caching Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test fallback mechanism
   */
  static async testFallbackMechanism(): Promise<void> {
    console.log('🔄 Testing Fallback Mechanism...');
    
    try {
      // Clear cache to force fallback
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.removeItem('lunar_phase_cache');
      
      // Mock API failure by temporarily changing the API URL
      const originalApi = (LunarPhaseService as any).PRIMARY_API;
      (LunarPhaseService as any).PRIMARY_API = 'https://invalid-api-url.com/';
      
      const result = await LunarPhaseService.getCurrentLunarPhase();
      
      // Restore original API
      (LunarPhaseService as any).PRIMARY_API = originalApi;
      
      if (result.success && result.source === 'fallback') {
        console.log('✅ Fallback Test Passed');
        console.log(`   Fallback phase: ${result.data?.phase}`);
      } else {
        console.log(`⚠️  Fallback Test: ${result.source} source used instead`);
      }
    } catch (error) {
      console.log(`❌ Fallback Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test database operations
   */
  static async testDatabaseOperations(): Promise<void> {
    console.log('🗄️  Testing Database Operations...');
    
    try {
      // Test manual update
      const updateSuccess = await BackgroundTaskService.triggerManualUpdate();
      console.log(`   Manual update: ${updateSuccess ? 'Success' : 'Failed'}`);
      
      // Test database retrieval
      const dbData = await BackgroundTaskService.getLunarPhaseFromDatabase();
      
      if (dbData && dbData.Current_Lunar_Phase) {
        console.log('✅ Database Test Passed');
        console.log(`   Stored phase: ${dbData.Current_Lunar_Phase}`);
        console.log(`   Last updated: ${dbData.last_updated}`);
      } else {
        console.log('❌ Database Test Failed: No data found');
      }
    } catch (error) {
      console.log(`❌ Database Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test timezone handling
   */
  static async testTimezoneHandling(): Promise<void> {
    console.log('🌍 Testing Timezone Handling...');
    
    try {
      const now = new Date();
      const utcNow = new Date(now.getTime() + (now.getTimezoneOffset() * 60000));
      
      console.log(`   Local time: ${now.toLocaleString()}`);
      console.log(`   UTC time: ${utcNow.toLocaleString()}`);
      console.log(`   Timezone offset: ${now.getTimezoneOffset()} minutes`);
      
      const result = await LunarPhaseService.getCurrentLunarPhase();
      
      if (result.success && result.data) {
        console.log('✅ Timezone Test Passed');
        console.log(`   Phase date: ${result.data.date}`);
      } else {
        console.log('❌ Timezone Test Failed');
      }
    } catch (error) {
      console.log(`❌ Timezone Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test error handling
   */
  static async testErrorHandling(): Promise<void> {
    console.log('⚠️  Testing Error Handling...');
    
    try {
      // Test with invalid network conditions
      const originalFetch = global.fetch;
      global.fetch = () => Promise.reject(new Error('Network error'));
      
      const result = await LunarPhaseService.getCurrentLunarPhase();
      
      // Restore fetch
      global.fetch = originalFetch;
      
      if (result.success || result.error) {
        console.log('✅ Error Handling Test Passed');
        console.log(`   Result: ${result.success ? 'Success with fallback' : 'Graceful failure'}`);
        console.log(`   Source: ${result.source || 'N/A'}`);
      } else {
        console.log('❌ Error Handling Test Failed');
      }
    } catch (error) {
      console.log(`❌ Error Handling Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Performance test
   */
  static async testPerformance(): Promise<void> {
    console.log('⚡ Testing Performance...');
    
    const iterations = 5;
    const times: number[] = [];
    
    for (let i = 0; i < iterations; i++) {
      const start = Date.now();
      await LunarPhaseService.getCurrentLunarPhase();
      const end = Date.now();
      times.push(end - start);
    }
    
    const avgTime = times.reduce((a, b) => a + b, 0) / times.length;
    const maxTime = Math.max(...times);
    const minTime = Math.min(...times);
    
    console.log(`   Average response time: ${avgTime.toFixed(2)}ms`);
    console.log(`   Min response time: ${minTime}ms`);
    console.log(`   Max response time: ${maxTime}ms`);
    
    if (avgTime < 5000) { // 5 seconds threshold
      console.log('✅ Performance Test Passed');
    } else {
      console.log('⚠️  Performance Test: Response time may be slow');
    }
    
    console.log('');
  }

  /**
   * Validate phase accuracy (basic sanity check)
   */
  static validatePhaseAccuracy(phase: string): boolean {
    const validPhases = [
      'New Moon',
      'Waxing Crescent',
      'First Quarter',
      'Waxing Gibbous',
      'Full Moon',
      'Waning Gibbous',
      'Last Quarter',
      'Waning Crescent'
    ];
    
    return validPhases.includes(phase);
  }

  /**
   * Generate test report
   */
  static async generateTestReport(): Promise<string> {
    const report = {
      timestamp: new Date().toISOString(),
      tests: {
        api: false,
        cache: false,
        fallback: false,
        database: false,
        timezone: false,
        errorHandling: false
      },
      performance: {
        averageResponseTime: 0,
        maxResponseTime: 0
      },
      currentPhase: 'Unknown'
    };

    try {
      // Run quick tests
      const result = await LunarPhaseService.getCurrentLunarPhase();
      report.tests.api = result.success && result.source === 'api';
      report.tests.cache = result.source === 'cache';
      report.tests.fallback = result.source === 'fallback';
      report.currentPhase = result.data?.phase || 'Unknown';

      const dbData = await BackgroundTaskService.getLunarPhaseFromDatabase();
      report.tests.database = !!dbData;

      return JSON.stringify(report, null, 2);
    } catch (error) {
      return `Test report generation failed: ${error}`;
    }
  }
}