import { Horoscope } from '../types';

const ZODIAC_SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer',
  'Leo', 'Virgo', 'Libra', 'Scorpio',
  'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

const WEIRD_PREDICTIONS = [
  "A sandwich will try to communicate with you. Listen, but do not promise anything.",
  "Your socks are planning a revolution. Wear sandals to assert dominance.",
  "The moon is judging your choice of wallpaper today. Hide your shame.",
  "Gravity will be 2% stronger for you at 3 PM. Avoid light objects.",
  "You will find a coin from a non-existent country. Do not spend it on bread.",
  "Silence is golden, but your silence will sound like a tuba today.",
  "A squirrel knows your middle name and is unimpressed.",
  "Check twice before opening the fridge; a small gnome might be organizing your cheese.",
  "Your reflection will wave back five seconds late. Stay calm.",
  "Beware of pigeons wearing tiny hats. They are overqualified for their jobs.",
  "The color blue will taste like static electricity for exactly forty minutes.",
  "You will accidentally invent a new vowel while sneezing.",
  "Your shadow will attempt to take a nap. Let it rest.",
  "A cloud shaped like your high school teacher will follow you for three blocks.",
  "Your left elbow will become suddenly magnetic. Keep away from cutlery."
];

export function generateDailyHoroscopes(): Horoscope[] {
  const timestamp = new Date().setHours(0, 0, 0, 0);
  return ZODIAC_SIGNS.map(sign => {
    const randomPrediction = WEIRD_PREDICTIONS[Math.floor(Math.random() * WEIRD_PREDICTIONS.length)];
    return {
      sign,
      prediction: randomPrediction,
      timestamp,
      image: `https://api.dicebear.com/7.x/bottts/svg?seed=${sign}-${timestamp}`,
    };
  });
}

export function getStoredHoroscopes(): Horoscope[] {
  const stored = localStorage.getItem('katje_horoscopes');
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function syncHoroscopes(): Horoscope[] {
  const current = getStoredHoroscopes();
  const today = new Date().setHours(0, 0, 0, 0);

  if (current.length === 0 || current[0].timestamp !== today) {
    const fresh = generateDailyHoroscopes();
    localStorage.setItem('katje_horoscopes', JSON.stringify(fresh));
    return fresh;
  }
  return current;
}
