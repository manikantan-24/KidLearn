import { renderLanguageScreen } from './language-screen.js';
import { META, VOWELS, CONSONANTS, NUMBERS, VOCAB, PHRASES, QUIZ } from '../../data/hindi-content.js';

export function renderHindi(router, params = {}) {
  renderLanguageScreen(router, params, { meta: META, vowels: VOWELS, consonants: CONSONANTS, numbers: NUMBERS, vocab: VOCAB, phrases: PHRASES, quiz: QUIZ }, 'hindi');
}
