export type PageCategory =
  | 'animals'
  | 'vehicles'
  | 'nature'
  | 'food'
  | 'fantasy'
  | 'everyday'
  | 'learning'
  | 'sports'
  | 'music'
  | 'space';

export type ColoringPage = {
  id: string;
  name: string;
  emoji: string;
  category: PageCategory;
};

export const CATEGORY_LABELS: Record<PageCategory, string> = {
  animals: 'حيوانات',
  vehicles: 'مواصلات',
  nature: 'طبيعة',
  food: 'أكل وفاكهة',
  fantasy: 'خيال ومغامرة',
  everyday: 'أشياء حولنا',
  learning: 'نتعلم ونكتشف',
  sports: 'رياضة',
  music: 'موسيقى',
  space: 'فضاء',
};

export const PAGES: ColoringPage[] = [
  { id: 'cat', name: 'قطة', emoji: '🐱', category: 'animals' },
  { id: 'flower', name: 'زهرة', emoji: '🌸', category: 'nature' },
  { id: 'car', name: 'عربية', emoji: '🚗', category: 'vehicles' },
  { id: 'dog', name: 'كلب', emoji: '🐶', category: 'animals' },
  { id: 'rabbit', name: 'أرنب', emoji: '🐰', category: 'animals' },
  { id: 'fish', name: 'سمكة', emoji: '🐟', category: 'animals' },
  { id: 'lion', name: 'أسد', emoji: '🦁', category: 'animals' },
  { id: 'elephant', name: 'فيل', emoji: '🐘', category: 'animals' },
  { id: 'turtle', name: 'سلحفاة', emoji: '🐢', category: 'animals' },
  { id: 'butterfly', name: 'فراشة', emoji: '🦋', category: 'animals' },
  { id: 'bird', name: 'عصفورة', emoji: '🐦', category: 'animals' },
  { id: 'owl', name: 'بومة', emoji: '🦉', category: 'animals' },
  { id: 'dinosaur', name: 'ديناصور', emoji: '🦖', category: 'animals' },
  { id: 'truck', name: 'شاحنة', emoji: '🚚', category: 'vehicles' },
  { id: 'bus', name: 'أتوبيس', emoji: '🚌', category: 'vehicles' },
  { id: 'train', name: 'قطار', emoji: '🚂', category: 'vehicles' },
  { id: 'plane', name: 'طائرة', emoji: '✈️', category: 'vehicles' },
  { id: 'rocket', name: 'صاروخ', emoji: '🚀', category: 'space' },
  { id: 'boat', name: 'قارب', emoji: '⛵', category: 'vehicles' },
  { id: 'tractor', name: 'جرار', emoji: '🚜', category: 'vehicles' },
  { id: 'helicopter', name: 'هليكوبتر', emoji: '🚁', category: 'vehicles' },
  { id: 'firetruck', name: 'سيارة إطفاء', emoji: '🚒', category: 'vehicles' },
  { id: 'tree', name: 'شجرة', emoji: '🌳', category: 'nature' },
  { id: 'sun', name: 'شمس', emoji: '☀️', category: 'nature' },
  { id: 'cloud', name: 'سحابة', emoji: '☁️', category: 'nature' },
  { id: 'rainbow', name: 'قوس قزح', emoji: '🌈', category: 'nature' },
  { id: 'cactus', name: 'صبار', emoji: '🌵', category: 'nature' },
  { id: 'mushroom', name: 'فطر', emoji: '🍄', category: 'nature' },
  { id: 'leaf', name: 'ورقة شجر', emoji: '🍃', category: 'nature' },
  { id: 'apple', name: 'تفاحة', emoji: '🍎', category: 'food' },
  { id: 'banana', name: 'موزة', emoji: '🍌', category: 'food' },
  { id: 'watermelon', name: 'بطيخة', emoji: '🍉', category: 'food' },
  { id: 'carrot', name: 'جزرة', emoji: '🥕', category: 'food' },
  { id: 'orange', name: 'برتقالة', emoji: '🍊', category: 'food' },
  { id: 'cupcake', name: 'كعكة', emoji: '🧁', category: 'food' },
  { id: 'icecream', name: 'آيس كريم', emoji: '🍦', category: 'food' },
  { id: 'unicorn', name: 'حصان وحيد القرن', emoji: '🦄', category: 'fantasy' },
  { id: 'dragon', name: 'تنين', emoji: '🐉', category: 'fantasy' },
  { id: 'robot', name: 'روبوت', emoji: '🤖', category: 'fantasy' },
  { id: 'castle', name: 'قلعة', emoji: '🏰', category: 'fantasy' },
  { id: 'mermaid', name: 'حورية بحر', emoji: '🧜', category: 'fantasy' },
  { id: 'monster', name: 'وحش لطيف', emoji: '👾', category: 'fantasy' },
  { id: 'house', name: 'بيت', emoji: '🏠', category: 'everyday' },
  { id: 'school', name: 'مدرسة', emoji: '🏫', category: 'everyday' },
  { id: 'ball', name: 'كرة', emoji: '⚽', category: 'sports' },
  { id: 'kite', name: 'طائرة ورقية', emoji: '🪁', category: 'everyday' },
  { id: 'gift', name: 'هدية', emoji: '🎁', category: 'everyday' },
  { id: 'number-one', name: 'رقم واحد', emoji: '1️⃣', category: 'learning' },
  { id: 'letter-a', name: 'حرف A', emoji: '🔤', category: 'learning' },
  { id: 'shapes', name: 'أشكال', emoji: '🔺', category: 'learning' },
  { id: 'abacus', name: 'عداد', emoji: '🧮', category: 'learning' },
  { id: 'trophy', name: 'كأس', emoji: '🏆', category: 'sports' },
  { id: 'skateboard', name: 'لوح تزلج', emoji: '🛹', category: 'sports' },
  { id: 'guitar', name: 'جيتار', emoji: '🎸', category: 'music' },
  { id: 'piano', name: 'بيانو', emoji: '🎹', category: 'music' },
  { id: 'drum', name: 'طبلة', emoji: '🥁', category: 'music' },
  { id: 'planet', name: 'كوكب', emoji: '🪐', category: 'space' },
  { id: 'astronaut', name: 'رائد فضاء', emoji: '👨‍🚀', category: 'space' },
  { id: 'star', name: 'نجمة', emoji: '⭐', category: 'space' },
  { id: 'ufo', name: 'مركبة فضائية', emoji: '🛸', category: 'space' },
];