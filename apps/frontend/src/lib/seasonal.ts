import type { Announcement } from '@ala/types';

/**
 * End-of-year "festive" season gating. Active Dec 1 → Jan 6 (inclusive). Both the
 * seasonal greeting banner and the snowfall use this so they appear and disappear
 * automatically, with no admin step or re-deploy each year.
 */

/** Shared with AnnouncementBar so dismissing the greeting persists under one key. */
export const SEASON_DISMISS_KEY = 'ala_dismissed_announcements';

/** Custom event fired when an announcement (incl. the seasonal greeting) is dismissed. */
export const ANNOUNCEMENT_DISMISS_EVENT = 'ala:announcement-dismissed';

export function holidaySeason(now: Date = new Date()): { active: boolean; id: string } {
  const year = now.getFullYear();
  const month = now.getMonth(); // 0 = Jan … 11 = Dec
  const day = now.getDate();
  const inDecember = month === 11; // Dec 1–31
  const inEarlyJanuary = month === 0 && day <= 6; // Jan 1–6
  const active = inDecember || inEarlyJanuary;
  // January belongs to the previous December's season, so a dismissal carries
  // across New Year but resets for next December.
  const seasonYear = inEarlyJanuary ? year - 1 : year;
  return { active, id: `seasonal-${seasonYear}` };
}

export function seasonDismissed(id: string): boolean {
  try {
    const arr = JSON.parse(localStorage.getItem(SEASON_DISMISS_KEY) ?? '[]');
    return Array.isArray(arr) && arr.includes(id);
  } catch {
    return false;
  }
}

/** Synthetic greeting that slots into the existing AnnouncementBar, or null off-season. */
export function seasonalAnnouncement(now: Date = new Date()): Announcement | null {
  const { active, id } = holidaySeason(now);
  if (!active) return null;
  const iso = now.toISOString();
  return {
    id,
    created_at: iso,
    updated_at: iso,
    message_en:
      "Season's Greetings from the ALA team — wishing you a joyful holiday and a prosperous New Year.",
    message_fr:
      "Joyeuses fêtes de la part de toute l'équipe ALA — nous vous souhaitons de belles fêtes et une nouvelle année prospère.",
    link_url: '/contact',
    link_label_en: 'Discuss your project',
    link_label_fr: 'Parlons de votre projet',
    style: 'promo',
    dismissible: true,
    starts_at: null,
    ends_at: null,
    sort_order: 999, // show after any admin-managed announcements
    is_published: true,
  } as Announcement;
}
