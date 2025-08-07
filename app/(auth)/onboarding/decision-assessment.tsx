import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft, Clock, Zap, Moon } from 'lucide-react-native';

export default function DecisionAssessmentScreen() {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [elaboration, setElaboration] = useState('');

  const decisionOptions = [
    {
      id: 'quickly',
      title: 'Quickly',
      description: 'I tend to make decisions fast, often going with my first instinct',
      icon: Zap,
      color: '#f56565',
    },
    {
      id: 'intuitively',
      title: 'Intuitively',
      description: 'I rely on my gut feelings and inner knowing',
      icon: Moon,
      color: '#553c9a',
    },
    {
      id: 'overtime',
      title: 'After Some Time',
      description: 'I need time to think things through and consider all angles',
      icon: Clock,
      color: '#3182ce',
    },
  ];

  const handleContinue = () => {
    if (!selectedOption) return;

    // TODO: Store assessment data
    console.log('Decision style:', selectedOption, 'Elaboration:', elaboration);
    
    router.push('/(auth)/onboarding/energy-patterns');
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
            <Text style={styles.title}>Decision Making</Text>
            <Text style={styles.subtitle}>
              Understanding your current decision-making patterns helps us personalize your experience
            </Text>
          </View>

          {/* Question */}
          <View style={styles.questionSection}>
            <Text style={styles.question}>
              How do you usually make decisions — quickly, intuitively, or after some time?
            </Text>
          </View>

          {/* Options */}
          <View style={styles.optionsSection}>
            {decisionOptions.map((option) => {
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

          {/* Elaboration */}
          {selectedOption && (
            <View style={styles.elaborationSection}>
              <Text style={styles.elaborationLabel}>
                Would you like to share more about your decision-making process? (Optional)
              </Text>
              <View style={styles.textAreaContainer}>
                <TextInput
                  style={styles.textArea}
                  placeholder="Tell us more about how you make decisions..."
                  placeholderTextColor="#a0aec0"
                  value={elaboration}
                  onChangeText={setElaboration}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              </View>
            </View>
          )}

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
            
            <Text style={styles.progressText}>Step 2 of 4</Text>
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
  elaborationSection: {
    marginBottom: 30,
  },
  elaborationLabel: {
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