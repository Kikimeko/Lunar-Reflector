import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Moon, Star, Sparkles } from 'lucide-react-native';

export default function WelcomeReflectorScreen() {
  return (
    <LinearGradient
      colors={['#1a365d', '#2d3748', '#553c9a']}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Animated Moon Icon */}
        <View style={styles.iconSection}>
          <View style={styles.moonContainer}>
            <Moon size={80} color="#f7fafc" />
            <Star size={24} color="#cbd5e0" style={styles.star1} />
            <Star size={16} color="#e2e8f0" style={styles.star2} />
            <Sparkles size={20} color="#cbd5e0" style={styles.star3} />
          </View>
        </View>

        {/* Welcome Message */}
        <View style={styles.messageSection}>
          <Text style={styles.welcomeText}>Welcome, fellow lunar traveler 🌕</Text>
          <Text style={styles.mainMessage}>
            You are a <Text style={styles.highlight}>Reflector</Text> — a rare and wise observer of the world.
          </Text>
          <Text style={styles.subMessage}>
            This app was designed just for you, to help you understand and honor your unique rhythm.
          </Text>
        </View>

        {/* Reflector Info */}
        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Your Unique Gifts</Text>
            <View style={styles.giftsList}>
              <Text style={styles.giftItem}>🌙 Lunar decision-making wisdom</Text>
              <Text style={styles.giftItem}>✨ Environmental sensitivity</Text>
              <Text style={styles.giftItem}>🔮 Community health barometer</Text>
              <Text style={styles.giftItem}>💫 Sampling life's experiences</Text>
            </View>
          </View>
        </View>

        {/* Continue Button */}
        <View style={styles.actionSection}>
          <TouchableOpacity 
            style={styles.continueButton}
            onPress={() => router.push('/(auth)/onboarding/decision-assessment')}
          >
            <Text style={styles.continueButtonText}>Begin Your Journey</Text>
          </TouchableOpacity>
          
          <Text style={styles.progressText}>Step 1 of 4</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
    justifyContent: 'space-between',
  },
  iconSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  moonContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  star1: {
    position: 'absolute',
    top: -10,
    right: -20,
  },
  star2: {
    position: 'absolute',
    bottom: -5,
    left: -25,
  },
  star3: {
    position: 'absolute',
    top: 20,
    left: -30,
  },
  messageSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#f7fafc',
    textAlign: 'center',
    marginBottom: 20,
  },
  mainMessage: {
    fontSize: 20,
    color: '#e2e8f0',
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 16,
  },
  highlight: {
    color: '#f7fafc',
    fontWeight: '700',
  },
  subMessage: {
    fontSize: 16,
    color: '#cbd5e0',
    textAlign: 'center',
    lineHeight: 24,
  },
  infoSection: {
    marginBottom: 40,
  },
  infoCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f7fafc',
    textAlign: 'center',
    marginBottom: 20,
  },
  giftsList: {
    gap: 12,
  },
  giftItem: {
    fontSize: 16,
    color: '#e2e8f0',
    lineHeight: 24,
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