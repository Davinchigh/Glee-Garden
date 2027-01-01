/**
 * A rough monthly planting and care guide for southern Ghana.
 * Dry season runs Dec to Mar, major rains Apr to Jul, minor rains Sep to Nov.
 */

import type { PlantingMonth } from "@/content/types"

export const months: PlantingMonth[] = [
  {
    m: "Jan",
    season: "Dry season, harmattan",
    plant: ["Aloe and succulents", "Bougainvillea", "Seedlings in shaded trays"],
    care: "Water deeply in the early morning and mulch everything to hold moisture.",
  },
  {
    m: "Feb",
    season: "Dry season",
    plant: ["Herbs in pots: basil, mint", "Snake plants and ZZ for indoors"],
    care: "Raise the mower height so the lawn shades its own roots.",
  },
  {
    m: "Mar",
    season: "Before the rains",
    plant: ["Start tomato and pepper seedlings", "Prepare beds with compost"],
    care: "Prune shrubs and hedges now, before the growth spurt.",
  },
  {
    m: "Apr",
    season: "Major rains begin",
    plant: ["Transplant tomatoes, peppers, garden eggs", "New lawns from grass runners"],
    care: "Check drainage after the first big storms.",
  },
  {
    m: "May",
    season: "Major rains",
    plant: ["Trees and hedges", "Okra and leafy greens", "Flowering shrubs"],
    care: "Weed little and often while the soil is soft.",
  },
  {
    m: "Jun",
    season: "Peak rains",
    plant: ["Ground covers on bare slopes", "Banana and plantain suckers"],
    care: "Stake tall plants before the wind does it for you.",
  },
  {
    m: "Jul",
    season: "Rains easing",
    plant: ["Second sowing of greens", "Ornamental grasses"],
    care: "Feed the lawn while there's still rain to wash it in.",
  },
  {
    m: "Aug",
    season: "The little dry",
    plant: ["Herbs and pot plants", "Drought-tolerant borders"],
    care: "Mulch beds again and water new plantings every second day.",
  },
  {
    m: "Sep",
    season: "Minor rains begin",
    plant: ["Marigolds, zinnias, periwinkle", "Second vegetable crop"],
    care: "Top up compost before you plant.",
  },
  {
    m: "Oct",
    season: "Minor rains",
    plant: ["New lawns and patches", "Climbers on fences"],
    care: "Aerate tired lawns so the rain gets in.",
  },
  {
    m: "Nov",
    season: "Rains ending",
    plant: ["Last transplants before the dry", "Shade trees"],
    care: "Set up drip lines or a watering routine for the dry months.",
  },
  {
    m: "Dec",
    season: "Dry season returns",
    plant: ["Festive pots: poinsettia, crotons", "Succulent gardens"],
    care: "Clear fallen leaves into the compost and rest the beds.",
  },
]

export const plantingGuideNote =
  "A rough guide for southern Ghana. Every garden is different, so ask us about yours."
