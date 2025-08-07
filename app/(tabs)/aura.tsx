import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Users, Zap, Heart, Brain, Sun, Moon } from 'lucide-react-native';
import { useAuraInfluence } from '@/hooks/useAuraInfluence';
import { AuraInfluenceService } from '@/services/auraInfluenceService';
import { HumanDesignChart } from '@/types/user';

export default function AuraScreen() {
  // Mock user chart - in real app, this would come from user context/storage
  const [userChart] = useState<HumanDesignChart>({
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
    gates: [1, 13, 25, 46], // Some defined gates for testing
    channels: [],
    birthData: {
      name: 'Sarah Chen',
      date: '1990-03-15',
      time: '14:30',
      location: 'San Francisco, CA',
      unknownTime: false,
    },
  });

  // Use aura influence hook
  const { 
    influence, 
    isLoading, 
    error, 
    refreshInfluence, 
    upcomingInfluences 
  } = useAuraInfluence(userChart);

  // Process upcoming influences to show only unique types with cumulative time
  const processUpcomingInfluences = () => {
    if (!upcomingInfluences || upcomingInfluences.length === 0) {
      // Generate mock upcoming influences for demonstration
      return [
        { type: 'Generator', timeDisplay: '+6h' },
        { type: 'Projector', timeDisplay: '+12h' },
        { type: 'No Influence', timeDisplay: '+18h' }
      ];
    }
    
    const uniqueInfluences = [];
    const seenTypes = new Set();
    let cumulativeHours = 6; // Start with 6 hours (current influence duration)
    
    // Process influences until we have 3 unique types or exhaust the data
    let processedCount = 0;
    while (uniqueInfluences.length < 3 && processedCount < upcomingInfluences.length) {
      const inf = upcomingInfluences[processedCount];
      const displayType = inf.isInfluenced ? inf.type : 'No Influence';
      
      if (!seenTypes.has(displayType)) {
        const days = Math.floor(cumulativeHours / 24);
        const hours = cumulativeHours % 24;
        const timeDisplay = days > 0 
          ? (hours > 0 ? `+${days}d ${hours}h` : `+${days}d`)
          : `+${hours}h`;
        
        uniqueInfluences.push({
          type: displayType,
          timeDisplay
        });
        seenTypes.add(displayType);
      }
      
      cumulativeHours += 6; // Each influence lasts 6 hours
      processedCount++;
    }
    
    // If we still don't have 3 influences, pad with mock data
    while (uniqueInfluences.length < 3) {
      const mockTypes = ['Generator', 'Manifestor', 'Projector', 'No Influence'];
      const remainingTypes = mockTypes.filter(type => !seenTypes.has(type));
      
      if (remainingTypes.length > 0) {
        const mockType = remainingTypes[0];
        const days = Math.floor(cumulativeHours / 24);
        const hours = cumulativeHours % 24;
        const timeDisplay = days > 0 
          ? (hours > 0 ? `+${days}d ${hours}h` : `+${days}d`)
          : `+${hours}h`;
        
        uniqueInfluences.push({
          type: mockType,
          timeDisplay
        });
        seenTypes.add(mockType);
        cumulativeHours += 6;
      } else {
        break; // No more unique types available
      }
    }
    
    return uniqueInfluences;
  };
  
  const upcomingForDisplay = processUpcomingInfluences();
  // All centers for display
  const allCenters = [
    { name: 'Head', key: 'head' },
    { name: 'Ajna', key: 'ajna' },
    { name: 'Throat', key: 'throat' },
    { name: 'G-Center', key: 'g' },
    { name: 'Heart', key: 'heart' },
    { name: 'Spleen', key: 'spleen' },
    { name: 'Sacral', key: 'sacral' },
    { name: 'Solar Plexus', key: 'solarPlexus' },
    { name: 'Root', key: 'root' },
  ];

  // Prepare centers data for display
  const centersForDisplay = allCenters.map(center => {
    const isActive = influence?.activeCenters.includes(center.key) || false;
    return {
      name: AuraInfluenceService.formatCenterName(center.key),
      color: AuraInfluenceService.getCenterColor(center.key),
      active: isActive,
    };
  });

  // Get current influence data or fallback
  const currentInfluence = influence ? {
    type: influence.isInfluenced ? influence.type : 'Reflector State: No Influence',
    strength: influence.strength,
    duration: influence.isInfluenced ? `${influence.duration}` : 'Sampling environmental energies',
    activeCenters: centersForDisplay,
  } : {
    type: 'Loading...',
    strength: 0,
    duration: 'Calculating...',
    activeCenters: centersForDisplay,
  };

  // Handle manual refresh
  const handleRefresh = async () => {
    await refreshInfluence();
  };

  const renderCenter = (center: any) => {
    return (
      <View
        key={center.name}
        style={[
          styles.centerItem,
          { backgroundColor: center.active ? center.color : '#e2e8f0' },
        ]}
      >
        <Text style={[
          styles.centerText,
          { color: center.active ? '#ffffff' : '#718096' },
        ]}>
          {center.name}
        </Text>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2', '#f093fb']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Users size={40} color="#f7fafc" />
          <Text style={styles.headerTitle}>Aura Influence</Text>
          <Text style={styles.headerSubtitle}>
            {isLoading ? 'Loading...' : error ? 'Current Energetic Alignment' : 'Current Energetic Alignment'}
          </Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Error Display */}
        {error && (
          <View style={styles.errorCard}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.learnMoreButton} onPress={handleRefresh}>
              <Text style={styles.learnMoreText}>
                {isLoading ? 'Refreshing...' : 'Refresh Aura Data'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Current Influence */}
        <View style={styles.currentCard}>
          <View style={styles.currentHeader}>
            <View style={styles.typeIndicator}>
              <Zap size={24} color="#553c9a" />
              <Text style={styles.currentType}>
                {isLoading ? 'Loading...' : currentInfluence.type}
              </Text>
            </View>
            {influence?.isInfluenced && (
              <View style={styles.strengthContainer}>
                <Text style={styles.strengthLabel}>Strength</Text>
                <Text style={styles.strengthValue}>{currentInfluence.strength}%</Text>
              </View>
            )}
          </View>
          
          {influence?.isInfluenced && (
            <View style={styles.strengthBar}>
              <View 
                style={[
                  styles.strengthFill,
                  { width: `${currentInfluence.strength}%` }
                ]} 
              />
            </View>
          )}
          
          <Text style={styles.durationText}>
            {influence?.isInfluenced 
              ? `This influence lasts for ${currentInfluence.duration}`
              : currentInfluence.duration
            }
          </Text>
        </View>

        {/* Active Centers */}
        <View style={styles.centersCard}>
          <View style={styles.centersHeader}>
            <Brain size={24} color="#553c9a" />
            <Text style={styles.centersTitle}>
              {influence?.isInfluenced ? 'Active Centers' : 'Centers (No Current Definition)'}
            </Text>
          </View>
          <Text style={styles.centersDescription}>
            {influence?.isInfluenced 
              ? 'As a Reflector, these centers are temporarily defined by current transits:'
              : 'As a Reflector, you currently have no defined centers and are sampling environmental energies:'
            }
          </Text>
          <View style={styles.centersGrid}>
            {currentInfluence.activeCenters.map(renderCenter)}
          </View>
        </View>

        {/* Dynamic Guidance */}
        {influence && (
          <View style={styles.guidanceCard}>
            <View style={styles.guidanceHeader}>
              <Heart size={24} color="#553c9a" />
              <Text style={styles.guidanceTitle}>
                {influence.isInfluenced 
                  ? `${influence.type} Influence Guidance`
                  : 'Reflector State Guidance'
                }
              </Text>
            </View>
            <Text style={styles.guidanceText}>
              {influence.guidance}
            </Text>
            <View style={styles.actionBox}>
              <Text style={styles.actionTitle}>Reflector Action:</Text>
              <Text style={styles.actionText}>
                {influence.isInfluenced 
                  ? `Observe how this ${influence.type} energy feels in your body. Notice what responds with excitement versus what feels heavy or forced.`
                  : 'This is your natural state. Use this time for pure observation and reflection. Notice how different environments and people affect your energy.'
                }
              </Text>
            </View>
          </View>
        )}

        {/* Upcoming Influences */}
        <View style={styles.upcomingCard}>
          <View style={styles.upcomingHeader}>
            <Sun size={24} color="#553c9a" />
            <Text style={styles.upcomingTitle}>Upcoming Influences</Text>
          </View>
          {upcomingForDisplay.length > 0 ? (
            <>
              {upcomingForDisplay.map((influence, index) => (
                <View key={index} style={styles.upcomingItem}>
                  <Text style={styles.upcomingType}>{influence.type}</Text>
                  <Text style={styles.upcomingTime}>{influence.timeDisplay}</Text>
                </View>
              ))}
            </>
          ) : (
            <Text style={styles.noUpcomingText}>
              {isLoading ? 'Loading upcoming influences...' : 'No upcoming unique influences available'}
            </Text>
          )}
        </View>

        {/* Educational Note */}
        <View style={styles.educationCard}>
          <View style={styles.educationHeader}>
            <Moon size={24} color="#553c9a" />
            <Text style={styles.educationTitle}>Understanding Your Aura</Text>
          </View>
          <Text style={styles.educationText}>
            As a Reflector, you don't have a consistent aura. Instead, you take on the 
            energy of your environment and the people around you. The planetary transits 
            create temporary definition in your centers, giving you different energetic 
            experiences throughout your lunar cycle.
          </Text>
          <TouchableOpacity style={styles.learnMoreButton}>
            <Text style={styles.learnMoreText}>Learn More About Reflector Aura</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7fafc',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#f7fafc',
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#cbd5e0',
    marginTop: 5,
  },
  content: {
    padding: 20,
  },
  currentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  currentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  typeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentType: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2d3748',
    marginLeft: 10,
  },
  strengthContainer: {
    alignItems: 'flex-end',
  },
  strengthLabel: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 2,
  },
  strengthValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#553c9a',
  },
  strengthBar: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    marginBottom: 10,
  },
  strengthFill: {
    height: '100%',
    backgroundColor: '#553c9a',
    borderRadius: 4,
  },
  durationText: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
  },
  centersCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  centersHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  centersTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  centersDescription: {
    fontSize: 14,
    color: '#4a5568',
    marginBottom: 15,
  },
  centersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  centerItem: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 8,
  },
  centerText: {
    fontSize: 12,
    fontWeight: '600',
  },
  guidanceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  guidanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  guidanceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  guidanceText: {
    fontSize: 14,
    color: '#4a5568',
    marginBottom: 15,
  },
  guidanceList: {
    marginBottom: 15,
  },
  guidanceItem: {
    fontSize: 14,
    color: '#4a5568',
    marginBottom: 5,
  },
  actionBox: {
    backgroundColor: '#edf2f7',
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#553c9a',
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#553c9a',
    marginBottom: 5,
  },
  actionText: {
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 20,
  },
  upcomingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  upcomingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  upcomingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  upcomingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  upcomingType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
  },
  upcomingTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#553c9a',
  },
  noUpcomingContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  educationCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  educationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  educationTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  educationText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a5568',
    marginBottom: 15,
  },
  learnMoreButton: {
    backgroundColor: '#3182ce',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignItems: 'center',
  },
  learnMoreText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  errorCard: {
    backgroundColor: '#fed7d7',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorText: {
    flex: 1,
    fontSize: 14,
    color: '#742a2a',
    marginRight: 10,
  },
  retryButton: {
    backgroundColor: '#e53e3e',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  noUpcomingText: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});