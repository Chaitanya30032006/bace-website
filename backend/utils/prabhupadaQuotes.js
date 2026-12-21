// Authentic statements of His Divine Grace A. C. Bhaktivedanta Swami Prabhupada.
// These are Srila Prabhupada's own words from his books, essays, lectures, conversations, or letters.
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
  },
  {
    text: 'It is your great fortune to be chanting Hare Krishna Mantra. This is the special purpose of human life.',
    source: 'Srila Prabhupada, Letter to Elaine, Mayapur, 1 February 1976'
  },
  {
    text: 'Spiritual life means to become pure, and chanting Hare Krishna will automatically make you pure.',
    source: 'Srila Prabhupada, Letter to Elaine, Mayapur, 1 February 1976'
  },
  {
    text: "The perfection of human life is to develop one's dormant love for God, and thus be released from the terrible cycle of birth and death.",
    source: 'Srila Prabhupada, Letter to Bhakta Steven Knapp, Bombay, 18 December 1975'
  },
  {
    text: 'So to develop attraction for Krishna is not difficult, you simply have to hear about Krishna, his activities, his name, his form and his teaching in Bhagavad-gita.',
    source: 'Srila Prabhupada, Letter to Bhakta Steven Knapp, Bombay, 18 December 1975'
  },
  {
    text: 'The beginning process is to Chant Hare Krishna, follow the four regulative principles and associate with devotees, and take Prasadam of Krishna.',
    source: 'Srila Prabhupada, Letter to Bhakta Steven Knapp, Bombay, 18 December 1975'
  },
  {
    text: 'So chant Hare Krishna Mantra and be happy. That is my desire.',
    source: 'Srila Prabhupada, Letter to Mondakini, Los Angeles, 8 February 1970'
  },
  {
    text: 'Our program is the same everywhere, chanting, dancing, and feasting on Krishna prasadam.',
    source: 'Srila Prabhupada, Letter to Mohanananda, Delhi, 6 December 1971'
  },
  {
    text: 'A little land, some cows, enough. Balance of time chant Hare Krishna and be happy.',
    source: 'Srila Prabhupada, Letter to Mohanananda, Delhi, 6 December 1971'
  },
  {
    text: 'Please take full advantage of this movement and be successful within this life.',
    source: 'Srila Prabhupada, Letter to Boys and Girls, New York, 21 April 1968'
  },
  {
    text: 'Use this opportunity for making life successful and go back to Krishna, back to Home.',
    source: 'Srila Prabhupada, Letter to Boys and Girls, New York, 21 April 1968'
  },
  {
    text: 'Physical presence is immaterial; presence of the transcendental sound received from the spiritual master should be the guidance of life.',
    source: 'Srila Prabhupada, Letter to Brahmananda and others, San Francisco, 19 January 1967'
  },
  {
    text: 'So we must have the necessary unflinching faith in Krishna and Spiritual Master, and the strength will be supplied by Krishna.',
    source: 'Srila Prabhupada, Letter to Satsvarupa, Seattle, 28 September 1968'
  },
  {
    text: 'This is the secret of success in Krishna Consciousness—unflinching faith in Krishna and in the Spiritual Master enlightens a devotee in the progressive march of Krishna Consciousness.',
    source: 'Srila Prabhupada, Letter to Hamsaduta, Seattle, 10 October 1968'
  },
  {
    text: 'So do not miss the opportunity of your present human form of body.',
    source: 'Srila Prabhupada, Letter to Sriman Murthy, Los Angeles, 22 May 1970'
  },
  {
    text: 'Regular and attentive chanting, along with following the four regulative principles will keep one pure. Simply by following these principles and chanting Hare Krishna one can make his life successful and perfect.',
    source: 'Srila Prabhupada, Letter to Tosana, Calcutta, 20 February 1972'
  },
  {
    text: 'Please take this knowledge and make your life successful.',
    source: 'Srila Prabhupada, Letter to Sucandra, Tokyo, 22 April 1972'
  },
  {
    text: 'Always keep this enthusiasm, and increase it more and more, and Krishna will give you all help and guidance.',
    source: 'Srila Prabhupada, Letter to Gunagrahi, Tokyo, 22 April 1972'
  },
  {
    text: 'We must deliver this pure science of God to everyone and give them the chance to make their lives successful.',
    source: 'Srila Prabhupada, Letter to Trai, Hawaii, 5 May 1972'
  },
  {
    text: "To take to Krishna consciousness means to make one's life successful, as well as helping others to make their lives successful.",
    source: 'Srila Prabhupada, Letter to Mr. M.K. Kaul, Ahmedabad, 28 September 1975'
  },
  {
    text: 'The association of devotees is the most important element in learning Krishna Consciousness way of life.',
    source: 'Srila Prabhupada, Letter to Sacisuta, Los Angeles, 14 February 1970'
  },
  {
    text: 'So constant association and working cooperatively with devotees is the prime and easy method to relearn our original good habit of Krsna Consciousness.',
    source: 'Srila Prabhupada, Letter to Sacisuta, Los Angeles, 14 February 1970'
  },
  {
    text: 'Under all circumstances you must remain in the association of devotees. Do not let yourself fall out of this association.',
    source: 'Srila Prabhupada, Letter to Parvati, Bombay, 27 December 1974'
  },
  {
    text: 'The best way to make advancement in Krishna consciousness is by the association of advanced devotees.',
    source: 'Srila Prabhupada, Letter to Kim Korstad, Bombay, 16 April 1977'
  },
  {
    text: "This is our principle, whatever talent we have we shall engage it in Krishna's service. In that way Krishna will be satisfied and thereby we will also be satisfied.",
    source: 'Srila Prabhupada, Letter to Kim Korstad, Bombay, 16 April 1977'
  },
  {
    text: 'The association of devotees is the only solace for our existence.',
    source: 'Srila Prabhupada, Letter to Yadunandana, San Francisco, 26 March 1968'
  },
  {
    text: "Live a simple life. Take a little milk and food grains, chant Hare Krishna and worship Sri Sri Radha Krishna deity, that's all. That will make you perfect.",
    source: 'Srila Prabhupada, Letter to Yamuna, Calcutta, 5 February 1977'
  },
  {
    text: "The process of Krishna consciousness is very simple. Everything belongs to Krishna, so our only duty is to give everything for Krishna's service, and chant Hare Krishna.",
    source: 'Srila Prabhupada, Letter to Yashma Sarna, Vrindaban, 11 December 1975'
  },
  {
    text: 'Simply by vibrating the Hare Krsna Mahamantra sixteen rounds daily one advances to the stage of sadacara or good habits and when he is pure in consciousness by devotional service, he advances to the stage of ecstatic love of Krsna.',
    source: 'Srila Prabhupada, Letter to Vaikunthanatha, Allahabad, 12 January 1971'
  },
  {
    text: 'Your only business is to understand what you are, what God is, what is this world, what is your relationship.',
    source: 'Srila Prabhupada, Conversation, San Francisco, 1 April 1969'
  },
  {
    text: 'Your only business is to follow the four principles of regulative life and chant Hare Krishna sixteen rounds.',
    source: 'Srila Prabhupada, Room Conversation, Columbus, Ohio, 10 May 1969'
  },
  {
    text: "Don't try to understand Krishna. Simply try to love Him. That is perfection.",
    source: 'Srila Prabhupada, Room Conversation, London, 17 August 1971'
  },
  {
    text: "Therefore our only business: how to love Krishna, how to serve Krishna. That's all.",
    source: 'Srila Prabhupada, Room Conversation, London, 17 August 1971'
  },
  {
    text: "Make yourself successful. Don't waste a single moment. Every moment should be utilized to serve Krishna.",
    source: 'Srila Prabhupada, Darsana, San Francisco, 28 June 1971'
  },
  {
    text: "You are elevated from animal life only for this reason, that you can take up this line of action, Hare Krishna. The animal cannot take up. So don't miss this chance.",
    source: 'Srila Prabhupada, Lecture on Bhagavad-gita 9.22-23, New York, 8 December 1966'
  },
  {
    text: 'So the highest perfection of human life is to attain the brahminical qualification, then everything will be clearly understood: what is God, what I am, what is my relationship with God, what is this world.',
    source: 'Srila Prabhupada, Lecture, London, 8 August 1971'
  },
  {
    text: 'We are not magician, but we ask our students "Simply you chant this transcendental vibration," and he becomes gradually cleansed of all dirty things within the heart. This is our process.',
    source: 'Srila Prabhupada, Lecture on Bhagavad-gita 2.11, Edinburgh, 16 July 1972'
  },
  {
    text: 'Except—this is the clear and simple truth—except chanting Hare Krishna mantra, there is no other business of the human being.',
    source: 'Srila Prabhupada, Morning Walk, Perth, 8 May 1975'
  },
  {
    text: 'Life is so valuable that we cannot waste even a second without any profit.',
    source: 'Srila Prabhupada, Lecture on Srimad-Bhagavatam 7.6.6, New Vrindaban, 22 June 1976'
  },
  {
    text: 'So we should not waste our this valuable life whimsically. That is the instruction of all Vedic literature. Don\'t spoil it.',
    source: 'Srila Prabhupada, Lecture on Srimad-Bhagavatam, New York, 16 April 1969'
  },
  {
    text: 'The real purpose of human life is to attain the spiritual platform and return to Godhead.',
    source: 'Srila Prabhupada, Caitanya-caritamrta, Madhya-lila 7.128, Purport'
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
