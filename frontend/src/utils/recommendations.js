import { cardData, additionalData } from '../assets/dummydata'
import { dummyMenuData } from '../assets/OmDD'

const mainItems = [...cardData, ...additionalData]
const omItems = Object.values(dummyMenuData).flat()

function normalizeItem(item) {
  return {
    id: item.id,
    title: item.title || item.name,
    price: item.price,
    image: item.image,
    rating: item.rating || 0,
    hearts: item.hearts || 0,
    description: item.description || '',
    popular: item.popular || false,
    bestseller: item.bestseller || false,
    special: item.special || false,
  }
}

export function getAllItems() {
  const combined = [...mainItems, ...omItems].map(normalizeItem)
  const seen = new Set()
  return combined.filter((item) => {
    const key = String(item.id)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function getTimeBasedMeal() {
  const hour = new Date().getHours()
  if (hour >= 6 && hour < 11) return { category: 'Breakfast', icon: '🌅', label: 'Café da Manhã' }
  if (hour >= 11 && hour < 16) return { category: 'Lunch', icon: '☀️', label: 'Almoço' }
  return { category: 'Dinner', icon: '🌙', label: 'Jantar' }
}

function getCategoryForItem(item) {
  for (const [category, items] of Object.entries(dummyMenuData)) {
    if (items.some((i) => i.id === item.id || i.name === (item.title || item.name))) {
      return category
    }
  }
  const title = (item.title || item.name || '').toLowerCase()
  const desc = (item.description || '').toLowerCase()
  if (['breakfast', 'café da manhã', 'cafe da manha', 'matinal', 'egg', 'ovo', 'pancake', 'panqueca', 'oat', 'aveia', 'toast', 'torrada', 'bagel', 'waffle', 'granola', 'parfait', 'rabanada'].some((k) => title.includes(k) || desc.includes(k))) return 'Breakfast'
  if (['sandwich', 'sanduíche', 'sanduiche', 'wrap', 'salad', 'salada', 'bowl', 'tigela', 'panini', 'taco', 'sushi', 'combo', 'quinoa', 'almoço', 'almoco'].some((k) => title.includes(k) || desc.includes(k))) return 'Lunch'
  if (['steak', 'bife', 'fillet', 'filé', 'file', 'lamb', 'cordeiro', 'chop', 'costeleta', 'roast', 'assado', 'shrimp', 'camarão', 'camarao', 'scampi', 'bourguignon', 'osso', 'jantar', 'refogado', 'legumes'].some((k) => title.includes(k) || desc.includes(k))) return 'Dinner'
  if (['dessert', 'sobremesa', 'cake', 'bolo', 'torta', 'pie', 'mousse', 'sweet', 'doce', 'chocolate', 'ice cream', 'sorvete', 'gelato', 'pudding', 'pudim', 'tiramisu', 'cannoli', 'panna', 'bavlava', 'profiterole', 'cheesecake', 'ricota'].some((k) => title.includes(k) || desc.includes(k))) return 'Desserts'
  if (['drink', 'bebida', 'smoothie', 'juice', 'suco', 'coffee', 'café', 'cafe', 'tea', 'chá', 'cha', 'latte', 'milkshake', 'soda', 'water', 'cappuccino', 'espresso', 'margarita', 'lemonade', 'limonada', 'mojito', 'gelado'].some((k) => title.includes(k) || desc.includes(k))) return 'Drinks'
  if (['mexican', 'mexicano', 'taco', 'quesadilla', 'enchilada', 'burrito', 'nachos', 'chilaquiles', 'pozole', 'tamales', 'churros'].some((k) => title.includes(k) || desc.includes(k))) return 'Mexican'
  if (['italian', 'italiano', 'pasta', 'massa', 'pizza', 'risotto', 'risoto', 'carbonara', 'lasagna', 'lasanha', 'focaccia', 'gnocchi', 'nhoque', 'alfredo', 'pesto', 'arrabbiata', 'caprese', 'berinjela', 'parmegiana'].some((k) => title.includes(k) || desc.includes(k))) return 'Italian'
  return 'Lunch'
}

function calculateKeywordScore(item, words) {
  const title = (item.title || item.name || '').toLowerCase()
  const desc = (item.description || '').toLowerCase()
  let score = 0
  for (const word of words) {
    if (title.includes(word)) score += 2
    if (desc.includes(word)) score += 1
  }
  return score
}

export function getPratoDoDia(searchHistory = []) {
  const mealTime = getTimeBasedMeal()
  const categoryItems = (dummyMenuData[mealTime.category] || []).map(normalizeItem)
  const availableItems = getAllItems()
  const combined = [...categoryItems, ...availableItems]
  const seen = new Set()
  const uniqueItems = combined.filter((item) => {
    const key = String(item.id)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
  if (uniqueItems.length === 0) return availableItems[0]
  if (searchHistory.length > 0) {
    const lastSearch = searchHistory[searchHistory.length - 1].toLowerCase()
    const searchWords = lastSearch.split(' ').filter((w) => w.length > 2)
    if (searchWords.length > 0) {
      const matches = uniqueItems
        .map((item) => ({ item, score: calculateKeywordScore(item, searchWords) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
      if (matches.length > 0) return matches[0].item
    }
  }
  return [...uniqueItems].sort((a, b) => (b.rating || 0) - (a.rating || 0))[0]
}

export function getRecommendations(cartItems, maxSuggestions = 4) {
  if (!cartItems || cartItems.length === 0) return []
  const cartIds = new Set(cartItems.map((i) => i.id))
  const allAvailable = getAllItems().filter((item) => !cartIds.has(item.id))
  const scored = allAvailable
    .map((item) => {
      let totalScore = 0
      for (const cartItem of cartItems) {
        const titleWords = (cartItem.title || '').toLowerCase().split(' ').filter((w) => w.length > 2)
        const itemTitleWords = (item.title || '').toLowerCase().split(' ').filter((w) => w.length > 2)
        const titleOverlap = titleWords.filter((w) => itemTitleWords.includes(w)).length
        const descWords = (cartItem.description || '').toLowerCase().split(' ').filter((w) => w.length > 3)
        const itemDescWords = (item.description || '').toLowerCase().split(' ').filter((w) => w.length > 3)
        const descOverlap = descWords.filter((w) => itemDescWords.includes(w)).length
        const cartCat = getCategoryForItem(cartItem)
        const itemCat = getCategoryForItem(item)
        const categoryBonus = cartCat === itemCat ? 0.3 : 0
        const cartPrice = parseFloat(String(cartItem.price).replace('₹', ''))
        const itemPrice = parseFloat(String(item.price).replace('₹', ''))
        const priceRatio = Math.min(cartPrice, itemPrice) / Math.max(cartPrice, itemPrice)
        const priceBonus = priceRatio > 0.5 ? 0.2 : 0
        totalScore += titleOverlap * 0.4 + descOverlap * 0.2 + categoryBonus + priceBonus
      }
      totalScore += (item.popular ? 0.2 : 0) + (item.bestseller ? 0.2 : 0) + (item.special ? 0.1 : 0)
      return { item, score: totalScore }
    })
    .sort((a, b) => b.score - a.score)
  return scored.slice(0, maxSuggestions).map((s) => s.item)
}
