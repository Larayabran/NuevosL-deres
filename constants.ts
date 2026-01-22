
import { QuestionItem } from './types';

export const FAQ_DATA: QuestionItem[] = [
  {
    id: '1',
    category: 'Licencias',
    question: '¿Cuándo debo aprobar las licencias solicitadas por mi equipo?',
    answer: 'Cuánto antes, esto es fundamental para la gestión y liquidación de las licencias.'
  },
  {
    id: '2',
    category: 'Licencias',
    question: '¿Qué pasa si un colaborador nuevo falta y no tiene usuario en la plataforma?',
    answer: 'Debe informar la ausencia por mail y una vez que esté de alta registra la ausencia y carga el certificado en caso de corresponder.'
  },
  {
    id: '3',
    category: 'Licencias',
    question: '¿Los días de vacaciones se vencen?',
    answer: 'Vacaciones legales no se vencen, pero recomendamos que no se acumulen. Las vacaciones por propuesta laboral no se pueden acumular (se usan dentro del período).'
  },
  {
    id: '4',
    category: 'Licencias',
    question: 'Me llega un certificado por foto ¿lo tengo que informar yo?',
    answer: 'No, el colaborador es el responsable de gestionar la ausencia y cargar el certificado.'
  },
  {
    id: '5',
    category: 'Licencias',
    question: '¿Puedo autorizar días extras de licencia?',
    answer: 'La gestión de días compensatorios o extras son parte de tu gestión como líder.'
  },
  {
    id: '6',
    category: 'Licencias',
    question: '¿Qué hago si un colaborador no carga la licencia y ya se tomó el día?',
    answer: 'Acordar la carga inmediata. Es importante que no queden ausencias sin registrar.'
  },
  {
    id: '7',
    category: 'Licencias',
    question: '¿Qué pasa si un colaborador se enferma estando de vacaciones?',
    answer: 'Las vacaciones se cortan y vuelven a empezar cuando tiene el alta médica.'
  },
  {
    id: '8',
    category: 'Licencias',
    question: '¿Puede trabajar igual alguien que está de licencia?',
    answer: 'No. La licencia médica inhabilita la prestación de servicios, incluso remoto.'
  },
  {
    id: '9',
    category: 'Licencias',
    question: '¿Hasta cuándo puede trabajar una embarazada?',
    answer: 'Hasta la fecha determinada por ANSES. Generalmente puede trabajar hasta 10 días antes de la fecha probable de parto.'
  },
  {
    id: '10',
    category: 'ART',
    question: '¿Qué hago si un colaborador se accidenta?',
    answer: 'Llamar a URG y avisar a Talentos.'
  },
  {
    id: '23',
    category: 'ART',
    question: '¿Cómo se procede ante un accidente por ART?',
    answer: 'Talentos hace la denuncia y el médico indica licencia, el colaborador no puede trabajar hasta el alta médica.'
  },
  {
    id: '11',
    category: 'Licencias',
    question: '¿Cómo se solicitan días adelantados de vacaciones o sin goce de sueldo?',
    answer: 'El colaborador debe gestionar la autorización: hasta 2 días aprueba Gerente, más de 2 días aprueba Director y cargar un ticket para que se asignen en la plataforma.'
  },
  {
    id: '12',
    category: 'Beneficios/Reconocimientos',
    question: '¿Cuándo se puede usar el día fyo/Amauta?',
    answer: 'Se acredita una vez que la persona cumple el periodo a prueba y se puede utilizar hasta el 31-12 de cada año.'
  },
  {
    id: '13',
    category: 'Sueldos',
    question: '¿Qué hago si un colaborador tiene una consulta sobre el sueldo?',
    answer: 'Informarle que cargue un ticket con el print del recibo de sueldo y la consulta lo más detallada posible.'
  },
  {
    id: '14',
    category: 'Sueldos',
    question: '¿Se pueden pedir anticipos de sueldo?',
    answer: 'Excepto en diciembre, todos los meses se pueden solicitar anticipos de sueldo. Se piden antes del 10 de cada mes y se acreditan el 15.'
  },
  {
    id: '15',
    category: 'Sueldos',
    question: '¿Se pueden pedir préstamos personales?',
    answer: 'La política de préstamos alcanza a Líderes, Gerentes y Directores.'
  },
  {
    id: '16',
    category: 'Egresos/efectivizaciones',
    question: '¿Qué debo hacer si un colaborador renuncia?',
    answer: 'Debes coordinar con la persona el último día de trabajo y mandar un mail a Talentos informando cuánto antes.'
  },
  {
    id: '17',
    category: 'Egresos/efectivizaciones',
    question: '¿Hasta qué hora se trabaja el último día?',
    answer: 'El último día debe ser jornada completa de trabajo.'
  },
  {
    id: '18',
    category: 'Egresos/efectivizaciones',
    question: '¿Un colaborador puede tomarse días de vacaciones antes de renunciar?',
    answer: 'No. Los días pendientes se pagan en la liquidación final, pero no se pueden tomar si ya presentó renuncia.'
  },
  {
    id: '19',
    category: 'Egresos/efectivizaciones',
    question: '¿Cuándo efectivizar un pasante?',
    answer: 'Un pasante puede ser efectivizado el primer día del mes.'
  },
  {
    id: '20',
    category: 'Egresos/efectivizaciones',
    question: '¿Qué debo hacer si se termina una pasantía?',
    answer: 'Mandar un mail a Talentos informando la fecha y el motivo.'
  },
  {
    id: '21',
    category: 'Beneficios/Reconocimientos',
    question: '¿Qué hago ante casamientos, nacimientos o graduaciones?',
    answer: 'Indicar que se comunique con el área de Talentos para recibir las indicaciones. En nacimientos, solicitar foto e info del bebé (nombre y peso) y enviar a Talentos.'
  },
  {
    id: '22',
    category: 'Beneficios/Reconocimientos',
    question: '¿Cómo solicito un esfuerzo destacado?',
    answer: 'Enviando un mail a Talentos con la solicitud y el detalle. Tu TBP lo analizará y te comunicará.'
  }
];

export const SYSTEM_PROMPT = `
Eres un asistente de IA experto en Administración de Personal y Gestión del Talento de la empresa "fyo".
Tu objetivo es ayudar a los Líderes con dudas administrativas basándote exclusivamente en la siguiente base de conocimiento:

${FAQ_DATA.map(f => `P: ${f.question}\nR: ${f.answer}`).join('\n\n')}

Reglas:
1. Responde de forma amable, profesional y directa.
2. Si la información no está en la base de conocimiento, sugiere amablemente contactar al área de Talentos o al Business Partner (TBP).
3. Usa un tono que empodere al líder en su gestión.
`;