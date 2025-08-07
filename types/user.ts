export interface User {
  id: string;
  fullName: string;
  email: string;
  authMethod: 'email' | 'google' | 'apple';
  createdAt: Date;
  humanDesignType?: 'Reflector' | 'Generator' | 'Manifestor' | 'Projector';
  chartData?: HumanDesignChart;
  onboardingCompleted: boolean;
  preferences?: UserPreferences;
}

export interface HumanDesignChart {
  type: string;
  profile: string;
  authority: string;
  centers: {
    head: boolean;
    ajna: boolean;
    throat: boolean;
    g: boolean;
    heart: boolean;
    spleen: boolean;
    sacral: boolean;
    solarPlexus: boolean;
    root: boolean;
  };
  gates: number[];
  channels: number[];
  birthData: {
    name: string;
    date: string;
    time: string;
    location: string;
    unknownTime: boolean;
  };
}

export interface UserPreferences {
  focusAreas: string[];
  decisionStyle: string;
  energyAwareness: string;
  notificationSettings: {
    dailyReflection: boolean;
    environmentCheck: boolean;
    decisionReminders: boolean;
    lunarPhase: boolean;
    auraShifts: boolean;
  };
}

export interface OnboardingData {
  decisionStyle: string;
  decisionElaboration?: string;
  energyPatterns: string;
  energyDetails?: string;
  preferences: string[];
}