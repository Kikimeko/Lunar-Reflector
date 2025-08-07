import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Star, Book, Download, Share, Settings, ChevronRight } from 'lucide-react-native';

export default function ProfileScreen() {
  const userProfile = {
    name: 'Sarah Chen',
    type: 'Reflector',
    joinDate: 'January 2024',
    totalCycles: 12,
    completedDecisions: 8,
    journalEntries: 156,
    favoriteEnvironment: 'Nature',
  };

  const achievements = [
    { id: 1, title: 'First Cycle Complete', description: 'Completed your first 28-day cycle', earned: true },
    { id: 2, title: 'Consistent Journaler', description: 'Journaled for 30 consecutive days', earned: true },
    { id: 3, title: 'Environment Explorer', description: 'Tracked 10 different environments', earned: false },
    { id: 4, title: 'Wise Reflector', description: 'Completed 5 major decisions', earned: true },
  ];

  const menuItems = [
    { icon: Book, title: 'Human Design Education', description: 'Learn more about being a Reflector' },
    { icon: Download, title: 'Export Data', description: 'Download your journal and insights' },
    { icon: Share, title: 'Share App', description: 'Tell other Reflectors about Lunar Reflector' },
    { icon: Settings, title: 'Settings', description: 'Customize your app experience' },
  ];

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#553c9a', '#667eea', '#f093fb']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.avatar}>
            <User size={40} color="#553c9a" />
          </View>
          <Text style={styles.headerTitle}>{userProfile.name}</Text>
          <Text style={styles.headerSubtitle}>{userProfile.type}</Text>
          <Text style={styles.joinDate}>Member since {userProfile.joinDate}</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Stats Overview */}
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Your Journey</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userProfile.totalCycles}</Text>
              <Text style={styles.statLabel}>Cycles</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userProfile.completedDecisions}</Text>
              <Text style={styles.statLabel}>Decisions</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userProfile.journalEntries}</Text>
              <Text style={styles.statLabel}>Journal Entries</Text>
            </View>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.achievementsCard}>
          <View style={styles.achievementsHeader}>
            <Star size={24} color="#553c9a" />
            <Text style={styles.achievementsTitle}>Achievements</Text>
          </View>
          {achievements.map((achievement) => (
            <View key={achievement.id} style={styles.achievementItem}>
              <View style={[
                styles.achievementIcon,
                { backgroundColor: achievement.earned ? '#48bb78' : '#e2e8f0' }
              ]}>
                <Star size={16} color={achievement.earned ? '#ffffff' : '#a0aec0'} />
              </View>
              <View style={styles.achievementInfo}>
                <Text style={[
                  styles.achievementTitle,
                  { color: achievement.earned ? '#2d3748' : '#a0aec0' }
                ]}>
                  {achievement.title}
                </Text>
                <Text style={styles.achievementDescription}>{achievement.description}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Reflector Insights */}
        <View style={styles.insightsCard}>
          <Text style={styles.insightsTitle}>Your Reflector Profile</Text>
          <View style={styles.insightsList}>
            <View style={styles.insightItem}>
              <Text style={styles.insightLabel}>Favorite Environment:</Text>
              <Text style={styles.insightValue}>{userProfile.favoriteEnvironment}</Text>
            </View>
            <View style={styles.insightItem}>
              <Text style={styles.insightLabel}>Decision Success Rate:</Text>
              <Text style={styles.insightValue}>87%</Text>
            </View>
            <View style={styles.insightItem}>
              <Text style={styles.insightLabel}>Most Active Center:</Text>
              <Text style={styles.insightValue}>Solar Plexus</Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <View style={styles.menuItemContent}>
                <View style={styles.menuIcon}>
                  <item.icon size={24} color="#553c9a" />
                </View>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuDescription}>{item.description}</Text>
                </View>
              </View>
              <ChevronRight size={20} color="#a0aec0" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Reflector Quote */}
        <View style={styles.quoteCard}>
          <Text style={styles.quoteText}>
            "The Reflector is here to sample life and reflect back the health of the 
            community. You are the barometer of your environment, offering a unique 
            perspective that others cannot see."
          </Text>
          <Text style={styles.quoteAuthor}>- Human Design System</Text>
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
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#f7fafc',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#cbd5e0',
    marginBottom: 5,
  },
  joinDate: {
    fontSize: 14,
    color: '#e2e8f0',
  },
  content: {
    padding: 20,
  },
  statsCard: {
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
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 20,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#553c9a',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#718096',
  },
  achievementsCard: {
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
  achievementsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  achievementsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  achievementIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  achievementDescription: {
    fontSize: 14,
    color: '#718096',
  },
  insightsCard: {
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
  insightsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 15,
  },
  insightsList: {
    gap: 10,
  },
  insightItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  insightLabel: {
    fontSize: 14,
    color: '#718096',
  },
  insightValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2d3748',
  },
  menuCard: {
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
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#edf2f7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 2,
  },
  menuDescription: {
    fontSize: 14,
    color: '#718096',
  },
  quoteCard: {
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
  quoteText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4a5568',
    fontStyle: 'italic',
    marginBottom: 15,
    textAlign: 'center',
  },
  quoteAuthor: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    fontWeight: '600',
  },
});