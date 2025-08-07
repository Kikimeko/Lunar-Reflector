import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, MapPin, Heart, TrendingUp, Settings, Moon, Sun } from 'lucide-react-native';

export default function InsightsScreen() {
  const environmentalInsights = [
    {
      location: 'Home Office',
      visits: 15,
      avgMood: 8.2,
      bestTimes: ['9:00 AM', '3:00 PM'],
      trend: 'Positive',
    },
    {
      location: 'Coffee Shop',
      visits: 8,
      avgMood: 6.5,
      bestTimes: ['10:00 AM', '2:00 PM'],
      trend: 'Neutral',
    },
    {
      location: 'Park',
      visits: 12,
      avgMood: 9.1,
      bestTimes: ['7:00 AM', '6:00 PM'],
      trend: 'Very Positive',
    },
  ];

  const moodPatterns = [
    { day: 'Monday', mood: 7.2 },
    { day: 'Tuesday', mood: 8.1 },
    { day: 'Wednesday', mood: 6.8 },
    { day: 'Thursday', mood: 7.9 },
    { day: 'Friday', mood: 8.5 },
    { day: 'Saturday', mood: 9.2 },
    { day: 'Sunday', mood: 8.0 },
  ];

  const notificationSettings = {
    dailyReflection: true,
    environmentCheck: true,
    decisionReminders: true,
    lunarPhase: false,
    auraShifts: true,
  };

  const getMoodColor = (mood: number) => {
    if (mood >= 8) return '#48bb78';
    if (mood >= 6) return '#ed8936';
    return '#f56565';
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#4299e1', '#553c9a', '#667eea']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Bell size={40} color="#f7fafc" />
          <Text style={styles.headerTitle}>Insights & Notifications</Text>
          <Text style={styles.headerSubtitle}>Patterns & Awareness</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Environmental Insights */}
        <View style={styles.insightsCard}>
          <View style={styles.insightsHeader}>
            <MapPin size={24} color="#553c9a" />
            <Text style={styles.insightsTitle}>Environmental Insights</Text>
          </View>
          <Text style={styles.insightsDescription}>
            Your energy patterns across different locations this month:
          </Text>
          
          {environmentalInsights.map((insight, index) => (
            <View key={index} style={styles.environmentCard}>
              <View style={styles.environmentHeader}>
                <Text style={styles.environmentName}>{insight.location}</Text>
                <View style={styles.moodBadge}>
                  <Text style={styles.moodText}>{insight.avgMood}/10</Text>
                </View>
              </View>
              
              <View style={styles.environmentStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Visits</Text>
                  <Text style={styles.statValue}>{insight.visits}</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Trend</Text>
                  <Text style={[
                    styles.statValue,
                    { color: getMoodColor(insight.avgMood) }
                  ]}>
                    {insight.trend}
                  </Text>
                </View>
              </View>
              
              <View style={styles.bestTimes}>
                <Text style={styles.bestTimesLabel}>Best Times:</Text>
                <View style={styles.timesList}>
                  {insight.bestTimes.map((time, timeIndex) => (
                    <View key={timeIndex} style={styles.timeTag}>
                      <Text style={styles.timeText}>{time}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Mood Patterns */}
        <View style={styles.patternsCard}>
          <View style={styles.patternsHeader}>
            <Heart size={24} color="#553c9a" />
            <Text style={styles.patternsTitle}>Weekly Mood Patterns</Text>
          </View>
          <Text style={styles.patternsDescription}>
            Your emotional patterns throughout the week:
          </Text>
          
          <View style={styles.moodChart}>
            {moodPatterns.map((pattern, index) => (
              <View key={index} style={styles.moodDay}>
                <View style={styles.moodBar}>
                  <View 
                    style={[
                      styles.moodFill,
                      { 
                        height: `${(pattern.mood / 10) * 100}%`,
                        backgroundColor: getMoodColor(pattern.mood)
                      }
                    ]} 
                  />
                </View>
                <Text style={styles.dayLabel}>{pattern.day.slice(0, 3)}</Text>
                <Text style={styles.moodValue}>{pattern.mood}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Notification Settings */}
        <View style={styles.settingsCard}>
          <View style={styles.settingsHeader}>
            <Settings size={24} color="#553c9a" />
            <Text style={styles.settingsTitle}>Notification Settings</Text>
          </View>
          
          <View style={styles.settingsList}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Sun size={20} color="#ed8936" />
                <View style={styles.settingText}>
                  <Text style={styles.settingName}>Daily Reflection</Text>
                  <Text style={styles.settingDescription}>Evening check-in prompts</Text>
                </View>
              </View>
              <Switch 
                value={notificationSettings.dailyReflection}
                onValueChange={() => {}}
                trackColor={{ false: '#e2e8f0', true: '#553c9a' }}
                thumbColor={notificationSettings.dailyReflection ? '#ffffff' : '#f4f3f4'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <MapPin size={20} color="#3182ce" />
                <View style={styles.settingText}>
                  <Text style={styles.settingName}>Environment Check</Text>
                  <Text style={styles.settingDescription}>Location awareness prompts</Text>
                </View>
              </View>
              <Switch 
                value={notificationSettings.environmentCheck}
                onValueChange={() => {}}
                trackColor={{ false: '#e2e8f0', true: '#553c9a' }}
                thumbColor={notificationSettings.environmentCheck ? '#ffffff' : '#f4f3f4'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Bell size={20} color="#48bb78" />
                <View style={styles.settingText}>
                  <Text style={styles.settingName}>Decision Reminders</Text>
                  <Text style={styles.settingDescription}>Check-ins for active decisions</Text>
                </View>
              </View>
              <Switch 
                value={notificationSettings.decisionReminders}
                onValueChange={() => {}}
                trackColor={{ false: '#e2e8f0', true: '#553c9a' }}
                thumbColor={notificationSettings.decisionReminders ? '#ffffff' : '#f4f3f4'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Moon size={20} color="#553c9a" />
                <View style={styles.settingText}>
                  <Text style={styles.settingName}>Lunar Phase Updates</Text>
                  <Text style={styles.settingDescription}>New moon and full moon alerts</Text>
                </View>
              </View>
              <Switch 
                value={notificationSettings.lunarPhase}
                onValueChange={() => {}}
                trackColor={{ false: '#e2e8f0', true: '#553c9a' }}
                thumbColor={notificationSettings.lunarPhase ? '#ffffff' : '#f4f3f4'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <TrendingUp size={20} color="#f56565" />
                <View style={styles.settingText}>
                  <Text style={styles.settingName}>Aura Shifts</Text>
                  <Text style={styles.settingDescription}>Significant energy changes</Text>
                </View>
              </View>
              <Switch 
                value={notificationSettings.auraShifts}
                onValueChange={() => {}}
                trackColor={{ false: '#e2e8f0', true: '#553c9a' }}
                thumbColor={notificationSettings.auraShifts ? '#ffffff' : '#f4f3f4'}
              />
            </View>
          </View>
        </View>

        {/* Reflector Wisdom */}
        <View style={styles.wisdomCard}>
          <View style={styles.wisdomHeader}>
            <Moon size={24} color="#553c9a" />
            <Text style={styles.wisdomTitle}>Reflector Wisdom</Text>
          </View>
          <Text style={styles.wisdomText}>
            "The Reflector's greatest gift is their ability to see the health of their 
            community and environment. Trust your unique perspective and remember that 
            your role is to reflect back what you observe, not to initiate action."
          </Text>
          <TouchableOpacity style={styles.wisdomButton}>
            <Text style={styles.wisdomButtonText}>Explore More Wisdom</Text>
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
  insightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  insightsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  insightsDescription: {
    fontSize: 14,
    color: '#4a5568',
    marginBottom: 15,
  },
  environmentCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  environmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  environmentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
  },
  moodBadge: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  moodText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#553c9a',
  },
  environmentStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2d3748',
  },
  bestTimes: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bestTimesLabel: {
    fontSize: 12,
    color: '#718096',
    marginRight: 8,
  },
  timesList: {
    flexDirection: 'row',
    gap: 5,
  },
  timeTag: {
    backgroundColor: '#e6fffa',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  timeText: {
    fontSize: 10,
    color: '#234e52',
    fontWeight: '500',
  },
  patternsCard: {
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
  patternsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  patternsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  patternsDescription: {
    fontSize: 14,
    color: '#4a5568',
    marginBottom: 20,
  },
  moodChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
  },
  moodDay: {
    alignItems: 'center',
    flex: 1,
  },
  moodBar: {
    width: 20,
    height: 80,
    backgroundColor: '#e2e8f0',
    borderRadius: 10,
    justifyContent: 'flex-end',
    marginBottom: 5,
  },
  moodFill: {
    width: '100%',
    borderRadius: 10,
  },
  dayLabel: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 2,
  },
  moodValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2d3748',
  },
  settingsCard: {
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
  settingsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  settingsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  settingsList: {
    gap: 15,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
    flex: 1,
  },
  settingName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2d3748',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    color: '#718096',
  },
  wisdomCard: {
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
  wisdomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  wisdomTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  wisdomText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#4a5568',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  wisdomButton: {
    backgroundColor: '#553c9a',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  wisdomButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});