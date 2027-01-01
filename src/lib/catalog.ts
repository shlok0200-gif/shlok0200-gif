import type { GiftTemplateKey } from './supabase';

export type Category = {
  key: string;
  name: string;
  emoji: string;
  tagline: string;
  template: GiftTemplateKey;
};

export const CATEGORIES: Category[] = [
  { key: 'birthday', name: 'Birthday', emoji: '🎂', tagline: 'A full journey of surprises', template: 'cake' },
  { key: 'anniversary', name: 'Anniversary', emoji: '❤️', tagline: 'Celebrate every year together', template: 'hearts' },
  { key: 'love', name: 'Love & Proposal', emoji: '💍', tagline: 'Ask the biggest question', template: 'proposal' },
  { key: 'friendship', name: 'Friendship', emoji: '🫂', tagline: 'For the ones who get you', template: 'giftbox' },
  { key: 'valentine', name: "Valentine's Day", emoji: '💌', tagline: 'A love letter, delivered', template: 'envelope' },
  { key: 'apology', name: 'Apology', emoji: '🥺', tagline: 'Say sorry, beautifully', template: 'letter' },
  { key: 'thanks', name: 'Thank You', emoji: '🌸', tagline: 'Gratitude in full bloom', template: 'hearts' },
  { key: 'festival', name: 'Festival', emoji: '🎉', tagline: 'Lights, colour & joy', template: 'fireworks' },
  { key: 'newyear', name: 'New Year', emoji: '✨', tagline: 'Ring in fresh beginnings', template: 'fireworks' },
  { key: 'custom', name: 'Custom', emoji: '🎁', tagline: 'Your way, entirely', template: 'slideshow' },
];

export function categoryByKey(key: string): Category {
  return CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[0];
}

export type TemplateDef = {
  key: GiftTemplateKey;
  name: string;
  description: string;
};

export const TEMPLATES: TemplateDef[] = [
  { key: 'cake', name: 'Birthday Cake', description: 'A full birthday journey, ending in a spoken song' },
  { key: 'envelope', name: 'Love Envelope', description: 'A sealed envelope that opens with a handwritten letter' },
  { key: 'giftbox', name: 'Mystery Gift Box', description: 'A shaking box that bursts open with your message' },
  { key: 'hearts', name: 'Floating Hearts', description: 'A sky of drifting hearts and flowers' },
  { key: 'fireworks', name: 'Fireworks Night', description: 'A dazzling firework show with your wish' },
  { key: 'letter', name: 'Handwritten Letter', description: 'A letter that writes itself, word by word' },
  { key: 'slideshow', name: 'Photo Story', description: 'A cinematic slideshow of your favourite moments' },
  { key: 'proposal', name: 'The Big Question', description: 'A ring, a question and a thousand hearts' },
];

export type ThemeDef = { key: string; name: string; bg: string; accent: string; text: string };

export const THEMES: ThemeDef[] = [
  { key: 'rose', name: 'Rose', bg: 'linear-gradient(160deg,#3d0a24 0%,#1a0812 100%)', accent: '#f472b6', text: '#fdeef5' },
  { key: 'lavender', name: 'Lavender', bg: 'linear-gradient(160deg,#2b1b4d 0%,#140a1e 100%)', accent: '#a78bfa', text: '#f0eafc' },
  { key: 'midnight', name: 'Midnight', bg: 'linear-gradient(160deg,#0f172a 0%,#020617 100%)', accent: '#7ef0c9', text: '#e2f5ee' },
  { key: 'sunset', name: 'Sunset', bg: 'linear-gradient(160deg,#4a1a05 0%,#1c0a02 100%)', accent: '#fb923c', text: '#fff1e4' },
  { key: 'gold', name: 'Golden', bg: 'linear-gradient(160deg,#3a2a05 0%,#171003 100%)', accent: '#fbbf24', text: '#fdf3d7' },
  { key: 'mint', name: 'Mint Cream', bg: 'linear-gradient(160deg,#0b3a2e 0%,#04120d 100%)', accent: '#6ee7b7', text: '#e4fbf1' },
];

export function themeByKey(key: string): ThemeDef {
  return THEMES.find((t) => t.key === key) ?? THEMES[0];
}

export type TrackDef = { title: string; url: string };
// Royalty-free tracks (Pixabay CDN, license: Pixabay Content License — free for commercial use).
export const TRACKS: TrackDef[] = [
  {
    title: 'Gentle Piano (Pixabay)',
    url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_1718c4f86b.mp3',
  },
  {
    title: 'Sweet Dreams (Pixabay)',
    url: 'https://cdn.pixabay.com/audio/2021/11/25/audio_1a5b4d1f9c.mp3',
  },
  {
    title: 'Celebration (Pixabay)',
    url: 'https://cdn.pixabay.com/audio/2022/01/14/audio_6a127a4dad.mp3',
  },
];
