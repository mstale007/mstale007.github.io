import { useState } from 'react';
import type { ReactNode } from 'react';
import { siIntel, siSnapchat, siOneplus, siDeutschebank, siGoogle } from 'simple-icons';
import type { CompanyKey } from '../../data/types';

// Real, official brand marks (from simple-icons, bundled locally) where they
// exist; an accurate full-colour Microsoft mark; and tasteful brand-coloured
// badges only for the few orgs no icon set carries (Ola / USC / VIT).

const NAME_TO_KEY: Record<string, CompanyKey> = {
  microsoft: 'microsoft',
  intel: 'intel',
  'deutsche bank': 'deutschebank',
  ola: 'ola',
  snap: 'snap',
  'snap inc.': 'snap',
  oneplus: 'oneplus',
  'usc viterbi — office of research': 'usc',
  'university of southern california': 'usc',
  'vishwakarma institute of technology': 'vit',
  google: 'google',
};

const SIMPLE: Partial<Record<CompanyKey, { hex: string; path: string; title: string }>> = {
  intel: siIntel,
  snap: siSnapchat,
  oneplus: siOneplus,
  deutschebank: siDeutschebank,
  google: siGoogle,
};

export function keyForCompany(company: string): CompanyKey | null {
  return NAME_TO_KEY[company.trim().toLowerCase()] ?? null;
}

function luminance(hex: string) {
  const n = parseInt(hex, 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function Frame({ bg, border, children, size }: { bg: string; border: string; children: ReactNode; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden style={{ borderRadius: '22%' }}>
      <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11" fill={bg} stroke={border} strokeWidth="1.5" />
      {children}
    </svg>
  );
}

// Official monochrome mark rendered in its brand colour (or on a brand-colour
// tile when the brand colour is too light to sit on white — e.g. Snapchat).
function IconBadge({ icon, size }: { icon: { hex: string; path: string }; size: number }) {
  const light = luminance(icon.hex) > 0.6;
  const bg = light ? `#${icon.hex}` : '#ffffff';
  const fg = light ? '#111111' : `#${icon.hex}`;
  return (
    <Frame bg={bg} border="rgba(0,0,0,0.14)" size={size}>
      <path d={icon.path} fill={fg} transform="translate(12 12) scale(1)" />
    </Frame>
  );
}

// Renders a bundled real logo file (public/logos/*.svg); falls back to a badge
// if the asset is missing.
function AssetBadge({ file, size, fallback }: { file: string; size: number; fallback: ReactNode }) {
  const [err, setErr] = useState(false);
  if (err) return <>{fallback}</>;
  const base = import.meta.env.BASE_URL;
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: '22%',
        background: '#ffffff',
        border: '1.5px solid rgba(0,0,0,0.14)',
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
      }}
    >
      <img
        src={`${base}logos/${file}.svg`}
        alt=""
        style={{ width: '72%', height: '72%', objectFit: 'contain' }}
        onError={() => setErr(true)}
      />
    </span>
  );
}

function TextBadge({ bg, fg, label, size, fs = 15 }: { bg: string; fg: string; label: string; size: number; fs?: number }) {
  return (
    <Frame bg={bg} border={bg === '#ffffff' ? 'rgba(0,0,0,0.14)' : 'transparent'} size={size}>
      <text x="24" y="25" textAnchor="middle" dominantBaseline="central" fontFamily="'Space Grotesk Variable', sans-serif" fontWeight="700" fontSize={fs} fill={fg} letterSpacing="-0.5">
        {label}
      </text>
    </Frame>
  );
}

export function CompanyLogo({ company, size = 40, className }: { company: string; size?: number; className?: string }) {
  const key = keyForCompany(company);
  const si = key ? SIMPLE[key] : undefined;

  const inner = (() => {
    if (si) return <IconBadge icon={si} size={size} />;
    switch (key) {
      case 'microsoft':
        return (
          <Frame bg="#ffffff" border="rgba(0,0,0,0.14)" size={size}>
            <rect x="11" y="11" width="12" height="12" fill="#F25022" />
            <rect x="25" y="11" width="12" height="12" fill="#7FBA00" />
            <rect x="11" y="25" width="12" height="12" fill="#00A4EF" />
            <rect x="25" y="25" width="12" height="12" fill="#FFB900" />
          </Frame>
        );
      case 'ola':
        return <AssetBadge file="ola" size={size} fallback={<TextBadge bg="#4DA847" fg="#ffffff" label="ola" size={size} fs={15} />} />;
      case 'usc':
        return <AssetBadge file="usc" size={size} fallback={<TextBadge bg="#990000" fg="#FFCC00" label="USC" size={size} fs={14} />} />;
      case 'vit':
        return <AssetBadge file="vit" size={size} fallback={<TextBadge bg="#12327a" fg="#ffffff" label="VIT" size={size} fs={14} />} />;
      default:
        return <TextBadge bg="#111111" fg="#ffffff" label={company.slice(0, 1).toUpperCase()} size={size} fs={18} />;
    }
  })();

  return (
    <span className={className} title={company} style={{ display: 'inline-flex', flex: '0 0 auto', lineHeight: 0 }}>
      {inner}
    </span>
  );
}
