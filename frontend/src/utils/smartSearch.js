const ACCENTS_MAP = {
  á: 'a', à: 'a', â: 'a', ã: 'a', ä: 'a',
  é: 'e', è: 'e', ê: 'e', ë: 'e',
  í: 'i', ì: 'i', î: 'i', ï: 'i',
  ó: 'o', ò: 'o', ô: 'o', õ: 'o', ö: 'o',
  ú: 'u', ù: 'u', û: 'u', ü: 'u',
  ç: 'c', ñ: 'n',
}

function removeAccents(str) {
  return str.replace(/[áàâãäéèêëíìîïóòôõöúùûüçñ]/g, (ch) => ACCENTS_MAP[ch] || ch)
}

function normalize(str) {
  return removeAccents(str.toLowerCase().trim())
}

const PT_CATEGORY_KEYWORDS = {
  Breakfast: ['café da manhã', 'cafe da manha', 'matinal', 'manhã', 'manha', ' café', 'breakfast', 'panqueca', 'waffle', 'rabanada', 'aveia', 'torrada', 'ovo', 'parfait', 'bagel', 'granola'],
  Lunch: ['almoço', 'almoco', 'almoçar', 'almocar', 'sanduíche', 'sanduiche', 'wrap', 'salada', 'panini', 'taco', 'sushi', 'combo', 'quinoa', 'massa', 'peixe'],
  Dinner: ['jantar', 'bife', 'filé', 'file', 'costeleta', 'cordeiro', 'frango assado', 'camarão', 'camarao', 'refogado', 'legumes', 'pimentão', 'recheado', 'parmegiana', 'scampi', 'bourguignon'],
  Mexican: ['mexicano', 'taco', 'quesadilla', 'enchilada', 'fajita', 'burrito', 'nachos', 'chilaquiles', 'pozole', 'tamales', 'churros'],
  Italian: ['italiano', 'massa', 'pizza', 'risoto', 'lasanha', 'nhoque', 'gnocchi', 'carbonara', 'focaccia', 'pesto', 'alfredo', 'caprese', 'parmegiana', 'berinjela'],
  Desserts: ['sobremesa', 'doce', 'bolo', 'torta', 'mousse', 'chocolate', 'gelato', 'sorvete', 'pudim', 'tiramisu', 'cannoli', 'panna cotta', 'pavlova', 'baklava', 'profiterole', 'cheesecake', 'ricota'],
  Drinks: ['bebida', 'suco', 'café', 'cafe', 'chá', 'cha', 'latte', 'leite', 'milkshake', 'limonada', 'limão', 'limao', 'mojito', 'margarita', 'espresso', 'cappuccino', 'smoothie', 'gelado'],
}

const PRICE_KEYWORDS = {
  cheap: ['barato', 'econômico', 'economico', 'acessível', 'acessivel'],
  medium: ['médio', 'medio', 'moderado', 'normal'],
  expensive: ['caro', 'luxo', 'premium', 'sofisticado', 'gourmet', 'elaborado'],
}

function getPriceRange(word) {
  if (PRICE_KEYWORDS.cheap.some((k) => k.includes(word) || word.includes(k))) return 'cheap'
  if (PRICE_KEYWORDS.medium.some((k) => k.includes(word) || word.includes(k))) return 'medium'
  if (PRICE_KEYWORDS.expensive.some((k) => k.includes(word) || word.includes(k))) return 'expensive'
  return null
}

function fuzzyMatch(text, query) {
  if (!query) return false
  let qi = 0
  let misses = 0
  const maxMisses = Math.floor(query.length / 3) + 1
  for (let ti = 0; ti < text.length && qi < query.length; ti++) {
    if (text[ti] === query[qi]) {
      qi++
    } else {
      misses++
      if (misses > maxMisses && qi === 0) return false
    }
  }
  return qi === query.length
}

