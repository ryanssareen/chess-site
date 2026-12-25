import * as React from 'react';

/**
 * EvalBar — from chess-site@0.1.0.
 */
export interface EvalBarProps {
  score?: string;
  perspective?: "white" | "black";
  className?: string;
}

export declare const EvalBar: React.ComponentType<EvalBarProps>;
