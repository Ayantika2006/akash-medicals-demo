import { medicines } from './medicines'
import type { Medicine } from './types'

export const weeklyStockHeading = "This week's sample stock"

export const weeklyStockNote =
  'An illustrative weekly snapshot of the demo catalogue. Availability and prices are sample values only.'

const weeklyStockIds = [
  'AM-001',
  'AM-013',
  'AM-009',
  'AM-015',
  'AM-018',
  'AM-022',
]

export const weeklyStock: Medicine[] = weeklyStockIds
  .map((id) => medicines.find((item) => item.id === id))
  .filter((item): item is Medicine => Boolean(item))