function parseQuery(query) {
  const tokens = normalize(query).split(/\s+/).filter(Boolean)
  const words = []
  let maxPrice = Infinity
  let minPrice = 0
  const categoryHints = new Set()

  for (const token of tokens) {
    const range = getPriceRange(token)
    if (range === 'cheap') maxPrice = 100
    else if (range === 'medium') { minPrice = 60; maxPrice = 200 }
    else if (range === 'expensive') minPrice = 150
    else {
      let found = false
      for (const [cat, keywords] of Object.entries(PT_CATEGORY_KEYWORDS)) {
        if (keywords.some((k) => token.includes(k) || k.includes(token))) {
          categoryHints.add(cat)
          found = true
          break
        }
      }
      if (!found) words.push(token)
    }
  }

  return { words, categoryHints, minPrice, maxPrice }
}

function itemPriceValue(item) {
  const p = String(item.price || '0').replace('₹', '').trim()
  return parseFloat(p) || 0
}

export function smartSearch(items, query) {
  if (!query || !query.trim()) return { results: items, suggestions: [] }

  const parsed = parseQuery(query)
  const { words, categoryHints, minPrice, maxPrice } = parsed

  const scored = items
    .map((item) => {
      const title = normalize(item.title || item.name || '')
      const desc = normalize(item.description || '')
      let score = 0

      for (const word of words) {
        if (word.length < 2) continue

        if (title === word) {
          score += 100
        } else if (title.startsWith(word)) {
          score += 80
        } else if (title.includes(word)) {
          score += 60
        } else if (title.split(/\s+/).some((t) => t.startsWith(word))) {
          score += 40
        } else if (desc.includes(word)) {
          score += 25
        } else if (fuzzyMatch(title, word)) {
          score += 15
        } else if (fuzzyMatch(desc, word)) {
          score += 8
        }
      }

      const priceVal = itemPriceValue(item)
      if (priceVal < minPrice) score -= 50
      if (priceVal > maxPrice) score -= 50

      if (item.category && categoryHints.has(item.category)) score += 50

      if (item.popular) score += 10
      if (item.bestseller) score += 15
      if (item.special) score += 5
      score += (item.rating || 0) * 2

      const hasMatch = words.length === 0 || words.some((w) => w.length >= 2 && (
        title === w || title.includes(w) || title.split(/\s+/).some((t) => t.startsWith(w)) ||
        desc.includes(w) || fuzzyMatch(title, w) || fuzzyMatch(desc, w)
      ))

      return { item, score, hasMatch }
    })
    .filter((s) => words.length === 0 || s.hasMatch)
    .sort((a, b) => b.score - a.score)

  const results = scored.map((s) => s.item)
  const suggestions = generateSuggestions(results, query)

  return { results, suggestions }
}

function generateSuggestions(results, query) {
  const suggestions = []
  const nq = normalize(query)

  if (results.length === 0) {
    if (nq.length > 2) {
      suggestions.push('Tente buscar por ingrediente, nome do prato ou categoria')
      suggestions.push('Use "barato", "caro" para filtrar por preço')
      suggestions.push('Experimente: frango, massa, doce, salada, chá, café')
    }
    return suggestions
  }

  for (const cat of Object.keys(PT_CATEGORY_KEYWORDS)) {
    if (PT_CATEGORY_KEYWORDS[cat].some((k) => k.includes(nq) || nq.includes(k))) {
      const catLabel = { Breakfast: 'Café da Manhã', Lunch: 'Almoço', Dinner: 'Jantar', Mexican: 'Mexicano', Italian: 'Italiano', Desserts: 'Sobremesas', Drinks: 'Bebidas' }[cat]
      suggestions.push(`Filtrar por categoria: ${catLabel}`)
    }
  }

  const firstFew = results.slice(0, 3)
  firstFew.forEach((item) => {
    suggestions.push(item.title || item.name)
  })

  return suggestions.slice(0, 5)
}

export function autocomplete(items, query) {
  if (!query || query.trim().length < 2) return []
  const nq = normalize(query)
  const matches = items
    .map((item) => ({
      text: item.title || item.name || '',
      score: (normalize(item.title || item.name || '').startsWith(nq) ? 10 : 0) +
             (normalize(item.title || item.name || '').includes(nq) ? 5 : 0) +
             (normalize(item.description || '').includes(nq) ? 2 : 0),
    }))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
  return [...new Set(matches.map((m) => m.text))]
}
