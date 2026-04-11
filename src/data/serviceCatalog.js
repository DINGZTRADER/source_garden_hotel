import { BedDouble, PartyPopper, UtensilsCrossed } from 'lucide-react';

export const STEP_SEQUENCE = ['home', 'service', 'item', 'checkout', 'confirmation'];

export const SERVICE_ICONS = {
  rooms: BedDouble,
  dining: UtensilsCrossed,
  events: PartyPopper,
};

export const SERVICE_CATALOG = [
  {
    id: 'rooms',
    title: 'Stay & Sleep',
    eyebrow: 'Room booking',
    description: 'Choose a room type and move straight into reservation checkout.',
    cta: 'Book now',
    items: [
      {
        id: 'deluxe-garden-room',
        name: 'Deluxe Garden Room',
        summary: 'Queen bed, breakfast, quiet garden-facing stay for couples or solo guests.',
        priceLabel: 'UGX 180,000 / night',
        supportLabel: 'Best for 2 guests',
      },
      {
        id: 'family-cottage',
        name: 'Family Cottage',
        summary: 'Extra space for family travel with outdoor seating and breakfast included.',
        priceLabel: 'UGX 320,000 / night',
        supportLabel: 'Best for 4 guests',
      },
      {
        id: 'day-use-retreat',
        name: 'Day Use Retreat',
        summary: 'Private daytime room access for rest, meetings, or short-stop travelers.',
        priceLabel: 'UGX 120,000 / 6 hours',
        supportLabel: 'Flexible arrival time',
      },
    ],
  },
  {
    id: 'dining',
    title: 'Dining & Drinks',
    eyebrow: 'Food order',
    description: 'Pre-order meals or reserve a table before you arrive.',
    cta: 'Order now',
    items: [
      {
        id: 'breakfast-garden-table',
        name: 'Breakfast Garden Table',
        summary: 'Fresh breakfast setup with tea, fruit, eggs, and garden seating.',
        priceLabel: 'UGX 35,000 / person',
        supportLabel: 'Morning pickup or dine-in',
      },
      {
        id: 'signature-fish-dinner',
        name: 'Signature Fish Dinner',
        summary: 'Popular evening meal with sides, fresh juice, and fast WhatsApp confirmation.',
        priceLabel: 'UGX 65,000 / person',
        supportLabel: 'Dinner service',
      },
      {
        id: 'poolside-platter',
        name: 'Poolside Cocktail Platter',
        summary: 'Shared platter with cocktails for relaxed afternoon hangouts.',
        priceLabel: 'UGX 80,000 / set',
        supportLabel: 'Best for 2 to 3 guests',
      },
    ],
  },
  {
    id: 'events',
    title: 'Events & Meetings',
    eyebrow: 'Event request',
    description: 'Send a structured event brief without losing the lead in back-and-forth chat.',
    cta: 'Plan event',
    items: [
      {
        id: 'meeting-package',
        name: 'Meeting Package',
        summary: 'Seating, tea break, and reliable daytime setup for teams and workshops.',
        priceLabel: 'UGX 55,000 / guest',
        supportLabel: 'Weekday business events',
      },
      {
        id: 'intimate-garden-setup',
        name: 'Intimate Garden Setup',
        summary: 'Compact celebration setup for birthdays, brunches, and private gatherings.',
        priceLabel: 'UGX 450,000 / setup',
        supportLabel: 'Up to 30 guests',
      },
      {
        id: 'full-celebration-package',
        name: 'Full Celebration Package',
        summary: 'Larger event setup with coordination support and flexible catering add-ons.',
        priceLabel: 'UGX 1,200,000 / event',
        supportLabel: 'Custom quote available',
      },
    ],
  },
];
