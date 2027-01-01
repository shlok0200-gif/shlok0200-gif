import { useEffect, useState } from 'react';
import type { Gift } from '@/lib/supabase';
import { themeByKey } from '@/lib/catalog';
import { useGiftAudio } from '@/lib/audio';
import { burstConfetti, fireworksShow } from '@/lib/effects';
import { BirthdayCake } from './BirthdayCake';
import { BirthdayJourney } from './BirthdayJourney';
import { Envelope } from './Envelope';
import { GiftBox } from './GiftBox';
import { HeartsField } from './HeartsField';
import { Slideshow } from './Slideshow';
import { Proposal } from './Proposal';
import { TypewriterLetter, MessageCard } from './Letters';
import { Sparkles } from 'lucide-react';

function Signed({ gift, className = '' }: { gift: Gift; className?: string }) {
  return (
    <p className={`font-script text-3xl ${className}`} style={{ color: 'inherit' }}>
      — {gift.sender_name}
    </p>
  );
}

function RevealTitle({ text }: { text: string }) {
  return (
    <h2 className="animate-reveal-pop font-display text-4xl font-semibold sm:text-5xl">{text}</h2>
  );
}

/** Full-screen interactive experience for one gift. */
export function GiftExperience({ gift, preview = false }: { gift: Gift; preview?: boolean }) {
  const theme = themeByKey(gift.theme);
  const audio = useGiftAudio(gift.music_url);
  const [celebrated, setCelebrated] = useState(false);

  useEffect(() => {
    if (celebrated && !preview) return;
  }, [celebrated, preview]);

  const celebrate = () => {
    setCelebrated(true);
  };

  const stageStyle: React.CSSProperties = {
    background: theme.bg,
    color: theme.text,
  };

  const accentStyle = { ['--accent' as string]: theme.accent };

  const content = (() => {
    switch (gift.template) {
      case 'cake':
        return gift.category === 'birthday' ? (
          <BirthdayJourney
            recipientName={gift.recipient_name}
            senderName={gift.sender_name}
            message={gift.message}
            photos={gift.photos}
            accent={theme.accent}
            onMusicPlay={audio.play}
            onMusicStop={audio.stop}
          />
        ) : (
          <div className="flex flex-col items-center gap-10">
            {!celebrated ? (
              <>
                <RevealTitle text={`Happy Birthday, ${gift.recipient_name}! 🎂`} />
                <BirthdayCake accent={theme.accent} recipientName={gift.recipient_name} onAllBlown={celebrate} />
              </>
            ) : (
              <div className="flex w-full max-w-xl flex-col items-center gap-6 text-center">
                <RevealTitle text={`Happy Birthday, ${gift.recipient_name}! 🎂`} />
                <MessageCard text={gift.message} className="text-lg text-white/85" />
                <Signed gift={gift} className="text-white/85" />
              </div>
            )}
          </div>
        );

      case 'envelope':
        return (
          <Envelope accent={theme.accent} hint="Tap the envelope to open your letter">
            <div className="glass-strong animate-letter-rise rounded-3xl p-8 text-center sm:p-10">
              <p className="font-script text-4xl" style={{ color: theme.accent }}>
                Dear {gift.recipient_name},
              </p>
              <div className="mt-6 text-left">
                <TypewriterLetter text={gift.message} className="text-lg text-white/85" />
              </div>
              <Signed gift={gift} className="mt-6 text-right text-white/85" />
            </div>
          </Envelope>
        );

      case 'giftbox':
        return (
          <GiftBox accent={theme.accent} hint="Tap the box to unwrap your surprise">
            <div className="flex flex-col items-center gap-6 text-center">
              <RevealTitle text={`For ${gift.recipient_name} 🎁`} />
              <MessageCard text={gift.message} className="max-w-xl text-lg text-white/85" />
              <Signed gift={gift} className="text-white/85" />
            </div>
          </GiftBox>
        );

      case 'hearts':
        return (
          <div className="relative flex min-h-[460px] flex-col items-center justify-center text-center">
            <HeartsField count={22} />
            <RevealTitle text={`For ${gift.recipient_name} ❤️`} />
            <MessageCard text={gift.message} className="mt-8 max-w-xl text-lg text-white/85" />
            <Signed gift={gift} className="mt-8 text-white/85" />
          </div>
        );

      case 'fireworks':
        return (
          <FireworksStage
            accent={theme.accent}
            onLaunch={() => {
              fireworksShow(5000, theme.accent);
              celebrate();
            }}
          >
            <RevealTitle text={`Cheers to you, ${gift.recipient_name}! 🎉`} />
            <MessageCard text={gift.message} className="mt-8 text-lg text-white/85" />
            <Signed gift={gift} className="mt-8 text-white/85" />
          </FireworksStage>
        );

      case 'letter':
        return (
          <div className="w-full max-w-2xl">
            <div className="rounded-3xl border border-white/15 bg-[#f7eef7] p-8 text-[#3a2438] shadow-2xl sm:p-12">
              <p className="font-script text-4xl" style={{ color: theme.accent }}>
                Dear {gift.recipient_name},
              </p>
              <div className="mt-6 min-h-32">
                <TypewriterLetter text={gift.message} speed={45} className="text-lg leading-relaxed" />
              </div>
              <p className="font-script mt-8 text-right text-3xl">— {gift.sender_name}</p>
            </div>
          </div>
        );

      case 'slideshow':
        return (
          <div className="flex w-full max-w-2xl flex-col items-center gap-8 text-center">
            <RevealTitle text={`For ${gift.recipient_name} 📸`} />
            {gift.photos.length > 0 ? (
              <Slideshow photos={gift.photos} />
            ) : (
              <p className="text-white/55">No photos were added to this gift.</p>
            )}
            <MessageCard text={gift.message} className="text-lg text-white/85" />
            <Signed gift={gift} className="text-white/85" />
          </div>
        );

      case 'proposal':
        return (
          <Proposal accent={theme.accent} question={`${gift.recipient_name}, will you marry me?`} />
        );

      default:
        return <p>Unknown experience.</p>;
    }
  })();

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-16" style={stageStyle}>
      <div className="pointer-events-none absolute inset-0" style={accentStyle} />
      <div className="relative z-10 w-full max-w-3xl">{content}</div>
      {celebrated && gift.template !== 'fireworks' && (
        <SparkleBadge accent={theme.accent} />
      )}
    </div>
  );
}

