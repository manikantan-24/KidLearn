import { renderLanguageScreen } from './language-screen.js';
import { META, VOWELS, CONSONANTS, NUMBERS, VOCAB, PHRASES, QUIZ } from '../../data/tamil-content.js';

export function renderTamil(router, params = {}) {
  renderLanguageScreen(router, params, { meta: META, vowels: VOWELS, consonants: CONSONANTS, numbers: NUMBERS, vocab: VOCAB, phrases: PHRASES, quiz: QUIZ }, 'tamil');
}
