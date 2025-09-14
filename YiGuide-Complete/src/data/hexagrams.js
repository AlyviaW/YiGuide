export const hexagrams = [
  {
    id: 1,
    name: "乾 (Qián) - The Creative",
    symbol: "☰",
    unicode: "4DC0",
    description: "Pure yang energy, representing heaven, creativity, and leadership.",
    advice: "Take initiative and lead with confidence. Your creative energy is at its peak - start that project you've been planning."
  },
  {
    id: 2,
    name: "坤 (Kūn) - The Receptive", 
    symbol: "☷",
    unicode: "4DC7",
    description: "Pure yin energy, representing earth, receptivity, and nurturing.",
    advice: "Practice patience and receptivity. Listen more than you speak today, and be open to learning from others."
  },
  {
    id: 3,
    name: "屯 (Zhūn) - Difficulty at Beginning",
    symbol: "☳",
    unicode: "4DC3", 
    description: "Thunder over water - initial challenges that lead to growth.",
    advice: "Persevere through initial difficulties. Every expert was once a beginner - focus on small, consistent progress."
  },
  {
    id: 4,
    name: "蒙 (Méng) - Youthful Folly",
    symbol: "☶",
    unicode: "4DC6",
    description: "Mountain over water - the importance of learning and guidance.",
    advice: "Embrace your beginner's mind. Ask questions without shame and seek mentorship from those more experienced."
  },
  {
    id: 5,
    name: "需 (Xū) - Waiting",
    symbol: "☵",
    unicode: "4DC5",
    description: "Water over heaven - patient waiting for the right moment.",
    advice: "Practice strategic patience. Use this waiting time to prepare and strengthen yourself for upcoming opportunities."
  },
  {
    id: 6,
    name: "訟 (Sòng) - Conflict",
    symbol: "☰",
    unicode: "4DC0",
    description: "Heaven over water - the need to resolve disputes wisely.",
    advice: "Approach conflicts with wisdom and fairness. Sometimes the best victory is finding a peaceful resolution."
  },
  {
    id: 7,
    name: "師 (Shī) - The Army",
    symbol: "☷",
    unicode: "4DC7", 
    description: "Earth over water - organized effort and discipline.",
    advice: "Success requires discipline and teamwork. Organize your efforts and work systematically toward your goals."
  },
  {
    id: 8,
    name: "比 (Bǐ) - Holding Together",
    symbol: "☵",
    unicode: "4DC5",
    description: "Water over earth - unity and mutual support.",
    advice: "Seek supportive relationships and communities. You don't have to face challenges alone."
  },
  {
    id: 9,
    name: "小畜 (Xiǎo Chù) - Small Taming",
    symbol: "☴",
    unicode: "4DC4",
    description: "Wind over heaven - gentle but persistent influence.",
    advice: "Make small, consistent improvements. Gentle persistence often achieves more than forceful action."
  },
  {
    id: 10,
    name: "履 (Lǚ) - Treading",
    symbol: "☰",
    unicode: "4DC0",
    description: "Heaven over lake - careful conduct and proper behavior.",
    advice: "Pay attention to your conduct and relationships. Small courtesies and proper behavior open many doors."
  }
];

// Expanded hexagram set for richer experience
export const getRandomHexagram = () => {
  const randomIndex = Math.floor(Math.random() * hexagrams.length);
  return hexagrams[randomIndex];
};