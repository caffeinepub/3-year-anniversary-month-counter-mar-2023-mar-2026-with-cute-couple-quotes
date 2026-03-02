export const COUPLE_QUOTES = [
  "Every love story is beautiful, but ours is my favorite.",
  "In you, I've found the love of my life and my closest, truest friend.",
  "Together is a wonderful place to be.",
  "You are my today and all of my tomorrows.",
  "I love you more than yesterday, less than tomorrow.",
  "With you, I am home.",
  "You're my favorite notification.",
  "I choose you. And I'll choose you over and over and over. Without pause, without a doubt, in a heartbeat. I'll keep choosing you.",
  "You are my sunshine on a cloudy day.",
  "Forever is a long time, but I wouldn't mind spending it by your side.",
  "You make my heart smile.",
  "I fell in love with you because of a million tiny things you never knew you were doing.",
  "Being with you never felt wrong. It's the one thing I did right.",
  "You're the peanut butter to my jelly.",
  "I love you to the moon and back.",
  "You are my greatest adventure.",
  "Every moment with you is a treasure.",
  "You're the reason I believe in love.",
  "My heart is perfect because you are inside.",
  "You are my happy place.",
  "I love you more than coffee, and that's saying a lot.",
  "You're my person.",
  "Life is better with you by my side.",
  "You complete me in ways I never knew I needed.",
  "Three years down, forever to go.",
  "Our love story is my favorite book.",
  "You're the best thing that's ever been mine.",
  "I love us.",
  "You're my favorite hello and my hardest goodbye.",
  "With you, every day is Valentine's Day.",
  "You're the missing piece I've been searching for.",
  "I love you not only for what you are, but for what I am when I am with you.",
  "You're my dream come true.",
  "Together we make a perfect pair.",
  "You're my forever and always.",
  "Three years of love, laughter, and endless memories.",
  "You're the one I want to annoy for the rest of my life."
];

/**
 * Assign a quote to each month deterministically
 */
export function getQuoteForMonth(monthIndex: number): string {
  return COUPLE_QUOTES[monthIndex % COUPLE_QUOTES.length];
}
