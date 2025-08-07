import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Moon, Sun, Star, Heart, Eye, X, Calendar, MapPin, Thermometer, Activity, Mic } from 'lucide-react-native';
import { useLunarPhase } from '@/hooks/useLunarPhase';
import { useAuraInfluence } from '@/hooks/useAuraInfluence';
import { AuraInfluenceService } from '@/services/auraInfluenceService';
import { LunarPhaseService } from '@/services/lunarPhaseService';
import { HumanDesignChart } from '@/types/user';
import { DateTimePicker } from '@/components/DateTimePicker';

export default function TodayScreen() {
  // Lunar phase hook
  const { currentPhase, isLoading: phaseLoading, error: phaseError } = useLunarPhase();
  
  // Mock user chart - in real app, this would come from user context/storage
  const [userChart] = useState<HumanDesignChart>({
    type: 'Reflector',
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
    gates: [1, 13, 25, 46], // Some defined gates for testing
    channels: [],
    birthData: {
      name: 'Sarah Chen',
      date: '1990-03-15',
      time: '14:30',
      location: 'San Francisco, CA',
      unknownTime: false,
    },
  });

  // Aura influence hook
  const { 
    influence, 
    isLoading: influenceLoading, 
    error: influenceError 
  } = useAuraInfluence(userChart);
  
  const currentLunarDay = 14;
  
  // Get dynamic aura data
  const dominantAura = influence?.isInfluenced ? influence.type : "No Current Influence";
  const activeCenters = influence?.activeCenters.map(center => 
    AuraInfluenceService.formatCenterName(center)
  ) || [];
  
  // Get current date
  const getCurrentDate = () => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    return now.toLocaleDateString('en-US', options);
  };
  
  // Modal states
  const [journalModalVisible, setJournalModalVisible] = useState(false);
  const [environmentModalVisible, setEnvironmentModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Journal form state
  const [journalForm, setJournalForm] = useState({
    content: '',
    mood: '',
    useCurrentDateTime: true,
    customDate: new Date().toISOString().split('T')[0],
    customTime: new Date().toTimeString().split(' ')[0].slice(0, 5),
    voiceNote: null as string | null,
  });
  
  // Environment form state
  const [environmentForm, setEnvironmentForm] = useState({
    selectedLocationId: '',
    newLocationName: '',
    newLocationEmoji: '📍',
    mood: '',
    notes: '',
  });
  
  // Pre-saved locations state
  const [savedLocations, setSavedLocations] = useState([
    { id: '1', name: 'Home Office', emoji: '🏠' },
    { id: '2', name: 'Coffee Shop', emoji: '☕' },
    { id: '3', name: 'Park', emoji: '🌳' },
    { id: '4', name: 'Gym', emoji: '💪' },
  ]);
  
  const [showNewLocationInput, setShowNewLocationInput] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  // Refs for auto-focus functionality
  const newLocationInputRef = useRef<TextInput>(null);
  
  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Voice recording functions
  const startRecording = async () => {
    try {
      // TODO: Implement actual voice recording
      console.log('Starting voice recording...');
      setIsRecording(true);
      setRecordingDuration(0);
      
      // Simulate recording duration counter
      const interval = setInterval(() => {
        setRecordingDuration(prev => {
          if (prev >= 300) { // 5 minute limit
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
      
      // Store interval for cleanup
      (global as any).recordingInterval = interval;
    } catch (error) {
      Alert.alert('Recording Error', 'Failed to start recording. Please try again.');
    }
  };
  
  const stopRecording = async () => {
    try {
      console.log('Stopping voice recording...');
      setIsRecording(false);
      
      // Clear interval
      if ((global as any).recordingInterval) {
        clearInterval((global as any).recordingInterval);
      }
      
      // TODO: Save actual recording file
      // For now, simulate saving a voice note
      const mockVoiceNote = `voice_note_${Date.now()}.mp3`;
      setJournalForm(prev => ({ ...prev, voiceNote: mockVoiceNote }));
      
      Alert.alert('Recording Saved', 'Your voice note has been saved successfully.');
    } catch (error) {
      Alert.alert('Recording Error', 'Failed to save recording. Please try again.');
    }
  };
  
  const playVoiceNote = () => {
    if (!journalForm.voiceNote) return;
    
    try {
      // TODO: Implement actual audio playback
      console.log('Playing voice note:', journalForm.voiceNote);
      setIsPlaying(true);
      
      // Simulate playback duration
      setTimeout(() => {
        setIsPlaying(false);
      }, recordingDuration * 1000);
    } catch (error) {
      Alert.alert('Playback Error', 'Failed to play voice note.');
    }
  };
  
  const deleteVoiceNote = () => {
    Alert.alert(
      'Delete Voice Note',
      'Are you sure you want to delete this voice note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setJournalForm(prev => ({ ...prev, voiceNote: null }));
            setRecordingDuration(0);
          }
        }
      ]
    );
  };
  
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  const handleJournalSubmit = async () => {
    if (!journalForm.content.trim()) {
      Alert.alert('Validation Error', 'Please enter some journal content.');
      return;
    }
    
    setIsLoading(true);
    try {
      // TODO: Implement actual journal entry saving
      console.log('Saving journal entry:', journalForm);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert('Success', 'Journal entry saved successfully!');
      setJournalModalVisible(false);
      setJournalForm({
        content: '',
        mood: '',
        useCurrentDateTime: true,
        customDate: new Date().toISOString().split('T')[0],
        customTime: new Date().toTimeString().split(' ')[0].slice(0, 5),
        voiceNote: null,
      });
      setRecordingDuration(0);
    } catch (error) {
      Alert.alert('Error', 'Failed to save journal entry. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleEnvironmentSubmit = async () => {
    // Validate location selection
    if (!environmentForm.selectedLocationId && !environmentForm.newLocationName.trim()) {
      Alert.alert('Validation Error', 'Please select or add a location.');
      return;
    }
    
    // Validate mood selection
    if (!environmentForm.mood) {
      Alert.alert('Validation Error', 'Please select how you are feeling right now.');
      return;
    }
    
    setIsLoading(true);
    try {
      // Handle new location creation
      let finalLocationId = environmentForm.selectedLocationId;
      if (!finalLocationId && environmentForm.newLocationName.trim()) {
        const newLocation = {
          id: Date.now().toString(),
          name: environmentForm.newLocationName.trim(),
          emoji: environmentForm.newLocationEmoji,
        };
        setSavedLocations(prev => [...prev, newLocation]);
        finalLocationId = newLocation.id;
      }
      
      const environmentData = {
        ...environmentForm,
        locationId: finalLocationId,
        timestamp: new Date().toISOString(),
      };
      
      // TODO: Implement actual environment tracking saving
      console.log('Saving environment data:', environmentData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert('Success', 'Environment data tracked successfully!');
      setEnvironmentModalVisible(false);
      setEnvironmentForm({
        selectedLocationId: '',
        newLocationName: '',
        newLocationEmoji: '📍',
        mood: '',
        notes: '',
      });
      setShowNewLocationInput(false);
      setShowEmojiPicker(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to save environment data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const selectLocation = (locationId: string) => {
    setEnvironmentForm(prev => ({ ...prev, selectedLocationId: locationId }));
    setShowNewLocationInput(false);
  };
  
  const addNewLocation = () => {
    setShowNewLocationInput(true);
    setEnvironmentForm(prev => ({ ...prev, selectedLocationId: '' }));
    
    // Auto-focus the input field after a brief delay to ensure it's rendered
    setTimeout(() => {
      newLocationInputRef.current?.focus();
    }, 100);
  };
  
  const saveNewLocation = () => {
    const locationName = environmentForm.newLocationName.trim();
    
    // Validation
    if (!locationName) {
      Alert.alert('Validation Error', 'Please enter a location name.');
      return;
    }
    
    // Check for duplicate names
    const isDuplicate = savedLocations.some(
      location => location.name.toLowerCase() === locationName.toLowerCase()
    );
    
    if (isDuplicate) {
      Alert.alert('Duplicate Location', 'A location with this name already exists.');
      return;
    }
    
    try {
      // Create new location
      const newLocation = {
        id: Date.now().toString(),
        name: locationName,
        emoji: environmentForm.newLocationEmoji,
      };
      
      // Add to saved locations
      setSavedLocations(prev => [...prev, newLocation]);
      
      // Select the new location
      setEnvironmentForm(prev => ({ 
        ...prev, 
        selectedLocationId: newLocation.id,
        newLocationName: '',
        newLocationEmoji: '📍'
      }));
      
      // Hide the new location input
      setShowNewLocationInput(false);
      setShowEmojiPicker(false);
      
      // Success feedback
      Alert.alert('Success', `Location "${locationName}" has been saved!`);
      
    } catch (error) {
      console.error('Failed to save location:', error);
      Alert.alert('Error', 'Failed to save location. Please try again.');
    }
  };
  
  const cancelNewLocation = () => {
    Alert.alert(
      'Cancel Location',
      'Are you sure you want to cancel? Your changes will be lost.',
      [
        { text: 'Continue Editing', style: 'cancel' },
        {
          text: 'Cancel',
          style: 'destructive',
          onPress: () => {
            setEnvironmentForm(prev => ({
              ...prev,
              newLocationName: '',
              newLocationEmoji: '📍'
            }));
            setShowNewLocationInput(false);
            setShowEmojiPicker(false);
          }
        }
      ]
    );
  };
  
  const moodOptions = [
    { value: '🌧️ Low', emoji: '🌧️', text: 'Low' },
    { value: '🌥️ Meh', emoji: '🌥️', text: 'Meh' },
    { value: '🌤️ Aligned', emoji: '🌤️', text: 'Aligned' },
    { value: '☀️ Uplifted', emoji: '☀️', text: 'Uplifted' },
  ];

  const emojiOptions = [
    // Row 1: Essential Services & Retail
    '🏠', '💼', '🏥', '🏦', '🛒', '⛽',
    // Row 2: Food & Entertainment
    '☕', '🍽️', '🍕', '🎬', '🎭', '🎵',
    // Row 3: Wellness & Specialized Services
    '💪', '💄', '🌳', '🚗', '✈️', '📚'
  ];

  return (
    <>
      <ScrollView style={styles.container}>
        <LinearGradient
          colors={['#1a365d', '#2d3748', '#4a5568']}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <Text style={styles.currentDate}>{getCurrentDate()}</Text>
            <Moon size={40} color="#f7fafc" />
            <Text style={styles.headerTitle}>Day {currentLunarDay} of Your Cycle</Text>
            <Text style={styles.headerSubtitle}>
              {phaseLoading ? 'Loading...' : phaseError ? 'Unknown Phase' : currentPhase}
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Today's Guidance */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Eye size={24} color="#553c9a" />
              <Text style={styles.cardTitle}>Today's Reflector Guidance</Text>
            </View>
            <Text style={styles.guidanceText}>
              You're in the middle of your lunar cycle - a time of heightened awareness and clarity. 
              Notice how decisions from last week are settling within you. Pay attention to your 
              body's wisdom as you observe the energetic shifts around you.
            </Text>
          </View>

          {/* Current Aura Influence */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Star size={24} color="#553c9a" />
              <Text style={styles.cardTitle}>Current Aura Influence</Text>
            </View>
            <View style={styles.auraInfo}>
              <View style={styles.auraType}>
                <Text style={styles.auraLabel}>Dominant Type:</Text>
                <Text style={styles.auraValue}>
                  {influenceLoading ? 'Loading...' : dominantAura}
                </Text>
              </View>
              {activeCenters.length > 0 && (
                <View style={styles.activeCenters}>
                  <Text style={styles.auraLabel}>Active Centers:</Text>
                  <View style={styles.centersList}>
                    {activeCenters.map((center, index) => (
                      <View key={index} style={styles.centerTag}>
                        <Text style={styles.centerText}>{center}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
            </View>
            <Text style={styles.auraGuidance}>
              {influenceLoading 
                ? 'Calculating current aura influence...'
                : influence?.guidance || 'Aura influence data unavailable.'
              }
            </Text>
          </View>

          {/* Decision Check-in */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Heart size={24} color="#553c9a" />
              <Text style={styles.cardTitle}>Decision Check-in</Text>
            </View>
            <View style={styles.decisionItem}>
              <Text style={styles.decisionText}>Career Move Decision</Text>
              <Text style={styles.decisionDay}>Day 14 of 28</Text>
            </View>
            <Text style={styles.decisionPrompt}>
              How does this decision feel in your body today? Notice any shifts in 
              your emotional response or physical sensations.
            </Text>
            <TouchableOpacity 
              style={styles.journalButton}
              onPress={() => setJournalModalVisible(true)}
            >
              <Text style={styles.journalButtonText}>Add Decision Note</Text>
            </TouchableOpacity>
          </View>

          {/* Environment Awareness */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Sun size={24} color="#553c9a" />
              <Text style={styles.cardTitle}>Environment Awareness</Text>
            </View>
            <Text style={styles.environmentText}>
              As a Reflector, you're deeply influenced by your environment. Take a moment 
              to notice how different spaces affect your energy today.
            </Text>
            <TouchableOpacity 
              style={styles.trackButton}
              onPress={() => setEnvironmentModalVisible(true)}
            >
              <Text style={styles.trackButtonText}>Track Environment</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Journal Entry Modal */}
      <Modal
        visible={journalModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setJournalModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Add Decision Note</Text>
            <TouchableOpacity 
              onPress={() => setJournalModalVisible(false)}
              style={styles.closeButton}
            >
              <X size={24} color="#2d3748" />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            {/* Smart Date/Time Capture */}
            <View style={styles.formGroup}>
              <View style={styles.dateTimeToggle}>
                <TouchableOpacity
                  style={styles.checkboxContainer}
                  onPress={() => setJournalForm(prev => ({ ...prev, useCurrentDateTime: !prev.useCurrentDateTime }))}
                >
                  <View style={[styles.checkbox, journalForm.useCurrentDateTime && styles.checkedBox]}>
                    {journalForm.useCurrentDateTime && <View style={styles.checkmark} />}
                  </View>
                  <Text style={styles.checkboxLabel}>Use current date and time</Text>
                </TouchableOpacity>
              </View>
              
              {!journalForm.useCurrentDateTime && (
                <View style={styles.customDateTimeContainer}>
                  <DateTimePicker
                    date={journalForm.customDate}
                    time={journalForm.customTime}
                    onDateChange={(date) => setJournalForm(prev => ({ ...prev, customDate: date }))}
                    onTimeChange={(time) => setJournalForm(prev => ({ ...prev, customTime: time }))}
                  />
                </View>
              )}
            </View>
            
            {/* Journal Content */}
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Decision Note *</Text>
              <TextInput
                style={styles.textArea}
                value={journalForm.content}
                onChangeText={(text) => setJournalForm(prev => ({ ...prev, content: text }))}
                placeholder="How does this decision feel in your body today? What insights are emerging?"
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
            </View>
            
            {/* Voice Note Section */}
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Voice Note (Optional)</Text>
              
              {!journalForm.voiceNote ? (
                <View style={styles.voiceRecordingContainer}>
                  {!isRecording ? (
                    <TouchableOpacity
                      style={styles.recordButton}
                      onPress={startRecording}
                    >
                      <Mic size={24} color="#ffffff" />
                      <Text style={styles.recordButtonText}>Start Recording</Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.recordingActiveContainer}>
                      <View style={styles.recordingIndicator}>
                        <View style={styles.recordingDot} />
                        <Text style={styles.recordingText}>Recording...</Text>
                        <Text style={styles.recordingDuration}>{formatDuration(recordingDuration)}</Text>
                      </View>
                      <TouchableOpacity
                        style={styles.stopButton}
                        onPress={stopRecording}
                      >
                        <Text style={styles.stopButtonText}>Stop</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                  
                  {recordingDuration >= 300 && (
                    <Text style={styles.recordingLimit}>Maximum recording time reached (5 minutes)</Text>
                  )}
                </View>
              ) : (
                <View style={styles.voiceNoteContainer}>
                  <View style={styles.voiceNoteInfo}>
                    <Mic size={20} color="#553c9a" />
                    <Text style={styles.voiceNoteText}>Voice note recorded ({formatDuration(recordingDuration)})</Text>
                  </View>
                  <View style={styles.voiceNoteControls}>
                    <TouchableOpacity
                      style={styles.playButton}
                      onPress={playVoiceNote}
                      disabled={isPlaying}
                    >
                      <Text style={styles.playButtonText}>{isPlaying ? 'Playing...' : 'Play'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={deleteVoiceNote}
                    >
                      <Text style={styles.deleteButtonText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
            
            {/* Mood Selector */}
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Current Mood</Text>
              <View style={styles.standardMoodSelector}>
                {moodOptions.map((mood) => (
                  <TouchableOpacity
                    key={mood.value}
                    style={[
                      styles.standardMoodOption,
                      journalForm.mood === mood.value && styles.selectedMood
                    ]}
                    onPress={() => setJournalForm(prev => ({ ...prev, mood: mood.value }))}
                  >
                    <Text style={styles.standardMoodEmoji}>{mood.emoji}</Text>
                    <Text style={[
                      styles.standardMoodText,
                      journalForm.mood === mood.value && styles.selectedMoodText
                    ]}>
                      {mood.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
          
          <View style={styles.modalActions}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setJournalModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.saveButton, isLoading && styles.disabledButton]}
              onPress={handleJournalSubmit}
              disabled={isLoading}
            >
              <Text style={styles.saveButtonText}>
                {isLoading ? 'Saving...' : 'Save Note'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Environment Tracking Modal */}
      <Modal
        visible={environmentModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setEnvironmentModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Track Environment</Text>
            <TouchableOpacity 
              onPress={() => setEnvironmentModalVisible(false)}
              style={styles.closeButton}
            >
              <X size={24} color="#2d3748" />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            {/* Pre-saved Locations */}
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Select Location *</Text>
              <View style={styles.locationTabsContainer}>
                {savedLocations.map((location) => (
                  <TouchableOpacity
                    key={location.id}
                    style={[
                      styles.locationTab,
                      environmentForm.selectedLocationId === location.id && styles.selectedLocationTab
                    ]}
                    onPress={() => selectLocation(location.id)}
                  >
                    <Text style={styles.locationEmoji}>{location.emoji}</Text>
                    <Text style={[
                      styles.locationTabText,
                      environmentForm.selectedLocationId === location.id && styles.selectedLocationTabText
                    ]}>
                      {location.name}
                    </Text>
                  </TouchableOpacity>
                ))}
                <TouchableOpacity
                  style={[
                    styles.locationTab,
                    styles.addLocationTab
                  ]}
                  onPress={addNewLocation}
                >
                  <Text style={styles.addLocationText}>+ Add New</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            {/* New Location Input */}
            {showNewLocationInput && (
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Add New Location</Text>
                <View style={styles.newLocationContainer}>
                  <TouchableOpacity
                    style={styles.emojiSelector}
                    onPress={() => setShowEmojiPicker(!showEmojiPicker)}
                  >
                    <Text style={styles.selectedEmoji}>{environmentForm.newLocationEmoji}</Text>
                  </TouchableOpacity>
                  <View style={styles.inputContainer}>
                    <TextInput
                      ref={newLocationInputRef}
                      style={styles.input}
                      value={environmentForm.newLocationName}
                      onChangeText={(text) => setEnvironmentForm(prev => ({ ...prev, newLocationName: text }))}
                      placeholder="Enter location name..."
                      autoFocus={true}
                      returnKeyType="done"
                    />
                  </View>
                </View>
                
                {showEmojiPicker && (
                  <View style={styles.emojiPickerContainer}>
                    <Text style={styles.emojiPickerLabel}>Choose an emoji:</Text>
                    <View style={styles.emojiGrid}>
                      {emojiOptions.map((emoji) => (
                        <TouchableOpacity
                          key={emoji}
                          style={[
                            styles.emojiOption,
                            environmentForm.newLocationEmoji === emoji && styles.selectedEmojiOption
                          ]}
                          onPress={() => {
                            setEnvironmentForm(prev => ({ ...prev, newLocationEmoji: emoji }));
                            setShowEmojiPicker(false);
                          }}
                        >
                          <Text style={styles.emojiOptionText}>{emoji}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                )}
                
                {/* Save/Cancel Buttons for New Location */}
                <View style={styles.newLocationActions}>
                  <TouchableOpacity 
                    style={styles.cancelLocationButton}
                    onPress={cancelNewLocation}
                  >
                    <Text style={styles.cancelLocationButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[
                      styles.saveLocationButton,
                      !environmentForm.newLocationName.trim() && styles.disabledSaveButton
                    ]}
                    onPress={saveNewLocation}
                    disabled={!environmentForm.newLocationName.trim()}
                  >
                    <Text style={styles.saveLocationButtonText}>Save Location</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            
            {/* Mood Selection */}
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>How are you feeling right now? *</Text>
              <View style={styles.moodSelector}>
                {moodOptions.map((mood) => (
                  <TouchableOpacity
                    key={mood.value}
                    style={[
                      styles.moodOption,
                      environmentForm.mood === mood.value && styles.selectedMood
                    ]}
                    onPress={() => setEnvironmentForm(prev => ({ ...prev, mood: mood.value }))}
                  >
                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                    <Text style={[
                      styles.moodText,
                      environmentForm.mood === mood.value && styles.selectedMoodText
                    ]}>
                      {mood.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            {/* Notes */}
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Notes</Text>
              <TextInput
                style={styles.textArea}
                value={environmentForm.notes}
                onChangeText={(text) => setEnvironmentForm(prev => ({ ...prev, notes: text }))}
                placeholder="How does this environment feel? Any specific observations about your energy or mood?"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </ScrollView>
          
          <View style={styles.modalActions}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setEnvironmentModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.saveButton, isLoading && styles.disabledButton]}
              onPress={handleEnvironmentSubmit}
              disabled={isLoading}
            >
              <Text style={styles.saveButtonText}>
                {isLoading ? 'Saving...' : 'Save Data'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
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
  currentDate: {
    fontSize: 16,
    fontWeight: '500',
    color: '#cbd5e0',
    marginBottom: 15,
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
  card: {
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
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 10,
  },
  guidanceText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4a5568',
  },
  auraInfo: {
    marginBottom: 15,
  },
  auraType: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  auraLabel: {
    fontSize: 14,
    color: '#718096',
    fontWeight: '500',
  },
  auraValue: {
    fontSize: 16,
    color: '#553c9a',
    fontWeight: '600',
  },
  activeCenters: {
    marginBottom: 10,
  },
  centersList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 5,
  },
  centerTag: {
    backgroundColor: '#e6fffa',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 5,
  },
  centerText: {
    fontSize: 12,
    color: '#234e52',
    fontWeight: '500',
  },
  auraGuidance: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a5568',
    fontStyle: 'italic',
  },
  decisionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  decisionText: {
    fontSize: 16,
    color: '#2d3748',
    fontWeight: '500',
  },
  decisionDay: {
    fontSize: 14,
    color: '#718096',
  },
  decisionPrompt: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a5568',
    marginBottom: 15,
  },
  journalButton: {
    backgroundColor: '#553c9a',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignItems: 'center',
  },
  journalButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  environmentText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a5568',
    marginBottom: 15,
  },
  trackButton: {
    backgroundColor: '#3182ce',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignItems: 'center',
  },
  trackButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#f7fafc',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2d3748',
  },
  closeButton: {
    padding: 8,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  modalActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    gap: 12,
  },
  // Form Styles
  formRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  formGroup: {
    flex: 1,
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#2d3748',
  },
  textArea: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    fontSize: 16,
    color: '#2d3748',
    minHeight: 120,
  },
  // Mood Selector
  moodSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  moodOption: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  selectedMood: {
    backgroundColor: '#553c9a',
    borderColor: '#553c9a',
  },
  moodText: {
    fontSize: 14,
    color: '#4a5568',
    fontWeight: '500',
  },
  selectedMoodText: {
    color: '#ffffff',
  },
  // Option Selector
  optionSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  selectedOption: {
    backgroundColor: '#3182ce',
    borderColor: '#3182ce',
  },
  optionText: {
    fontSize: 14,
    color: '#4a5568',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#ffffff',
  },
  // Temperature Row
  temperatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
  },
  unitOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8f9fa',
  },
  selectedUnit: {
    backgroundColor: '#553c9a',
  },
  unitText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4a5568',
  },
  selectedUnitText: {
    color: '#ffffff',
  },
  // Location Tabs Styles
  locationTabsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  locationTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 6,
  },
  selectedLocationTab: {
    backgroundColor: '#553c9a',
    borderColor: '#553c9a',
  },
  locationEmoji: {
    fontSize: 16,
  },
  locationTabText: {
    fontSize: 14,
    color: '#4a5568',
    fontWeight: '500',
  },
  selectedLocationTabText: {
    color: '#ffffff',
  },
  addLocationTab: {
    backgroundColor: '#f8f9fa',
    borderStyle: 'dashed',
  },
  addLocationText: {
    fontSize: 14,
    color: '#553c9a',
    fontWeight: '600',
  },
  // New Location Input Styles
  newLocationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emojiSelector: {
    width: 48,
    height: 48,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedEmoji: {
    fontSize: 24,
  },
  emojiPickerContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
    marginTop: 10,
  },
  emojiPickerLabel: {
    fontSize: 14,
    color: '#4a5568',
    marginBottom: 10,
    fontWeight: '500',
  },
  emojiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  emojiOption: {
    width: 40,
    height: 40,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedEmojiOption: {
    backgroundColor: '#553c9a',
    borderColor: '#553c9a',
  },
  emojiOptionText: {
    fontSize: 20,
  },
  // New Location Actions
  newLocationActions: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 10,
  },
  cancelLocationButton: {
    flex: 1,
    backgroundColor: '#e2e8f0',
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  cancelLocationButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4a5568',
  },
  saveLocationButton: {
    flex: 2,
    backgroundColor: '#553c9a',
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  disabledSaveButton: {
    opacity: 0.5,
  },
  saveLocationButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  // Mood Selector Styles
  moodSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  moodOption: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    gap: 8,
  },
  selectedMood: {
    backgroundColor: '#553c9a',
    borderColor: '#553c9a',
  },
  moodEmoji: {
    fontSize: 24,
  },
  moodText: {
    fontSize: 14,
    color: '#4a5568',
    fontWeight: '600',
    textAlign: 'center',
  },
  selectedMoodText: {
    color: '#ffffff',
  },
  // Date/Time Toggle Styles
  dateTimeToggle: {
    marginBottom: 15,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#718096',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedBox: {
    backgroundColor: '#553c9a',
    borderColor: '#553c9a',
  },
  checkmark: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: '#ffffff',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#2d3748',
  },
  customDateTimeContainer: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  // Voice Recording Styles
  voiceRecordingContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  recordButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#553c9a',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    gap: 8,
  },
  recordButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  recordingActiveContainer: {
    alignItems: 'center',
    gap: 15,
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  recordingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#f56565',
  },
  recordingText: {
    fontSize: 16,
    color: '#2d3748',
    fontWeight: '600',
  },
  recordingDuration: {
    fontSize: 16,
    color: '#718096',
    fontWeight: '500',
  },
  stopButton: {
    backgroundColor: '#f56565',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  stopButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  recordingLimit: {
    fontSize: 12,
    color: '#f56565',
    textAlign: 'center',
    marginTop: 10,
  },
  voiceNoteContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
  },
  voiceNoteInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  voiceNoteText: {
    fontSize: 14,
    color: '#2d3748',
    fontWeight: '500',
  },
  voiceNoteControls: {
    flexDirection: 'row',
    gap: 10,
  },
  playButton: {
    flex: 1,
    backgroundColor: '#3182ce',
    paddingVertical: 8,
    borderRadius: 16,
    alignItems: 'center',
  },
  playButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#e2e8f0',
    paddingVertical: 8,
    borderRadius: 16,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#4a5568',
    fontSize: 14,
    fontWeight: '600',
  },
  // Standardized Mood Selector (matching Track Environment)
  standardMoodSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  standardMoodOption: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    gap: 8,
  },
  standardMoodEmoji: {
    fontSize: 24,
  },
  standardMoodText: {
    fontSize: 14,
    color: '#4a5568',
    fontWeight: '600',
    textAlign: 'center',
  },
  // Action Buttons
  cancelButton: {
    flex: 1,
    backgroundColor: '#e2e8f0',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a5568',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#553c9a',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
});