import { AuraInfluenceService } from './auraInfluenceService';
import { LunarGateService } from './lunarGateService';
import { BackgroundTaskService } from './backgroundTaskService';
import { HumanDesignChart } from '@/types/user';

export class AuraInfluenceTestService {
  /**
   * Test suite for aura influence functionality
   */
  static async runAllTests(): Promise<void> {
    console.log('🌟 Starting Aura Influence Test Suite...\n');

    await this.testLunarGateRetrieval();
    await this.testInfluenceCalculation();
    await this.testCenterMapping();
    await this.testAuraTypeDetection();
    await this.testStrengthCalculation();
    await this.testDurationCalculation();
    await this.testDatabaseOperations();
    await this.testErrorHandling();

    console.log('✅ All aura influence tests completed!\n');
  }

  /**
   * Test lunar gate data retrieval
   */
  static async testLunarGateRetrieval(): Promise<void> {
    console.log('🌙 Testing Lunar Gate Retrieval...');
    
    try {
      const result = await LunarGateService.getCurrentLunarGate();
      
      if (result.success && result.data) {
        console.log(`✅ Lunar Gate Test Passed`);
        console.log(`   Gate: ${result.data.gate}.${result.data.line}`);
        console.log(`   Source: ${result.source}`);
        console.log(`   Duration: ${result.data.duration} hours`);
      } else {
        console.log(`❌ Lunar Gate Test Failed: ${result.error}`);
      }
    } catch (error) {
      console.log(`❌ Lunar Gate Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test influence calculation with mock data
   */
  static async testInfluenceCalculation(): Promise<void> {
    console.log('⚡ Testing Influence Calculation...');
    
    try {
      const mockChart: HumanDesignChart = {
        type: 'Reflector',
        profile: '6/2',
        authority: 'Lunar Cycle',
        centers: {
          head: false,
          ajna: false,
          throat: false,
          g: false,
          heart: false,
          spleen: false,
          sacral: false,
          solarPlexus: false,
          root: false,
        },
        gates: [1, 13, 25, 46],
        channels: [],
        birthData: {
          name: 'Test User',
          date: '1990-01-01',
          time: '12:00',
          location: 'Test City',
          unknownTime: false,
        },
      };

      const result = await AuraInfluenceService.calculateAuraInfluence(mockChart);
      
      if (result.success && result.influence) {
        console.log(`✅ Influence Calculation Test Passed`);
        console.log(`   Type: ${result.influence.type}`);
        console.log(`   Strength: ${result.influence.strength}%`);
        console.log(`   Active Centers: ${result.influence.activeCenters.length}`);
        console.log(`   Is Influenced: ${result.influence.isInfluenced}`);
      } else {
        console.log(`❌ Influence Calculation Test Failed: ${result.error}`);
      }
    } catch (error) {
      console.log(`❌ Influence Calculation Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test center mapping accuracy
   */
  static async testCenterMapping(): Promise<void> {
    console.log('🎯 Testing Center Mapping...');
    
    try {
      // Test known gate-to-center mappings
      const testCases = [
        { gate: 1, expectedCenter: 'g' },
        { gate: 5, expectedCenter: 'sacral' },
        { gate: 12, expectedCenter: 'throat' },
        { gate: 64, expectedCenter: 'head' },
      ];

      let passed = 0;
      for (const testCase of testCases) {
        const center = (AuraInfluenceService as any).GATE_CENTER_MAP[testCase.gate];
        if (center === testCase.expectedCenter) {
          passed++;
        } else {
          console.log(`   ❌ Gate ${testCase.gate}: expected ${testCase.expectedCenter}, got ${center}`);
        }
      }

      if (passed === testCases.length) {
        console.log(`✅ Center Mapping Test Passed (${passed}/${testCases.length})`);
      } else {
        console.log(`⚠️  Center Mapping Test: ${passed}/${testCases.length} passed`);
      }
    } catch (error) {
      console.log(`❌ Center Mapping Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test aura type detection logic
   */
  static async testAuraTypeDetection(): Promise<void> {
    console.log('🔮 Testing Aura Type Detection...');
    
    try {
      const testCases = [
        { centers: [], expectedType: 'Reflector' },
        { centers: ['sacral'], expectedType: 'Generator' },
        { centers: ['throat', 'heart'], expectedType: 'Manifestor' },
        { centers: ['ajna', 'spleen'], expectedType: 'Projector' },
      ];

      let passed = 0;
      for (const testCase of testCases) {
        const auraType = (AuraInfluenceService as any).determineAuraType(testCase.centers);
        if (auraType === testCase.expectedType) {
          passed++;
        } else {
          console.log(`   ❌ Centers ${testCase.centers.join(',')}: expected ${testCase.expectedType}, got ${auraType}`);
        }
      }

      if (passed === testCases.length) {
        console.log(`✅ Aura Type Detection Test Passed (${passed}/${testCases.length})`);
      } else {
        console.log(`⚠️  Aura Type Detection Test: ${passed}/${testCases.length} passed`);
      }
    } catch (error) {
      console.log(`❌ Aura Type Detection Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test strength calculation
   */
  static async testStrengthCalculation(): Promise<void> {
    console.log('💪 Testing Strength Calculation...');
    
    try {
      // This would test the strength calculation logic
      // For now, just verify it returns a valid percentage
      const mockChart: HumanDesignChart = {
        type: 'Reflector',
        profile: '6/2',
        authority: 'Lunar Cycle',
        centers: {
          head: false,
          ajna: false,
          throat: false,
          g: false,
          heart: false,
          spleen: false,
          sacral: false,
          solarPlexus: false,
          root: false,
        },
        gates: [1, 13],
        channels: [],
        birthData: {
          name: 'Test User',
          date: '1990-01-01',
          time: '12:00',
          location: 'Test City',
          unknownTime: false,
        },
      };

      const result = await AuraInfluenceService.calculateAuraInfluence(mockChart);
      
      if (result.success && result.influence) {
        const strength = result.influence.strength;
        if (strength >= 0 && strength <= 100) {
          console.log(`✅ Strength Calculation Test Passed`);
          console.log(`   Calculated strength: ${strength}%`);
        } else {
          console.log(`❌ Strength Calculation Test Failed: Invalid strength ${strength}%`);
        }
      } else {
        console.log(`❌ Strength Calculation Test Failed: ${result.error}`);
      }
    } catch (error) {
      console.log(`❌ Strength Calculation Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test duration calculation
   */
  static async testDurationCalculation(): Promise<void> {
    console.log('⏰ Testing Duration Calculation...');
    
    try {
      const result = await LunarGateService.getCurrentLunarGate();
      
      if (result.success && result.data) {
        const duration = (AuraInfluenceService as any).calculateDuration(result.data);
        
        if (typeof duration === 'string' && duration.length > 0) {
          console.log(`✅ Duration Calculation Test Passed`);
          console.log(`   Duration: ${duration}`);
        } else {
          console.log(`❌ Duration Calculation Test Failed: Invalid duration`);
        }
      } else {
        console.log(`❌ Duration Calculation Test Failed: No gate data`);
      }
    } catch (error) {
      console.log(`❌ Duration Calculation Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test database operations
   */
  static async testDatabaseOperations(): Promise<void> {
    console.log('🗄️  Testing Database Operations...');
    
    try {
      // Test manual gate update
      const updateSuccess = await BackgroundTaskService.triggerManualGateUpdate();
      console.log(`   Manual gate update: ${updateSuccess ? 'Success' : 'Failed'}`);
      
      // Test database retrieval
      const dbData = await BackgroundTaskService.getLunarGateFromDatabase();
      
      if (dbData && dbData.Current_Lunar_Gate) {
        console.log('✅ Database Test Passed');
        console.log(`   Stored gate: ${dbData.Current_Lunar_Gate}.${dbData.gate_line}`);
        console.log(`   Last updated: ${dbData.last_updated}`);
      } else {
        console.log('❌ Database Test Failed: No gate data found');
      }
    } catch (error) {
      console.log(`❌ Database Test Error: ${error}`);
    }
    
    console.log('');
  }

  /**
   * Test error handling
   */
  static async testErrorHandling(): Promise<void> {
    console.log('⚠️  Testing Error Handling...');
    
    try {
      // Test with invalid chart data
      const invalidChart = {} as HumanDesignChart;
      const result = await AuraInfluenceService.calculateAuraInfluence(invalidChart);
      
      if (!result.success || result.error) {
        console.log('✅ Error Handling Test Passed');
        console.log(`   Gracefully handled invalid input`);
      } else {
        console.log('⚠️  Error Handling Test: Should have failed with invalid input');
      }
    } catch (error) {
      console.log(`✅ Error Handling Test Passed: Caught exception`);
    }
    
    console.log('');
  }

  /**
   * Generate comprehensive test report
   */
  static async generateTestReport(): Promise<string> {
    const report = {
      timestamp: new Date().toISOString(),
      tests: {
        lunarGate: false,
        influenceCalculation: false,
        centerMapping: false,
        auraTypeDetection: false,
        strengthCalculation: false,
        durationCalculation: false,
        database: false,
        errorHandling: false
      },
      currentData: {
        lunarGate: 'Unknown',
        influenceType: 'Unknown',
        strength: 0,
        activeCenters: 0
      }
    };

    try {
      // Test lunar gate
      const gateResult = await LunarGateService.getCurrentLunarGate();
      report.tests.lunarGate = gateResult.success;
      if (gateResult.data) {
        report.currentData.lunarGate = `${gateResult.data.gate}.${gateResult.data.line}`;
      }

      // Test influence calculation
      const mockChart: HumanDesignChart = {
        type: 'Reflector',
        profile: '6/2',
        authority: 'Lunar Cycle',
        centers: {
          head: false, ajna: false, throat: false, g: false, heart: false,
          spleen: false, sacral: false, solarPlexus: false, root: false,
        },
        gates: [1, 13],
        channels: [],
        birthData: { name: 'Test', date: '1990-01-01', time: '12:00', location: 'Test', unknownTime: false },
      };

      const influenceResult = await AuraInfluenceService.calculateAuraInfluence(mockChart);
      report.tests.influenceCalculation = influenceResult.success;
      if (influenceResult.influence) {
        report.currentData.influenceType = influenceResult.influence.type;
        report.currentData.strength = influenceResult.influence.strength;
        report.currentData.activeCenters = influenceResult.influence.activeCenters.length;
      }

      return JSON.stringify(report, null, 2);
    } catch (error) {
      return `Test report generation failed: ${error}`;
    }
  }
}