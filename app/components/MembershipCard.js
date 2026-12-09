'use client';

import { useState } from 'react';
import { Montserrat } from 'next/font/google';
import { QRCodeSVG } from 'qrcode.react';
import { RotateCcw } from 'lucide-react';

const cardFont = Montserrat({ subsets: ['latin'], weight: ['700'], display: 'swap' });

/**
 * The virtual membership card exactly as in the client's PDF ("VIRTUAL
 * MEMBERSHIP CARDS", Dec 2026): the PDF artwork is the picture, with the
 * sample name, member number, plate and QR code taken out, and the card's
 * own details placed in the same spots. Tap the card (or the button) to see
 * the back: price, VIP washes and terms, also straight from the PDF.
 *
 * Every face is 1000 × 625 (public/membership/*.webp). Positions below are in
 * those units and turned into percentages, so the card scales to any width.
 */
const W = 1000;
const H = 625;

const DESIGN = {
  sedan: {
    front: '/membership/sedan-front.webp',
    back: '/membership/sedan-back.webp',
    alt: 'Sedan / Saloon membership card',
    text: '#111111',
    qr: { x: 808, y: 304, w: 164, h: 155 },
  },
  suv: {
    front: '/membership/suv-front.webp',
    back: '/membership/suv-back.webp',
    alt: 'SUV membership card',
    text: '#ffffff',
    qr: { x: 808, y: 302, w: 168, h: 156 },
  },
  family: {
    front: '/membership/family-front.webp',
    back: '/membership/family-back.webp',
    alt: 'Family membership card',
    text: '#0f172a',
    qr: { x: 806, y: 305, w: 169, h: 156 },
  },
};

// Where the details go (left edge and top of the capital letters), as in the PDF
const NAME = { x: 53, y: 338, maxW: 320, size: 41 };
const NUMBER = { x: 53, y: 419, maxW: 228, size: 37 };
const PLATE = { x: 333, y: 419, maxW: 250, size: 37 };

const pctX = (v) => `${(v / W) * 100}%`;
const pctY = (v) => `${(v / H) * 100}%`;

/** Font size in % of the card width (cqw), smaller for long text so it fits its space. */
const fit = (text, { maxW, size }) => {
  const width = String(text || '').length * 0.66 * size; // Montserrat bold: about 0.66 em per character
  return `${(width > maxW ? (size * maxW) / width : size) / 10}cqw`;
};

/** One line of the card's details, placed by the top of its capitals. */
function Field({ spot, color, children }) {
  return (
    <div
      className="absolute whitespace-nowrap leading-none"
      // line-height 1: Montserrat's capitals start about 0.17 em below the top of the line
      style={{ left: pctX(spot.x), top: `calc(${pctY(spot.y)} - ${0.017 * spot.size}cqw)`, fontSize: fit(children, spot), color }}
    >
      {children}
    </div>
  );
}

export default function MembershipCard({ card }) {
  const [back, setBack] = useState(false);
  const d = DESIGN[card.plan] || DESIGN.sedan;
  const showQr = card.qr && card.state !== 'requested';
  const qrSize = Math.min(d.qr.w, d.qr.h) - 12;

  return (
    <div className="w-full max-w-[460px]">
      <button
        type="button"
        onClick={() => setBack((v) => !v)}
        aria-label={back ? 'Show the front of the card' : 'Show the back of the card'}
        className="block w-full [perspective:1600px] cursor-pointer"
      >
        <div
          className="relative w-full aspect-[1000/625] transition-transform duration-500 [transform-style:preserve-3d]"
          style={{ transform: back ? 'rotateY(180deg)' : 'none' }}
        >
          {/* Front: the PDF design with this card's details */}
          <div
            className={`absolute inset-0 [backface-visibility:hidden] rounded-[4%/6.4%] overflow-hidden shadow-xl ${cardFont.className}`}
            style={{ containerType: 'inline-size' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- fixed artwork, shown at its own size */}
            <img src={d.front} alt={d.alt} className="absolute inset-0 w-full h-full select-none" draggable={false} />
            <Field spot={NAME} color={d.text}>{card.holder_name || '—'}</Field>
            <Field spot={NUMBER} color={d.text}>{card.member_no || '—'}</Field>
            <Field spot={PLATE} color={d.text}>{card.plate}</Field>
            <div
              className="absolute bg-white rounded-[8%] grid place-items-center"
              style={{ left: pctX(d.qr.x), top: pctY(d.qr.y), width: pctX(d.qr.w), height: pctY(d.qr.h) }}
            >
              {showQr ? (
                <QRCodeSVG value={card.qr} size={256} level="M" marginSize={0} style={{ width: `${(qrSize / d.qr.w) * 100}%`, height: 'auto' }} />
              ) : (
                <span className="px-[6%] text-center font-sans text-gray-500 leading-tight" style={{ fontSize: '1.9cqw' }}>
                  QR code after payment
                </span>
              )}
            </div>
          </div>

          {/* Back: straight from the PDF */}
          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-[4%/6.4%] overflow-hidden shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element -- fixed artwork */}
            <img src={d.back} alt={`${d.alt}, back`} className="absolute inset-0 w-full h-full select-none" draggable={false} />
          </div>
        </div>
      </button>
      <div className="mt-2 flex justify-center">
        <button
          type="button"
          onClick={() => setBack((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-gray-900"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> {back ? 'Show front' : 'Show back'}
        </button>
      </div>
    </div>
  );
}
