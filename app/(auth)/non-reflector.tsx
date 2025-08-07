import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { ExternalLink, BookOpen, Users, ArrowLeft, Star } from 'lucide-react-native';

export default function NonReflectorScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();

  const resources = [
    {
      title: 'Jovian Archive',
      description: 'Official Human Design System resources and courses',
      url: 'https://www.jovianarchive.com',
      icon: BookOpen,
    },
    {
      title: 'MyHumanDesign',
      description: 'Free chart generation and basic information',
      url: 'https://www.myhumandesign.com',
      icon: Star,
    },
    {
      title: 'Human Design Community',
      description: 'Connect with others and learn more about your type',
      url: 'https://www.humandesigncommunity.com',
      icon: Users,
    },
  ];

  const getTypeDescription = (designType: string) => {
    switch (designType) {
      case 'Generator':
        return 'Generators are the life force of the planet, designed to respond to life and find satisfaction through their work.';
      case 'Manifestor':
        return 'Manifestors are here to initiate and impact others, designed to act independently and inform before taking action.';
      case 'Projector':
        return 'Projectors are natural guides and leaders, designed to wait for invitations and share their wisdom.';
      default:
        return 'Each Human Design type has unique gifts and strategies for navigating life.';
    }
  };

  const openResource = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error('Failed to open URL:', error);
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
            <Text style={styles.title}>Your Human Design Type</Text>
          </View>

          {/* Type Display */}
          <View style={styles.typeSection}>
            <View style={styles.typeCard}>
              <Text style={styles.typeTitle}>You are a</Text>
              <Text style={styles.typeName}>{type}</Text>
              <Text style={styles.typeDescription}>
                {getTypeDescription(type || '')}
              </Text>
            </View>
          </View>

          {/* App Focus Message */}
          <View style={styles.messageSection}>
            <Text style={styles.messageTitle}>About Lunar Reflector</Text>
            <Text style={styles.messageText}>
              This app is specifically designed to support Reflectors in their unique 
              28-day lunar decision-making process. Since your type is {type}, we invite 
              you to explore these Human Design resources that are better suited for your journey.
            </Text>
          </View>

          {/* Resources */}
          <View style={styles.resourcesSection}>
            <Text style={styles.resourcesTitle}>Recommended Resources</Text>
            {resources.map((resource, index) => {
              const IconComponent = resource.icon;
              
              return (
                <TouchableOpacity
                  key={index}
                  style={styles.resourceCard}
                  onPress={() => openResource(resource.url)}
                >
                  <View style={styles.resourceContent}>
                    <View style={styles.resourceIcon}>
                      <IconComponent size={24} color="#553c9a" />
                    </View>
                    <View style={styles.resourceInfo}>
                      <Text style={styles.resourceTitle}>{resource.title}</Text>
                      <Text style={styles.resourceDescription}>{resource.description}</Text>
                    </View>
                  </View>
                  <ExternalLink size={20} color="#a0aec0" />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Bookmark Option */}
          <View style={styles.bookmarkSection}>
            <Text style={styles.bookmarkTitle}>Know a Reflector?</Text>
            <Text style={styles.bookmarkText}>
              Bookmark this app to share with any Reflectors in your life. 
              They'll appreciate having a tool designed specifically for their unique design.
            </Text>
            <TouchableOpacity style={styles.bookmarkButton}>
              <Text style={styles.bookmarkButtonText}>Bookmark for Later</Text>
            </TouchableOpacity>
          </View>

          {/* Back to Welcome */}
          <TouchableOpacity 
            style={styles.backToWelcomeButton}
            onPress={() => router.push('/(auth)/welcome')}
          >
            <Text style={styles.backToWelcomeText}>Back to Welcome</Text>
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
  },
  typeSection: {
    marginBottom: 30,
  },
  typeCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  typeTitle: {
    fontSize: 18,
    color: '#cbd5e0',
    marginBottom: 8,
  },
  typeName: {
    fontSize: 36,
    fontWeight: '700',
    color: '#f7fafc',
    marginBottom: 16,
  },
  typeDescription: {
    fontSize: 16,
    color: '#e2e8f0',
    textAlign: 'center',
    lineHeight: 24,
  },
  messageSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  messageTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f7fafc',
    marginBottom: 12,
  },
  messageText: {
    fontSize: 14,
    color: '#cbd5e0',
    lineHeight: 20,
  },
  resourcesSection: {
    marginBottom: 30,
  },
  resourcesTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#f7fafc',
    marginBottom: 20,
    textAlign: 'center',
  },
  resourceCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  resourceContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  resourceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f7fafc',
    marginBottom: 4,
  },
  resourceDescription: {
    fontSize: 14,
    color: '#cbd5e0',
    lineHeight: 18,
  },
  bookmarkSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    alignItems: 'center',
  },
  bookmarkTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f7fafc',
    marginBottom: 12,
  },
  bookmarkText: {
    fontSize: 14,
    color: '#cbd5e0',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  bookmarkButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  bookmarkButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f7fafc',
  },
  backToWelcomeButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  backToWelcomeText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#cbd5e0',
  },
});