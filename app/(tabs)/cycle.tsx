import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar, BookOpen, Mic, ChevronLeft, ChevronRight } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function CycleScreen() {
  const currentDay = 14;
  const currentMonth = "March 2025";
  
  const lunarDays = Array.from({ length: 28 }, (_, i) => ({
    day: i + 1,
    isToday: i + 1 === currentDay,
    hasJournal: Math.random() > 0.7,
    phase: getLunarPhase(i + 1),
  }));

  function getLunarPhase(day: number) {
    if (day <= 7) return 'New Moon';
    if (day <= 14) return 'Waxing';
    if (day <= 21) return 'Full Moon';
    return 'Waning';
  }

  const renderCalendarDay = (dayData: any) => {
    const { day, isToday, hasJournal, phase } = dayData;
    
    return (
      <TouchableOpacity
        key={day}
        style={[
          styles.dayItem,
          isToday && styles.todayItem,
          hasJournal && styles.journalDay,
        ]}
      >
        <Text style={[
          styles.dayNumber,
          isToday && styles.todayNumber,
        ]}>
          {day}
        </Text>
        {hasJournal && <View style={styles.journalIndicator} />}
        <Text style={[
          styles.phaseText,
          isToday && styles.todayPhase,
        ]}>
          {phase}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#553c9a', '#667eea', '#764ba2']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Calendar size={40} color="#f7fafc" />
          <Text style={styles.headerTitle}>28-Day Lunar Cycle</Text>
          <Text style={styles.headerSubtitle}>{currentMonth}</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Cycle Navigation */}
        <View style={styles.navigationCard}>
          <TouchableOpacity style={styles.navButton}>
            <ChevronLeft size={24} color="#553c9a" />
            <Text style={styles.navText}>Previous Cycle</Text>
          </TouchableOpacity>
          <View style={styles.currentCycle}>
            <Text style={styles.cycleText}>Current Cycle</Text>
            <Text style={styles.cycleDate}>Mar 1 - Mar 28</Text>
          </View>
          <TouchableOpacity style={styles.navButton}>
            <Text style={styles.navText}>Next Cycle</Text>
            <ChevronRight size={24} color="#553c9a" />
          </TouchableOpacity>
        </View>

        {/* Lunar Calendar */}
        <View style={styles.calendarCard}>
          <Text style={styles.calendarTitle}>Lunar Calendar</Text>
          <View style={styles.calendarGrid}>
            {lunarDays.map(renderCalendarDay)}
          </View>
        </View>

        {/* Today's Insight */}
        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>Day {currentDay} Insight</Text>
          <Text style={styles.insightText}>
            At the peak of your lunar cycle, you're in a powerful position to observe 
            and reflect. This is an ideal time to check in with decisions you've been 
            contemplating. Notice how your perspective has evolved since the beginning 
            of this cycle.
          </Text>
        </View>

        {/* Journal Section */}
        <View style={styles.journalCard}>
          <View style={styles.journalHeader}>
            <BookOpen size={24} color="#553c9a" />
            <Text style={styles.journalTitle}>Today's Journal</Text>
          </View>
          <Text style={styles.journalPrompt}>
            How are you feeling in your body today? What insights are emerging 
            about your current decisions?
          </Text>
          <View style={styles.journalButtons}>
            <TouchableOpacity style={styles.textJournalButton}>
              <Text style={styles.buttonText}>Write Entry</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.voiceJournalButton}>
              <Mic size={20} color="#ffffff" />
              <Text style={styles.buttonText}>Voice Note</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Cycle Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Cycle Progress</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(currentDay / 28) * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {currentDay} of 28 days • {28 - currentDay} days remaining
          </Text>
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
  navigationCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  navText: {
    fontSize: 14,
    color: '#553c9a',
    fontWeight: '500',
    marginHorizontal: 5,
  },
  currentCycle: {
    alignItems: 'center',
  },
  cycleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
  },
  cycleDate: {
    fontSize: 12,
    color: '#718096',
    marginTop: 2,
  },
  calendarCard: {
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
  calendarTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 15,
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dayItem: {
    width: (width - 80) / 7,
    aspectRatio: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  todayItem: {
    backgroundColor: '#553c9a',
  },
  journalDay: {
    borderColor: '#3182ce',
    borderWidth: 2,
  },
  dayNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
  },
  todayNumber: {
    color: '#ffffff',
  },
  phaseText: {
    fontSize: 8,
    color: '#718096',
    marginTop: 2,
  },
  todayPhase: {
    color: '#e2e8f0',
  },
  journalIndicator: {
    position: 'absolute',
    top: 3,
    right: 3,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3182ce',
  },
  insightCard: {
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
  insightTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 10,
  },
  insightText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a5568',
  },
  journalCard: {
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
  journalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  journalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  journalPrompt: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a5568',
    marginBottom: 15,
  },
  journalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  textJournalButton: {
    flex: 1,
    backgroundColor: '#553c9a',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  voiceJournalButton: {
    flex: 1,
    backgroundColor: '#3182ce',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  summaryCard: {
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
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 15,
    textAlign: 'center',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#553c9a',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
  },
});