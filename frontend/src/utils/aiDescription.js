const ADJECTIVES = {
  sabor: ['suculento', 'aromático', 'marcante', 'inebriante', 'vibrante', 'intenso', 'aveludado', 'refinado'],
  textura: ['crocante por fora', 'macio por dentro', 'derretendo na boca', 'levemente crocante', 'incrivelmente cremoso', 'aerado', 'sedoso'],
  aroma: ['perfumado', 'com notas marcantes', 'fragrante', 'de dar água na boca', 'envolvente'],
  aparencia: ['irresistível', 'bem apresentado', 'decorado com capricho', 'visualmente deslumbrante'],
}

const COOKING_TECHNIQUES = [
  'grelhado na medida certa',
  'assado lentamente',
  'selado perfeitamente',
  'cozido no vapor',
  'refogado na manteiga',
  'preparado artesanalmente',
  'finalizado com ervas frescas',
  'feito com técnica tradicional',
]

const CHEF_TOUCH = [
  'com um toque especial do chef',
  'finalizado com azeite extra virgem',
  'com um segredo da casa',
  'servido com guarnição fresca',
  'acompanhado de molho artesanal',
  'decorado com micro-ervas',
  'preparado com ingredientes selecionados',
]

const ORIGIN_STYLES = [
  'inspirado na culinária mediterrânea',
  'com influência da cozinha asiática',
  'típico da tradição italiana',
  'com alma brasileira',
  'toque contemporâneo',
  'receita de família revisitada',
]

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

function formatIngredientList(ingredients) {
  if (ingredients.length === 0) return ''
  if (ingredients.length === 1) return ingredients[0]
  const list = [...ingredients]
  const last = list.pop()
  return `${list.join(', ')} e ${last}`
}

export function generateDescription(dishName, ingredients = [], options = {}) {
  const {
    includeTechnique = true,
    includeChefTouch = true,
    includeOrigin = false,
  } = options

  const parts = []

  const adj1 = pickRandom(ADJECTIVES.sabor)
  const textura = pickRandom(ADJECTIVES.textura)
  const aroma = pickRandom(ADJECTIVES.aroma)

  if (ingredients.length > 0) {
    const ingList = formatIngredientList([...ingredients])
    parts.push(`${capitalize(dishName)} é preparado com ${ingList}`)
  } else {
    parts.push(`${capitalize(dishName)} é um prato ${adj1}`)
  }

  const technique = includeTechnique ? pickRandom(COOKING_TECHNIQUES) : null
  if (technique) {
    parts.push(parts.length === 0 ? capitalize(technique) : technique)
  }

  parts.push(`${textura}, ${aroma}`)

  if (includeChefTouch) {
    parts.push(pickRandom(CHEF_TOUCH))
  }

  if (includeOrigin) {
    parts.push(pickRandom(ORIGIN_STYLES))
  }

  let description = parts.join(', ')
  if (!description.endsWith('.')) description += '.'

  return capitalize(description)
}

export function generateShortDescription(dishName, ingredients = []) {
  const sabor = pickRandom(ADJECTIVES.sabor)
  if (ingredients.length === 0) {
    return `${capitalize(dishName)}: ${sabor} e irresistível.`
  }
  return `${capitalize(dishName)}: ${sabor}, preparado com ${formatIngredientList([...ingredients])}.`
}

export function suggestPairing(dishName, category) {
  const pairings = {
    Breakfast: ['café fresco', 'suco de laranja natural', 'chá matinal', 'iogurte natural'],
    Lunch: ['limonada gelada', 'chá gelado', 'água saborizada', 'suco natural'],
    Dinner: ['vinho tinto seco', 'vinho branco leve', 'espumante brut', 'cerveja artesanal'],
    Desserts: ['café espresso', 'vinho do porto', 'chá de hortelã', 'licor fino'],
    Drinks: ['água com gás e limão', 'snacks leves', 'tapas variadas', 'petiscos salgados'],
    Mexican: ['margarita clássica', 'cerveja mexicana', 'água de jamaica', 'sangria'],
    Italian: ['vinho chianti', 'prosecco', 'limoncello', 'água mineral'],
  }

  const suggestions = pairings[category] || pairings.Lunch
  return pickRandom(suggestions)
}
