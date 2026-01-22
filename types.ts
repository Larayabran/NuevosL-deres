
export interface QuestionItem {
  id: string;
  question: string;
  answer: string;
  category: 'Licencias' | 'Sueldos' | 'Egresos/efectivizaciones' | 'Beneficios/Reconocimientos' | 'ART';
}

export type SlideId = 'intro' | 'overview' | 'interactive-faq' | 'thanks';

export interface Message {
  role: 'user' | 'model';
  text: string;
}