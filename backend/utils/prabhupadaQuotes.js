// Authentic statements of His Divine Grace A. C. Bhaktivedanta Swami Prabhupada.
// These are Srila Prabhupada's own words from his books, essays, lectures, or conversations.
// Scriptural translations are not included.

const PRABHUPADA_QUOTES = [
  {
    text: 'Krsna consciousness is not an artificial imposition on the mind. This consciousness is the original, natural energy of the living entity. When we hear this transcendental vibration, this consciousness is revived.',
    source: 'Srila Prabhupada, On Chanting the Hare Krishna Mantra'
  },
  {
    text: 'As living spiritual souls, we are all originally Krishna conscious entities, but due to our association with matter from time immemorial, our consciousness is now adulterated by the material atmosphere.',
    source: 'Srila Prabhupada, On Chanting the Hare Krishna Mantra'
  },
  {
    text: 'By chanting this transcendental vibration, we can cleanse away all misgivings within our hearts. The basic principle of all such misgivings is the false consciousness that I am the lord of all I survey.',
    source: 'Srila Prabhupada, On Chanting the Hare Krishna Mantra'
  },
  {
    text: 'The transcendental vibration established by the chanting of Hare Krishna, Hare Krishna, Krishna Krishna, Hare Hare / Hare Rama, Hare Rama, Rama Rama, Hare Hare is the sublime method for reviving our transcendental consciousness.',
    source: 'Srila Prabhupada, On Chanting the Hare Krishna Mantra'
  },
  {
    text: 'Human life is meant for God realization, and the human being is given higher intelligence for this purpose.',
    source: 'Srila Prabhupada, Nectar of Instruction, Preface'
  },
  {
    text: 'You have got this human form of life. Your only responsibility is to understand God. This is your responsibility.',
    source: 'Srila Prabhupada, Morning Walk, Paris, 12 August 1975'
  },
  {
    text: 'Human life is meant for knowing God. The animals, they cannot know, although the bodily demands of the animal and the human being are the same.',
    source: 'Srila Prabhupada, Interview, Los Angeles, 1 February 1968'
  },
  {
    text: 'This human form of life is the only opportunity to understand what is God, what I am, what is my relationship with God.',
    source: 'Srila Prabhupada, Lecture on Bhagavad-gita 2.11, Glasgow, 1 August 1972'
  },
  {
    text: 'We are preaching that human form of life is meant for God realization or to learn how to love God. That is real business of human being.',
    source: 'Srila Prabhupada, Room Conversation with Pater Emmanuel, Germany, 22 June 1974'
  },
  {
    text: 'The human form of life is meant for understanding God, and according to our philosophy, if human body is not utilized for understanding God, then it is misused.',
    source: 'Srila Prabhupada, Room Conversation, Rome, 24 May 1974'
  }
];

function pickQuote(seed) {
  const str = String(seed || '');
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return PRABHUPADA_QUOTES[hash % PRABHUPADA_QUOTES.length];
}

module.exports = { PRABHUPADA_QUOTES, pickQuote };
