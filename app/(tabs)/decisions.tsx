import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Target, Plus, Clock, CircleCheck as CheckCircle, CircleAlert as AlertCircle, TrendingUp } from 'lucide-react-native';

export default function DecisionsScreen() {
  const activeDecisions = [
    {
      id: 1,
      title: 'Career Move Decision',
      description: 'Considering a new job opportunity in a different field',
      startDate: 'Mar 1',
      currentDay: 14,
      totalDays: 28,
      priority: 'High',
      status: 'Active',
      journalEntries: 8,
      emotionalTrend: 'Positive',
    },
    {
      id: 2,
      title: 'Living Situation',
      description: 'Deciding whether to move to a new apartment',
      startDate: 'Mar 5',
      currentDay: 10,
      totalDays: 28,
      priority: 'Medium',
      status: 'Active',
      journalEntries: 5,
      emotionalTrend: 'Neutral',
    },
  ];

  const completedDecisions = [
    {
      id: 3,
      title: 'Relationship Decision',
      description: 'Ended a long-term relationship',
      completedDate: 'Feb 28',
      outcome: 'Decided to end',
      satisfaction: 'High',
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return '#f56565';
      case 'Medium': return '#ed8936';
      case 'Low': return '#48bb78';
      default: return '#718096';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'Positive': return <TrendingUp size={16} color="#48bb78" />;
      case 'Negative': return <TrendingUp size={16} color="#f56565" style={{ transform: [{ rotate: '180deg' }] }} />;
      default: return <TrendingUp size={16} color="#718096" />;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#3182ce', '#553c9a', '#667eea']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Target size={40} color="#f7fafc" />
          <Text style={styles.headerTitle}>Decision Support</Text>
          <Text style={styles.headerSubtitle}>28-Day Reflection Process</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Add New Decision */}
        <TouchableOpacity style={styles.addDecisionCard}>
          <View style={styles.addDecisionContent}>
            <Plus size={24} color="#553c9a" />
            <Text style={styles.addDecisionText}>Start New Decision Process</Text>
          </View>
        </TouchableOpacity>

        {/* Active Decisions */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Clock size={24} color="#553c9a" />
            <Text style={styles.sectionTitle}>Active Decisions</Text>
          </View>
          
          {activeDecisions.map((decision) => (
            <View key={decision.id} style={styles.decisionCard}>
              <View style={styles.decisionHeader}>
                <View style={styles.decisionInfo}>
                  <Text style={styles.decisionTitle}>{decision.title}</Text>
                  <Text style={styles.decisionDescription}>{decision.description}</Text>
                </View>
                <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(decision.priority) }]}>
                  <Text style={styles.priorityText}>{decision.priority}</Text>
                </View>
              </View>
              
              <View style={styles.decisionProgress}>
                <View style={styles.progressInfo}>
                  <Text style={styles.progressText}>
                    Day {decision.currentDay} of {decision.totalDays}
                  </Text>
                  <View style={styles.trendContainer}>
                    {getTrendIcon(decision.emotionalTrend)}
                    <Text style={styles.trendText}>{decision.emotionalTrend}</Text>
                  </View>
                </View>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill,
                      { width: `${(decision.currentDay / decision.totalDays) * 100}%` }
                    ]} 
                  />
                </View>
              </View>
              
              <View style={styles.decisionStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Journal Entries</Text>
                  <Text style={styles.statValue}>{decision.journalEntries}</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Started</Text>
                  <Text style={styles.statValue}>{decision.startDate}</Text>
                </View>
              </View>
              
              <View style={styles.decisionActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionButtonText}>Add Journal Entry</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.viewButton}>
                  <Text style={styles.viewButtonText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Completed Decisions */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <CheckCircle size={24} color="#48bb78" />
            <Text style={styles.sectionTitle}>Completed Decisions</Text>
          </View>
          
          {completedDecisions.map((decision) => (
            <View key={decision.id} style={styles.completedCard}>
              <View style={styles.completedHeader}>
                <Text style={styles.completedTitle}>{decision.title}</Text>
                <Text style={styles.completedDate}>{decision.completedDate}</Text>
              </View>
              <Text style={styles.completedDescription}>{decision.description}</Text>
              <View style={styles.completedOutcome}>
                <View style={styles.outcomeItem}>
                  <Text style={styles.outcomeLabel}>Outcome:</Text>
                  <Text style={styles.outcomeValue}>{decision.outcome}</Text>
                </View>
                <View style={styles.outcomeItem}>
                  <Text style={styles.outcomeLabel}>Satisfaction:</Text>
                  <Text style={[
                    styles.outcomeValue,
                    { color: decision.satisfaction === 'High' ? '#48bb78' : '#ed8936' }
                  ]}>
                    {decision.satisfaction}
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.reviewButton}>
                <Text style={styles.reviewButtonText}>Review Journey</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Decision Guidance */}
        <View style={styles.guidanceCard}>
          <View style={styles.guidanceHeader}>
            <AlertCircle size={24} color="#553c9a" />
            <Text style={styles.guidanceTitle}>Reflector Decision Guidance</Text>
          </View>
          <Text style={styles.guidanceText}>
            As a Reflector, your decision-making process is unique. You need time to sample 
            and reflect on all aspects of a decision throughout a full lunar cycle.
          </Text>
          <View style={styles.guidanceList}>
            <Text style={styles.guidanceItem}>• Wait 28 days before making major decisions</Text>
            <Text style={styles.guidanceItem}>• Journal daily about how the decision feels</Text>
            <Text style={styles.guidanceItem}>• Notice patterns in your emotional responses</Text>
            <Text style={styles.guidanceItem}>• Seek wisdom from trusted advisors</Text>
            <Text style={styles.guidanceItem}>• Trust your final clarity at cycle's end</Text>
          </View>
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
  addDecisionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  addDecisionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addDecisionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#553c9a',
    marginLeft: 10,
  },
  sectionCard: {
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  decisionCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  decisionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  decisionInfo: {
    flex: 1,
    marginRight: 10,
  },
  decisionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 5,
  },
  decisionDescription: {
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 18,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  decisionProgress: {
    marginBottom: 15,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    color: '#718096',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: 12,
    color: '#718096',
    marginLeft: 4,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e2e8f0',
    borderRadius: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#553c9a',
    borderRadius: 3,
  },
  decisionStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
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
  decisionActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#553c9a',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  viewButton: {
    flex: 1,
    backgroundColor: '#3182ce',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  viewButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  completedCard: {
    backgroundColor: '#f0fff4',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#48bb78',
  },
  completedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  completedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
  },
  completedDate: {
    fontSize: 14,
    color: '#718096',
  },
  completedDescription: {
    fontSize: 14,
    color: '#4a5568',
    marginBottom: 10,
  },
  completedOutcome: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  outcomeItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  outcomeLabel: {
    fontSize: 12,
    color: '#718096',
    marginRight: 5,
  },
  outcomeValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2d3748',
  },
  reviewButton: {
    backgroundColor: '#48bb78',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  reviewButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  guidanceCard: {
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
  guidanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  guidanceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  guidanceText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a5568',
    marginBottom: 15,
  },
  guidanceList: {
    marginLeft: 10,
  },
  guidanceItem: {
    fontSize: 14,
    color: '#4a5568',
    marginBottom: 5,
  },
});