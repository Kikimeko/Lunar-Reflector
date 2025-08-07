import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface DateTimePickerProps {
  date: string; // YYYY-MM-DD format
  time: string; // HH:MM format
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
}

export function DateTimePicker({ date, time, onDateChange, onTimeChange }: DateTimePickerProps) {
  const [selectedDate, setSelectedDate] = useState(new Date(date + 'T00:00:00'));
  const [selectedHour, setSelectedHour] = useState(parseInt(time.split(':')[0]));
  const [selectedMinute, setSelectedMinute] = useState(parseInt(time.split(':')[1]));
  const [isAM, setIsAM] = useState(selectedHour < 12);
  const [use24Hour, setUse24Hour] = useState(true);

  // Refs for scroll views
  const hourScrollRef = useRef<ScrollView>(null);
  const minuteScrollRef = useRef<ScrollView>(null);

  // Generate arrays for time wheels
  const hours = use24Hour 
    ? Array.from({ length: 24 }, (_, i) => i)
    : Array.from({ length: 12 }, (_, i) => i === 0 ? 12 : i);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  // Calendar state
  const [currentMonth, setCurrentMonth] = useState(selectedDate.getMonth());
  const [currentYear, setCurrentYear] = useState(selectedDate.getFullYear());

  useEffect(() => {
    // Update parent when date changes
    const formattedDate = selectedDate.toISOString().split('T')[0];
    onDateChange(formattedDate);
  }, [selectedDate, onDateChange]);

  useEffect(() => {
    // Update parent when time changes
    const hour24 = use24Hour ? selectedHour : (isAM ? (selectedHour === 12 ? 0 : selectedHour) : (selectedHour === 12 ? 12 : selectedHour + 12));
    const formattedTime = `${hour24.toString().padStart(2, '0')}:${selectedMinute.toString().padStart(2, '0')}`;
    onTimeChange(formattedTime);
  }, [selectedHour, selectedMinute, isAM, use24Hour, onTimeChange]);

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const today = new Date();
    
    const days = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Day headers
    const dayHeaders = dayNames.map(day => (
      <Text key={day} style={styles.dayHeader}>{day}</Text>
    ));

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<View key={`empty-${i}`} style={styles.emptyDay} />);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayDate = new Date(currentYear, currentMonth, day);
      const isSelected = dayDate.toDateString() === selectedDate.toDateString();
      const isToday = dayDate.toDateString() === today.toDateString();

      days.push(
        <TouchableOpacity
          key={day}
          style={[
            styles.dayCell,
            isSelected && styles.selectedDay,
            isToday && styles.todayDay,
          ]}
          onPress={() => {
            const newDate = new Date(currentYear, currentMonth, day);
            setSelectedDate(newDate);
          }}
        >
          <Text style={[
            styles.dayText,
            isSelected && styles.selectedDayText,
            isToday && styles.todayDayText,
          ]}>
            {day}
          </Text>
        </TouchableOpacity>
      );
    }

    return (
      <View style={styles.calendar}>
        <View style={styles.calendarHeader}>
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => {
              if (currentMonth === 0) {
                setCurrentMonth(11);
                setCurrentYear(currentYear - 1);
              } else {
                setCurrentMonth(currentMonth - 1);
              }
            }}
          >
            <ChevronLeft size={20} color="#553c9a" />
          </TouchableOpacity>
          
          <Text style={styles.monthYear}>
            {new Date(currentYear, currentMonth).toLocaleDateString('en-US', { 
              month: 'long', 
              year: 'numeric' 
            })}
          </Text>
          
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => {
              if (currentMonth === 11) {
                setCurrentMonth(0);
                setCurrentYear(currentYear + 1);
              } else {
                setCurrentMonth(currentMonth + 1);
              }
            }}
          >
            <ChevronRight size={20} color="#553c9a" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.dayHeadersRow}>
          {dayHeaders}
        </View>
        
        <View style={styles.daysGrid}>
          {days}
        </View>
      </View>
    );
  };

  const renderTimeWheel = (
    values: number[],
    selectedValue: number,
    onValueChange: (value: number) => void,
    scrollRef: React.RefObject<ScrollView>,
    label: string
  ) => {
    const ITEM_HEIGHT = 50;
    
    useEffect(() => {
      // Scroll to selected value on mount
      const index = values.indexOf(selectedValue);
      if (index !== -1 && scrollRef.current) {
        scrollRef.current.scrollTo({
          y: index * ITEM_HEIGHT,
          animated: false
        });
      }
    }, []);

    const handleScroll = (event: any) => {
      const y = event.nativeEvent.contentOffset.y;
      const index = Math.round(y / ITEM_HEIGHT);
      const clampedIndex = Math.max(0, Math.min(values.length - 1, index));
      
      if (values[clampedIndex] !== selectedValue) {
        onValueChange(values[clampedIndex]);
      }
    };

    const handleScrollEnd = (event: any) => {
      const y = event.nativeEvent.contentOffset.y;
      const index = Math.round(y / ITEM_HEIGHT);
      const clampedIndex = Math.max(0, Math.min(values.length - 1, index));
      
      // Snap to the nearest item
      scrollRef.current?.scrollTo({
        y: clampedIndex * ITEM_HEIGHT,
        animated: true
      });
    };

    return (
      <View style={styles.wheelContainer}>
        <Text style={styles.wheelLabel}>{label}</Text>
        <View style={styles.wheelWrapper}>
          <View style={styles.wheelSelector} />
          <ScrollView
            ref={scrollRef}
            style={styles.wheel}
            showsVerticalScrollIndicator={false}
            snapToInterval={ITEM_HEIGHT}
            decelerationRate="fast"
            onScroll={handleScroll}
            onMomentumScrollEnd={handleScrollEnd}
            scrollEventThrottle={16}
            contentContainerStyle={{
              paddingVertical: ITEM_HEIGHT * 2 // Add padding for centering
            }}
          >
            {values.map((value, index) => (
              <View key={value} style={styles.wheelItem}>
                <Text style={[
                  styles.wheelItemText,
                  value === selectedValue && styles.selectedWheelText
                ]}>
                  {value.toString().padStart(2, '0')}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Date Picker Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Calendar size={20} color="#553c9a" />
          <Text style={styles.sectionTitle}>Select Date</Text>
        </View>
        {renderCalendar()}
      </View>

      {/* Time Picker Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Clock size={20} color="#553c9a" />
          <Text style={styles.sectionTitle}>Select Time</Text>
        </View>
        
        {/* 12/24 Hour Toggle */}
        <View style={styles.timeFormatToggle}>
          <TouchableOpacity
            style={[styles.formatButton, use24Hour && styles.activeFormatButton]}
            onPress={() => setUse24Hour(true)}
          >
            <Text style={[styles.formatButtonText, use24Hour && styles.activeFormatText]}>
              24H
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.formatButton, !use24Hour && styles.activeFormatButton]}
            onPress={() => setUse24Hour(false)}
          >
            <Text style={[styles.formatButtonText, !use24Hour && styles.activeFormatText]}>
              12H
            </Text>
          </TouchableOpacity>
        </View>

        {/* Time Wheels */}
        <View style={styles.timeWheels}>
          {renderTimeWheel(
            hours,
            use24Hour ? selectedHour : (selectedHour === 0 ? 12 : selectedHour > 12 ? selectedHour - 12 : selectedHour),
            (value) => {
              if (use24Hour) {
                setSelectedHour(value);
              } else {
                const hour24 = isAM ? (value === 12 ? 0 : value) : (value === 12 ? 12 : value + 12);
                setSelectedHour(hour24);
              }
            },
            hourScrollRef,
            'Hour'
          )}
          
          {renderTimeWheel(
            minutes,
            selectedMinute,
            setSelectedMinute,
            minuteScrollRef,
            'Min'
          )}

          {!use24Hour && (
            <View style={styles.ampmContainer}>
              <Text style={styles.wheelLabel}>Period</Text>
              <View style={styles.ampmSelector}>
                <TouchableOpacity
                  style={[styles.ampmButton, isAM && styles.selectedAmPm]}
                  onPress={() => {
                    setIsAM(true);
                    if (selectedHour >= 12) {
                      setSelectedHour(selectedHour - 12);
                    }
                  }}
                >
                  <Text style={[styles.ampmText, isAM && styles.selectedAmPmText]}>AM</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.ampmButton, !isAM && styles.selectedAmPm]}
                  onPress={() => {
                    setIsAM(false);
                    if (selectedHour < 12) {
                      setSelectedHour(selectedHour + 12);
                    }
                  }}
                >
                  <Text style={[styles.ampmText, !isAM && styles.selectedAmPmText]}>PM</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Selected Time Display */}
        <View style={styles.selectedTimeDisplay}>
          <Text style={styles.selectedTimeText}>
            Selected: {selectedDate.toLocaleDateString('en-US', { 
              weekday: 'short',
              month: 'short', 
              day: 'numeric',
              year: 'numeric'
            })} at {use24Hour 
              ? `${selectedHour.toString().padStart(2, '0')}:${selectedMinute.toString().padStart(2, '0')}`
              : `${(selectedHour === 0 ? 12 : selectedHour > 12 ? selectedHour - 12 : selectedHour)}:${selectedMinute.toString().padStart(2, '0')} ${selectedHour < 12 ? 'AM' : 'PM'}`
            }
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    padding: 20,
    marginTop: 15,
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 8,
  },
  // Calendar Styles
  calendar: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  navButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  monthYear: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
  },
  dayHeadersRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  dayHeader: {
    fontSize: 12,
    fontWeight: '600',
    color: '#718096',
    textAlign: 'center',
    width: (width - 120) / 7,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  dayCell: {
    width: (width - 120) / 7,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginBottom: 5,
  },
  selectedDay: {
    backgroundColor: '#553c9a',
  },
  todayDay: {
    borderWidth: 2,
    borderColor: '#3182ce',
  },
  emptyDay: {
    width: (width - 120) / 7,
    height: 40,
  },
  dayText: {
    fontSize: 16,
    color: '#2d3748',
    fontWeight: '500',
  },
  selectedDayText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  todayDayText: {
    color: '#3182ce',
    fontWeight: '700',
  },
  // Time Picker Styles
  timeFormatToggle: {
    flexDirection: 'row',
    backgroundColor: '#e2e8f0',
    borderRadius: 8,
    padding: 2,
    marginBottom: 20,
    alignSelf: 'center',
  },
  formatButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  activeFormatButton: {
    backgroundColor: '#553c9a',
  },
  formatButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#718096',
  },
  activeFormatText: {
    color: '#ffffff',
  },
  timeWheels: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
  },
  wheelContainer: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  wheelLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#718096',
    marginBottom: 10,
  },
  wheelWrapper: {
    position: 'relative',
    height: 150,
    width: 60,
  },
  wheelSelector: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: 'rgba(85, 60, 154, 0.1)',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#553c9a',
    zIndex: 1,
  },
  wheel: {
    height: 150,
  },
  wheelItem: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wheelItemText: {
    fontSize: 18,
    color: '#718096',
    fontWeight: '500',
  },
  selectedWheelText: {
    color: '#553c9a',
    fontWeight: '700',
    fontSize: 20,
  },
  ampmContainer: {
    alignItems: 'center',
    marginLeft: 15,
  },
  ampmSelector: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    overflow: 'hidden',
  },
  ampmButton: {
    paddingHorizontal: 12,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedAmPm: {
    backgroundColor: '#553c9a',
  },
  ampmText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#718096',
  },
  selectedAmPmText: {
    color: '#ffffff',
  },
  selectedTimeDisplay: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
  },
  selectedTimeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
  },
});