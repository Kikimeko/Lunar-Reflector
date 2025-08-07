import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft, TrendingUp, TrendingDown, Minus } from 'lucide-react-native';

export default function EnergyPatternsScreen() {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [details, setDetails] = useState('');

  const energyOptions = [
    {
      id: 'yes',
      title: 'Yes, I notice patterns',
      description: 'I\'ve observed my energy or mood changing throughout the month',
      icon: TrendingUp,
      color: '#48bb78',
    },
    {
      id: 'no',
      title: 'No, I haven\'t noticed',
      description: 'I haven\'t paid attention to monthly energy patterns',
      icon: Minus,
      color: '#718096',
    },
    {
      id: 'unsure',
      title: 'I\'m not sure',
      description: 'I might have patterns but haven\'t tracked them consciously',
      icon: TrendingDown,
      color: '#ed8936',
    },
  ];

  const handleContinue = () => {
    if (!selectedOption) return;

    // TODO: Store energy pattern data
    console.log('Energy awareness:', selectedOption, 'Details:', details);
    
    router.push('/(auth)/onboarding/personalization');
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
            <Text style={styles.title}>Energy Patterns</Text>
            <Text style={styles.subtitle}>
              Reflectors are naturally attuned to lunar cycles and environmental energies
            </Text>
          </View>

          {/* Question */}
          <View style={styles.questionSection}>
            <Text style={styles.question}>
              Have you noticed your energy or mood shifting throughout the month?
            </Text>
          </View>

          {/* Options */}
          <View style={styles.optionsSection}>
            {energyOptions.map((option) => {
              const IconComponent = option.icon;
              const isSelected = selectedOption === option.id;
              
              return (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionCard,
                    isSelected && styles.selectedOption,
                  ]}
                  onPress={() => setSelectedOption(option.id)}
                >
                  <View style={styles.optionHeader}>
                    <View style={[styles.iconContainer, { backgroundColor: option.color }]}>
                      <IconComponent size={24} color="#ffffff" />
                    </View>
                    <Text style={[
                      styles.optionTitle,
                      isSelected && styles.selectedText,
                    ]}>
                      {option.title}
                    </Text>
                  </View>
                  <Text style={[
                    styles.optionDescription,
                    isSelected && styles.selectedDescription,
                  ]}>
                    {option.description}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Details */}
          {selectedOption && (
            <View style={styles.detailsSection}>
              <Text style={styles.detailsLabel}>
                {selectedOption === 'yes' 
                  ? 'What patterns have you noticed? (Optional)'
                  : 'Any additional thoughts about your energy patterns? (Optional)'
                }
              </Text>
              <View style={styles.textAreaContainer}>
                <TextInput
                  style={styles.textArea}
                  placeholder={
                    selectedOption === 'yes' 
                      ? 'Describe the energy patterns you\'ve observed...'
                      : 'Share any thoughts about your energy or mood...'
                  }
                  placeholderTextColor="#a0aec0"
                  value={details}
                  onChangeText={setDetails}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              </View>
            </View>
          )}

          {/* Educational Note */}
          <View style={styles.educationSection}>
            <Text style={styles.educationTitle}>Did you know?</Text>
            <Text style={styles.educationText}>
              Reflectors are designed to make decisions over a full lunar cycle (28 days). 
              This app will help you track these natural rhythms and make decisions in 
              alignment with your unique design.
            </Text>
          </View>

          {/* Continue Button */}
          <View style={styles.actionSection}>
            <TouchableOpacity 
              style={[
                styles.continueButton,
                !selectedOption && styles.disabledButton,
              ]}
              onPress={handleContinue}
              disabled={!selectedOption}
            >
              <Text style={styles.continueButtonText}>Continue</Text>
            </TouchableOpacity>
            
            <Text style={styles.progressText}>Step 3 of 4</Text>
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
  questionSection: {
    marginBottom: 30,
  },
  question: {
    fontSize: 20,
    fontWeight: '600',
    color: '#f7fafc',
    textAlign: 'center',
    lineHeight: 28,
  },
  optionsSection: {
    gap: 16,
    marginBottom: 30,
  },
  optionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  selectedOption: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderColor: '#f7fafc',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e2e8f0',
  },
  selectedText: {
    color: '#f7fafc',
  },
  optionDescription: {
    fontSize: 14,
    color: '#cbd5e0',
    lineHeight: 20,
  },
  selectedDescription: {
    color: '#e2e8f0',
  },
  detailsSection: {
    marginBottom: 30,
  },
  detailsLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#f7fafc',
    marginBottom: 12,
  },
  textAreaContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  textArea: {
    padding: 16,
    fontSize: 16,
    color: '#f7fafc',
    minHeight: 100,
  },
  educationSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  educationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f7fafc',
    marginBottom: 8,
  },
  educationText: {
    fontSize: 14,
    color: '#cbd5e0',
    lineHeight: 20,
  },
  actionSection: {
    alignItems: 'center',
    gap: 16,
  },
  continueButton: {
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
  continueButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a365d',
  },
  progressText: {
    fontSize: 14,
    color: '#cbd5e0',
  },
});