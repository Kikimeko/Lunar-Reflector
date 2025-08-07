import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft, Target, TrendingUp, Heart, Moon } from 'lucide-react-native';

export default function PersonalizationScreen() {
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);

  const preferences = [
    {
      id: 'decision-support',
      title: 'Decision Support',
      description: 'Help with major life decisions using the 28-day cycle',
      icon: Target,
      color: '#3182ce',
    },
    {
      id: 'energy-tracking',
      title: 'Energy Tracking',
      description: 'Monitor your energy patterns and environmental influences',
      icon: TrendingUp,
      color: '#48bb78',
    },
    {
      id: 'emotional-insight',
      title: 'Emotional Insight',
      description: 'Understand your emotional responses and patterns',
      icon: Heart,
      color: '#f56565',
    },
    {
      id: 'lunar-awareness',
      title: 'Lunar Cycle Awareness',
      description: 'Daily guidance based on your current lunar cycle day',
      icon: Moon,
      color: '#553c9a',
    },
  ];

  const togglePreference = (preferenceId: string) => {
    setSelectedPreferences(prev => {
      if (prev.includes(preferenceId)) {
        return prev.filter(id => id !== preferenceId);
      } else {
        return [...prev, preferenceId];
      }
    });
  };

  const handleComplete = () => {
    if (selectedPreferences.length === 0) return;

    // TODO: Store personalization preferences
    console.log('Selected preferences:', selectedPreferences);
    
    // Complete onboarding and navigate to main app
    router.replace('/(tabs)');
  };

  return (
    <LinearGradient
      colors={['#1a365d', '#2d3748', '#553c9a']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <ArrowLeft size={24} color="#f7fafc" />
            </TouchableOpacity>
            <Text style={styles.title}>Personalize Your Experience</Text>
            <Text style={styles.subtitle}>
              What would you like help with most? Select all that apply.
            </Text>
          </View>

          {/* Preferences */}
          <View style={styles.preferencesSection}>
            {preferences.map((preference) => {
              const IconComponent = preference.icon;
              const isSelected = selectedPreferences.includes(preference.id);
              
              return (
                <TouchableOpacity
                  key={preference.id}
                  style={[
                    styles.preferenceCard,
                    isSelected && styles.selectedPreference,
                  ]}
                  onPress={() => togglePreference(preference.id)}
                >
                  <View style={styles.preferenceHeader}>
                    <View style={[styles.iconContainer, { backgroundColor: preference.color }]}>
                      <IconComponent size={24} color="#ffffff" />
                    </View>
                    <View style={styles.preferenceInfo}>
                      <Text style={[
                        styles.preferenceTitle,
                        isSelected && styles.selectedText,
                      ]}>
                        {preference.title}
                      </Text>
                      <Text style={[
                        styles.preferenceDescription,
                        isSelected && styles.selectedDescription,
                      ]}>
                        {preference.description}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={[
                    styles.checkbox,
                    isSelected && styles.checkedBox,
                  ]}>
                    {isSelected && (
                      <View style={styles.checkmark} />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Info Section */}
          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>Your Reflector Journey</Text>
            <Text style={styles.infoText}>
              Based on your selections, we'll customize your daily guidance, 
              notifications, and insights to support your unique Reflector path. 
              You can always adjust these preferences later in your profile.
            </Text>
          </View>

          {/* Complete Button */}
          <View style={styles.actionSection}>
            <TouchableOpacity 
              style={[
                styles.completeButton,
                selectedPreferences.length === 0 && styles.disabledButton,
              ]}
              onPress={handleComplete}
              disabled={selectedPreferences.length === 0}
            >
              <Text style={styles.completeButtonText}>Complete Setup</Text>
            </TouchableOpacity>
            
            <Text style={styles.progressText}>Step 4 of 4</Text>
            
            {selectedPreferences.length === 0 && (
              <Text style={styles.selectionHint}>
                Please select at least one area of focus
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 0,
    padding: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#f7fafc',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#cbd5e0',
    textAlign: 'center',
    lineHeight: 22,
  },
  preferencesSection: {
    gap: 16,
    marginBottom: 30,
  },
  preferenceCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedPreference: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderColor: '#f7fafc',
  },
  preferenceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  preferenceInfo: {
    flex: 1,
  },
  preferenceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e2e8f0',
    marginBottom: 4,
  },
  selectedText: {
    color: '#f7fafc',
  },
  preferenceDescription: {
    fontSize: 14,
    color: '#cbd5e0',
    lineHeight: 18,
  },
  selectedDescription: {
    color: '#e2e8f0',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#cbd5e0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedBox: {
    backgroundColor: '#f7fafc',
    borderColor: '#f7fafc',
  },
  checkmark: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#1a365d',
  },
  infoSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f7fafc',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#cbd5e0',
    lineHeight: 20,
  },
  actionSection: {
    alignItems: 'center',
    gap: 12,
  },
  completeButton: {
    backgroundColor: '#f7fafc',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 25,
    alignItems: 'center',
    width: '100%',
  },
  disabledButton: {
    opacity: 0.5,
  },
  completeButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a365d',
  },
  progressText: {
    fontSize: 14,
    color: '#cbd5e0',
  },
  selectionHint: {
    fontSize: 14,
    color: '#fed7d7',
    textAlign: 'center',
  },
});