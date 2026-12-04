/**
 * Mock layer — substitua as funções abaixo pela integração real com o backend.
 * Cada função está isolada e documentada para facilitar a troca.
 */

import type { ReviewItem, SimulationResult, UserProgress } from '../types';

// TODO: substituir por POST /api/results
export async function saveResult(_result: SimulationResult): Promise<void> {
  const stored = JSON.parse(localStorage.getItem('questpro:results') ?? '[]');
  stored.push({ ..._result, savedAt: new Date().toISOString() });
  localStorage.setItem('questpro:results', JSON.stringify(stored));
}

// TODO: substituir por GET /api/results
export async function getResults(): Promise<SimulationResult[]> {
  return JSON.parse(localStorage.getItem('questpro:results') ?? '[]');
}

// TODO: substituir por GET /api/review
export async function getReviewQueue(): Promise<ReviewItem[]> {
  return JSON.parse(localStorage.getItem('questpro:review') ?? '[]');
}

// TODO: substituir por PUT /api/review
export async function saveReviewQueue(queue: ReviewItem[]): Promise<void> {
  localStorage.setItem('questpro:review', JSON.stringify(queue));
}

// TODO: substituir por GET /api/progress
export async function getUserProgress(): Promise<UserProgress | null> {
  const raw = localStorage.getItem('questpro:progress');
  return raw ? JSON.parse(raw) : null;
}

// TODO: substituir por PUT /api/progress
export async function saveUserProgress(progress: UserProgress): Promise<void> {
  localStorage.setItem('questpro:progress', JSON.stringify(progress));
}
