const ADJ = ['سعيد', 'لامع', 'مرح', 'شجاع', 'لطيف', 'سريع', 'هادئ', 'مشرق', 'مبهج', 'عبقري'];
const NOUN = ['أسد', 'نجمة', 'فراشة', 'قط', 'أرنب', 'قمر', 'شمس', 'زهرة', 'دلفين', 'طائر', 'فقمة', 'بطريق'];

export function pickNickname(): string {
  const n = NOUN[Math.floor(Math.random() * NOUN.length)];
  const a = ADJ[Math.floor(Math.random() * ADJ.length)];
  return `${n} ${a}`;
}