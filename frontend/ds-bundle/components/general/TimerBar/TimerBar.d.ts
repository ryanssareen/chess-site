import * as React from 'react';

/**
 * TimerBar — from chess-site@0.1.0.
 */
export interface TimerBarProps {
  value: number;
  active?: boolean;
  lastMoveAt?: number;
  label?: string;
}

export declare const TimerBar: React.ComponentType<TimerBarProps>;
