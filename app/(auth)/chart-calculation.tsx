import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { User, Calendar, Clock, MapPin, ArrowLeft, CircleHelp as HelpCircle } from 'lucide-react-native';

export default function ChartCalculationScreen() {
  const [formData, setFormData] = useState({
    fullName: '',
    birthDate: '',
    birthTime: '',
    birthLocation: '',
    unknownTime: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.birthDate.trim()) {
      newErrors.birthDate = 'Birth date is required';
    } else {
      // Basic date validation (MM/DD/YYYY format)
      const dateRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/;
      if (!dateRegex.test(formData.birthDate)) {
        newErrors.birthDate = 'Please use MM/DD/YYYY format';
      }
    }

    if (!formData.unknownTime && !formData.birthTime.trim()) {
      newErrors.birthTime = 'Birth time is required (or check "Unknown Time")';
    }

    if (!formData.birthLocation.trim()) {
      newErrors.birthLocation = 'Birth location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateChart = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      // TODO: Integrate with Human Design API
      // Example API call structure:
      const chartData = {
        name: formData.fullName,
        birthDate: formData.birthDate,
        birthTime: formData.unknownTime ? '12:00' : formData.birthTime,
        birthLocation: formData.birthLocation,
        unknownTime: formData.unknownTime,
      };

      console.log('Calculating chart for:', chartData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock response - in real implementation, this would come from the API
      const mockResult = {
        type: 'Reflector', // This would be calculated by the API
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
      };

      // Store chart data (in real app, this would be saved to database)
      console.log('Chart calculated:', mockResult);

      // Navigate based on type
      if (mockResult.type === 'Reflector') {
        router.push('/(auth)/onboarding/welcome-reflector');
      } else {
        router.push({
          pathname: '/(auth)/non-reflector',
          params: { type: mockResult.type }
        });
      }
    } catch (error) {
      Alert.alert('Calculation Failed', 'Unable to calculate your chart. Please check your information and try again.');
    } finally {
      setIsLoading(false);
    }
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
            <Text style={styles.title}>Calculate Your Chart</Text>
            <Text style={styles.subtitle}>We need your birth information to create your Human Design chart</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Full Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Legal Name</Text>
              <View style={styles.inputContainer}>
                <User size={20} color="#a0aec0" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your full name"
                  placeholderTextColor="#a0aec0"
                  value={formData.fullName}
                  onChangeText={(text) => setFormData(prev => ({ ...prev, fullName: text }))}
                  autoCapitalize="words"
                />
              </View>
              {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}
            </View>

            {/* Birth Date */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Birth Date</Text>
              <View style={styles.inputContainer}>
                <Calendar size={20} color="#a0aec0" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="MM/DD/YYYY"
                  placeholderTextColor="#a0aec0"
                  value={formData.birthDate}
                  onChangeText={(text) => setFormData(prev => ({ ...prev, birthDate: text }))}
                  keyboardType="numeric"
                />
              </View>
              {errors.birthDate && <Text style={styles.errorText}>{errors.birthDate}</Text>}
            </View>

            {/* Birth Time */}
            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Birth Time</Text>
                <TouchableOpacity style={styles.helpButton}>
                  <HelpCircle size={16} color="#cbd5e0" />
                </TouchableOpacity>
              </View>
              
              {/* Unknown Time Toggle */}
              <View style={styles.unknownTimeContainer}>
                <Text style={styles.unknownTimeText}>I don't know my birth time</Text>
                <Switch
                  value={formData.unknownTime}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, unknownTime: value }))}
                  trackColor={{ false: '#4a5568', true: '#553c9a' }}
                  thumbColor={formData.unknownTime ? '#f7fafc' : '#cbd5e0'}
                />
              </View>

              {!formData.unknownTime && (
                <View style={styles.inputContainer}>
                  <Clock size={20} color="#a0aec0" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="HH:MM (24-hour format)"
                    placeholderTextColor="#a0aec0"
                    value={formData.birthTime}
                    onChangeText={(text) => setFormData(prev => ({ ...prev, birthTime: text }))}
                    keyboardType="numeric"
                  />
                </View>
              )}
              {errors.birthTime && <Text style={styles.errorText}>{errors.birthTime}</Text>}
            </View>

            {/* Birth Location */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Birth Location</Text>
              <View style={styles.inputContainer}>
                <MapPin size={20} color="#a0aec0" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="City, State/Province, Country"
                  placeholderTextColor="#a0aec0"
                  value={formData.birthLocation}
                  onChangeText={(text) => setFormData(prev => ({ ...prev, birthLocation: text }))}
                  autoCapitalize="words"
                />
              </View>
              {errors.birthLocation && <Text style={styles.errorText}>{errors.birthLocation}</Text>}
            </View>
          </View>

          {/* Info Box */}
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              Your birth information is used to calculate your unique Human Design chart. 
              This data is stored securely and never shared with third parties.
            </Text>
          </View>

          {/* Calculate Button */}
          <TouchableOpacity 
            style={[styles.calculateButton, isLoading && styles.disabledButton]}
            onPress={calculateChart}
            disabled={isLoading}
          >
            <Text style={styles.calculateButtonText}>
              {isLoading ? 'Calculating Chart...' : 'Calculate My Chart'}
            </Text>
          </TouchableOpacity>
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
  form: {
    gap: 24,
    marginBottom: 30,
  },
  inputGroup: {
    gap: 8,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f7fafc',
    marginBottom: 8,
  },
  helpButton: {
    padding: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#f7fafc',
  },
  unknownTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 15,
    marginBottom: 8,
  },
  unknownTimeText: {
    fontSize: 16,
    color: '#cbd5e0',
  },
  errorText: {
    fontSize: 14,
    color: '#fed7d7',
    marginLeft: 20,
  },
  infoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 15,
    marginBottom: 30,
  },
  infoText: {
    fontSize: 14,
    color: '#cbd5e0',
    lineHeight: 20,
    textAlign: 'center',
  },
  calculateButton: {
    backgroundColor: '#f7fafc',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  calculateButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a365d',
  },
});