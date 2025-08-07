import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Moon, Star, Heart } from 'lucide-react-native';

export default function WelcomeScreen() {
  return (
    <LinearGradient
      colors={['#1a365d', '#2d3748', '#553c9a']}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Logo/Brand Section */}
        <View style={styles.logoSection}>
          <View style={styles.logoContainer}>
            <Moon size={60} color="#f7fafc" />
            <Star size={30} color="#cbd5e0" style={styles.starAccent} />
          </View>
          <Text style={styles.appName}>Lunar Reflector</Text>
          <Text style={styles.tagline}>Your Human Design Journey Begins</Text>
        </View>

        {/* Hero Content */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Discover Your Unique Design</Text>
          <Text style={styles.heroDescription}>
            Unlock the wisdom of your Human Design chart and learn how to navigate 
            life in alignment with your authentic self.
          </Text>
        </View>

        {/* Features Preview */}
        <View style={styles.featuresSection}>
          <View style={styles.featureItem}>
            <Moon size={24} color="#cbd5e0" />
            <Text style={styles.featureText}>28-Day Lunar Cycles</Text>
          </View>
          <View style={styles.featureItem}>
            <Heart size={24} color="#cbd5e0" />
            <Text style={styles.featureText}>Decision Support</Text>
          </View>
          <View style={styles.featureItem}>
            <Star size={24} color="#cbd5e0" />
            <Text style={styles.featureText}>Energy Tracking</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => router.push('/(auth)/register')}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => router.push('/(auth)/login')}
          >
            <Text style={styles.secondaryButtonText}>I Already Have an Account</Text>
          </TouchableOpacity>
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
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  starAccent: {
    position: 'absolute',
    top: -10,
    right: -15,
  },
  appName: {
    fontSize: 32,
    fontWeight: '700',
    color: '#f7fafc',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#cbd5e0',
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '600',
    color: '#f7fafc',
    textAlign: 'center',
    marginBottom: 16,
  },
  heroDescription: {
    fontSize: 16,
    color: '#e2e8f0',
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresSection: {
    marginBottom: 40,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  featureText: {
    fontSize: 16,
    color: '#e2e8f0',
    marginLeft: 16,
  },
  actionSection: {
    gap: 16,
  },
  primaryButton: {
    backgroundColor: '#f7fafc',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a365d',
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: '#cbd5e0',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#cbd5e0',
  },
});