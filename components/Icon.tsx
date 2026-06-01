import * as Ph from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";

// Single Phosphor family, one place to map string keys to glyphs.
const MAP = {
  MusicNotes: Ph.MusicNotes,
  Lightning: Ph.Lightning,
  Buildings: Ph.Buildings,
  FilmSlate: Ph.FilmSlate,
  Star: Ph.Star,
  ForkKnife: Ph.ForkKnife,
  Confetti: Ph.Confetti,
  Sparkle: Ph.Sparkle,
  MicrophoneStage: Ph.MicrophoneStage,
  PaintBrush: Ph.PaintBrush,
  Wrench: Ph.Wrench,
  CheckCircle: Ph.CheckCircle,
  Phone: Ph.Phone,
  Envelope: Ph.EnvelopeSimple,
  MapPin: Ph.MapPin,
  Clock: Ph.Clock,
  Whatsapp: Ph.WhatsappLogo,
  Instagram: Ph.InstagramLogo,
  ArrowRight: Ph.ArrowRight,
  ArrowUpRight: Ph.ArrowUpRight,
  Crown: Ph.Crown,
} as const;

export type IconName = keyof typeof MAP;

export function Icon({ name, ...props }: { name: IconName } & IconProps) {
  const Glyph = MAP[name] ?? Ph.Sparkle;
  return <Glyph weight="light" {...props} />;
}
