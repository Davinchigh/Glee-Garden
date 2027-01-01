/**
 * The four kinds of client Glee Garden is written for.
 * Shown as cards under "Who we garden for".
 */

import type { Audience } from "@/content/types"

export const audiences: Audience[] = [
  {
    id: "home",
    title: "Homes with a compound",
    body: "A lawn, a few beds and a mango tree that needs taming. Most of our work is family homes in and around Accra.",
  },
  {
    id: "balcony",
    title: "Apartments and balconies",
    body: "Pots, planters and a bit of green on a ledge. Small spaces, chosen carefully so they thrive in the heat.",
  },
  {
    id: "business",
    title: "Cafés, offices and shops",
    body: "Plants that make a room feel cared for, looked after on a schedule so your team never has to think about it.",
  },
  {
    id: "estate",
    title: "Gated estates",
    body: "Shared verges, entrances and play areas, kept tidy for property managers with a short report after every visit.",
  },
]
