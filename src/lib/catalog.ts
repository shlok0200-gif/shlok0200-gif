import type { GiftTemplateKey, Plan } from './supabase';

export type Category = {
  key: string;
  name: string;
  emoji: string;
  tagline: string;
  template: GiftTemplateKey;
  minPlan: Plan;
};

export const CATEGORIES: Category[] = [
  { key: 'birthday', name: 'Birthday', emoji: '🎂', tagline: 'Candles, cake & confetti', template: 'cake', minPlan: 'free' },
  { key: 'anniversary', name: 'Anniversary', emoji: '❤️', tagline: 'Celebrate every year together', template: 'hearts', minPlan: 'free' },
  { key: 'love', name: 'Love & Proposal', emoji: '💍', tagline: 'Ask the biggest question', template: 'proposal', minPlan: 'plus' },
  { key: 'friendship', name: 'Friendship', emoji: '🫂', tagline: 'For the ones who get you', template: 'giftbox', minPlan: 'free' },
  { key: 'valentine', name: "Valentine's Day", emoji: '💌', tagline: 'A love letter, delivered', template: 'envelope', minPlan: 'free' },
  { key: 'apology', name: 'Apology', emoji: '🥺', tagline: 'Say sorry, beautifully', template: 'letter', minPlan: 'free' },
  { key: 'thanks', name: 'Thank You', emoji: '🌸', tagline: 'Gratitude in full bloom', template: 'hearts', minPlan: 'free' },
  { key: 'festival', name: 'Festival', emoji: '🎉', tagline: 'Lights, colour & joy', template: 'fireworks', minPlan: 'free' },
  { key: 'newyear', name: 'New Year', emoji: '✨', tagline: 'Ring in fresh beginnings', template: 'fireworks', minPlan: 'free' },
  { key: 'custom', name: 'Custom', emoji: '🎁', tagline: 'Your way, entirely', template: 'slideshow', minPlan: 'plus' },
];

export function categoryByKey(key: string): Category {
  return CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[0];
}

export const PLAN_ORDER: Record<Plan, number> = { free: 0, plus: 1, premium: 2 };

export function planAtLeast(plan: Plan, min: Plan): boolean {
  return PLAN_ORDER[plan] >= PLAN_ORDER[min];
}

export type TemplateDef = {
  key: GiftTemplateKey;
  name: string;
  description: string;
  minPlan: Plan;
};

export const TEMPLATES: TemplateDef[] = [
  { key: 'cake', name: 'Birthday Cake', description: 'Blow out the candles to reveal your wish', minPlan: 'free' },
  { key: 'envelope', name: 'Love Envelope', description: 'A sealed envelope that opens with a handwritten letter', minPlan: 'free' },
  { key: 'giftbox', name: 'Mystery Gift Box', description: 'A shaking box that bursts open with your message', minPlan: 'free' },
  { key: 'hearts', name: 'Floating Hearts', description: 'A sky of drifting hearts and flowers', minPlan: 'free' },
  { key: 'fireworks', name: 'Fireworks Night', description: 'A dazzling firework show with your wish', minPlan: 'free' },
  { key: 'letter', name: 'Handwritten Letter', description: 'A letter that writes itself, word by word', minPlan: 'free' },
  { key: 'slideshow', name: 'Photo Story', description: 'A cinematic slideshow of your favourite moments', minPlan: 'plus' },
  { key: 'proposal', name: 'The Big Question', description: 'A ring, a question and a thousand hearts', minPlan: 'plus' },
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

export type PlanDef = {
  key: Plan;
  name: string;
  price: string;
  period: string;
  blurb: string;
  features: string[];
  highlight?: boolean;
};

export const PLANS: PlanDef[] = [
  {
    key: 'free',
    name: 'Free',
    price: '₹0',
    period: 'forever',
    blurb: 'Start surprising in seconds.',
    features: [
      'Basic templates',
      'Personalised text',
      'Limited animations',
      'All gift categories',
    ],
  },
  {
    key: 'plus',
    name: 'Plus',
    price: '₹149',
    period: 'per gift',
    blurb: 'Photos and richer magic.',
    features: [
      'Everything in Free',
      'Premium templates',
      'Photo uploads (up to 6)',
      'Advanced animations',
      'Custom backgrounds',
      'Photo Story experience',
    ],
    highlight: true,
  },
  {
    key: 'premium',
    name: 'Premium',
    price: '₹349',
    period: 'per gift',
    blurb: 'Unlimited personalisation.',
    features: [
      'Everything in Plus',
      'All templates & experiences',
      'Custom background music',
      'Photo uploads (up to 8)',
      'The Big Question experience',
      'Unlimited personalisation',
    ],
  },
];