/** Fireworks launcher stage: big button that sets off the show. */
function FireworksStage({
  children,
  accent,
  onLaunch,
}: {
  children: React.ReactNode;
  accent: string;
  onLaunch: () => void;
}) {
  const [launched, setLaunched] = useState(false);

  return (
    <div className="flex min-h-[460px] flex-col items-center justify-center text-center">
      {!launched ? (
        <>
          <button
            onClick={() => {
              setLaunched(true);
              onLaunch();
            }}
            className="btn btn-glow group relative cursor-pointer rounded-full px-10 py-5 text-lg"
            style={{
              background: `linear-gradient(135deg, ${accent}, ${accent}88)`,
              color: '#1a0a20',
              boxShadow: `0 0 50px ${accent}55`,
            }}
          >
            <Sparkles className="h-5 w-5" />
            Light up the sky
          </button>
          <p className="mt-6 animate-pulse-soft text-sm text-white/55">Tap to begin the show</p>
        </>
      ) : (
        <div className="flex flex-col items-center">{children}</div>
      )}
    </div>
  );
}

function SparkleBadge({ accent }: { accent: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex justify-center">
      <span
        className="animate-burst rounded-full px-4 py-2 text-sm backdrop-blur"
        style={{ background: `${accent}22`, border: `1px solid ${accent}55`, color: themeByText(accent) }}
      >
        Wish sent to the universe ✨
      </span>
    </div>
  );
}

function themeByText(_accent: string) {
  return '#ffffff';
}

export { burstConfetti };
