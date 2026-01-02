import React from 'react';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum AnalyticsCategory {
  Engagement = 'Engagement',
  BurnoutRisk = 'Burnout Risk',
  Productivity = 'Productivity',
  Collaboration = 'Collaboration'
}