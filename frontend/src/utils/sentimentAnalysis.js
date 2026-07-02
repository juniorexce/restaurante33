const POSITIVE_WORDS = [
  'adoro', 'adoramos', 'amo', 'amamos', 'delicioso', 'deliciosa', 'ótimo', 'ótima',
  'excelente', 'maravilhoso', 'maravilhosa', 'perfeito', 'perfeita', 'incrível',
  'sensacional', 'espetacular', 'fantástico', 'fantástica', 'divino', 'divina',
  'saboroso', 'saborosa', 'gostoso', 'gostosa', 'top', 'nota 10', 'melhor',
  'magnífico', 'magnífica', 'especial', 'extraordinário', 'extraordinária',
  'bom', 'boa', 'gostei', 'adorei', 'amei', 'apaixonante', 'viciante',
  'bem temperado', 'bem servido', 'caprichado', 'fresco', 'fresca',
]

const NEGATIVE_WORDS = [
  'ruim', 'péssimo', 'péssima', 'horrível', 'terrível', 'nojento', 'nojenta',
  'desagradável', 'medíocre', 'fraco', 'fraca', 'sem graça', 'sem sabor',
  'insosso', 'insossa', 'salgado demais', 'doce demais', 'amargo', 'passado',
  'queimado', 'cru', 'seco', 'dura', 'oleoso', 'gorduroso', 'frio', 'gelado',
  'caro', 'demorou', 'decepção', 'decepcionante', 'horroroso', 'horrorosa',
  'mal preparado', 'descuidado', 'sem capricho',
]

const ASPECT_KEYWORDS = {
  tempero: ['tempero', 'sal', 'pimenta', 'especiaria', 'condimento', 'sabor', 'gosto', 'aroma', 'perfume', 'ervas', 'molho'],
  porcao: ['porção', 'porcao', 'quantidade', 'tamanho', 'pequeno', 'pequena', 'grande', 'generoso', 'generosa', 'servido', 'farto', 'farta', 'pouco', 'muito pedaço'],
  textura: ['textura', 'consistência', 'consistencia', 'crocante', 'macio', 'macia', 'cremoso', 'cremosa', 'seco', 'mole', 'firme', 'molenga', 'ponto', 'passado do ponto'],
  apresentacao: ['apresentação', 'apresentacao', 'prato', 'decoração', 'decoracao', 'visual', 'lindo', 'bonito', 'capricho', 'montagem', 'parece', 'pinta'],
  preco: ['preço', 'preco', 'caro', 'cara', 'barato', 'barata', 'custou', 'pagou', 'valeu', 'valer', 'custo', 'benefício', 'beneficio'],
  atendimento: ['atendimento', 'garçom', 'garçonete', 'garconete', 'funcionário', 'funcionario', 'chef', 'serviu', 'educado', 'simpático', 'simpatia', 'atenção', 'atencao', 'rápido', 'rapido', 'demora', 'espera', 'fila', 'pedido'],
  ingrediente: ['ingrediente', 'fresco', 'fresca', 'frescos', 'frescas', 'qualidade', 'matéria prima', 'materia prima', 'natural', 'orgânico', 'organico', 'artesanal'],
}

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9À-ÿ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function findAspects(text) {
  const norm = normalize(text)
  const found = {}
  for (const [aspect, keywords] of Object.entries(ASPECT_KEYWORDS)) {
    for (const kw of keywords) {
      if (norm.includes(kw)) {
        found[aspect] = (found[aspect] || 0) + 1
        break
      }
    }
  }
  return found
}

function analyzeReview(text) {
  const norm = normalize(text)
  const words = norm.split(/\s+/)
  let positive = 0
  let negative = 0

  for (const word of words) {
    if (POSITIVE_WORDS.some(pw => word.includes(pw) || pw.includes(word))) positive++
    if (NEGATIVE_WORDS.some(nw => word.includes(nw) || nw.includes(word))) negative++
  }

  // Check for bigram patterns
  if (NEGATIVE_WORDS.some(nw => norm.includes(nw))) negative++
  if (POSITIVE_WORDS.some(pw => norm.includes(pw))) positive++

  const aspects = findAspects(text)
  const score = positive - negative
  const max = Math.max(Math.abs(score), 1)

  return {
    positive,
    negative,
    score,
    normalizedScore: score / max,
    sentiment: score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral',
    aspects,
  }
}

export function analyzeSentiment(reviews) {
  if (!reviews || reviews.length === 0) {
    return {
      overall: 'neutral',
      averageScore: 0,
      totalReviews: 0,
      positiveCount: 0,
      negativeCount: 0,
      neutralCount: 0,
      summary: 'Nenhuma avaliação disponível.',
      aspectSummary: {},
      topComments: [],
    }
  }

  const results = reviews.map((r) => ({
    text: typeof r === 'string' ? r : r.text || r.comment || '',
    rating: typeof r === 'object' ? r.rating || null : null,
    analysis: analyzeReview(typeof r === 'string' ? r : r.text || r.comment || ''),
  }))

  const positiveCount = results.filter((r) => r.analysis.sentiment === 'positive').length
  const negativeCount = results.filter((r) => r.analysis.sentiment === 'negative').length
  const neutralCount = results.filter((r) => r.analysis.sentiment === 'neutral').length

  const totalScore = results.reduce((sum, r) => sum + r.analysis.score, 0)
  const averageScore = results.length > 0 ? totalScore / results.length : 0

  // Aggregate aspects
  const aspectAgg = {}
  for (const r of results) {
    for (const [aspect, count] of Object.entries(r.analysis.aspects)) {
      if (!aspectAgg[aspect]) aspectAgg[aspect] = { count: 0, sentimentSum: 0 }
      aspectAgg[aspect].count += count
      aspectAgg[aspect].sentimentSum += r.analysis.score
    }
  }

  const aspectSummary = {}
  for (const [aspect, data] of Object.entries(aspectAgg)) {
    const avgSentiment = data.sentimentSum / data.count
    const labels = {
      tempero: 'tempero',
      porcao: 'porção',
      textura: 'textura',
      apresentacao: 'apresentação',
      preco: 'preço',
      atendimento: 'atendimento',
      ingrediente: 'ingredientes',
    }
    aspectSummary[aspect] = {
      mentions: data.count,
      avgSentiment,
      sentiment: avgSentiment > 0 ? 'positivo' : avgSentiment < 0 ? 'negativo' : 'neutro',
      label: labels[aspect] || aspect,
    }
  }

  // Generate human summary
  const summaryParts = []
  const positiveAspects = Object.values(aspectSummary).filter((a) => a.sentiment === 'positivo').sort((a, b) => b.mentions - a.mentions)
  const negativeAspects = Object.values(aspectSummary).filter((a) => a.sentiment === 'negativo').sort((a, b) => b.mentions - a.mentions)

  if (positiveAspects.length === 0 && negativeAspects.length === 0) {
    if (averageScore > 0) summaryParts.push('os usuários gostaram do prato')
    else if (averageScore < 0) summaryParts.push('os usuários não gostaram do prato')
    else summaryParts.push('as opiniões estão divididas')
  } else {
    if (positiveAspects.length > 0) {
      const posItems = positiveAspects.slice(0, 2).map((a) => a.label)
      if (posItems.length === 1) summaryParts.push(`os usuários elogiam ${posItems[0]}`)
      else summaryParts.push(`os usuários elogiam ${posItems.join(' e ')}`)
    }
    if (negativeAspects.length > 0) {
      const negItems = negativeAspects.slice(0, 2).map((a) => a.label)
      if (negItems.length === 1) summaryParts.push(`mas acham ${negItems[0]} abaixo do esperado`)
      else summaryParts.push(`mas apontam problemas com ${negItems.join(' e ')}`)
    }
  }

  // Add rating context
  if (reviews.some((r) => typeof r === 'object' && r.rating)) {
    const ratings = results.filter((r) => r.rating !== null).map((r) => r.rating)
    if (ratings.length > 0) {
      const avgRating = ratings.reduce((a, b) => a + b, 0) / ratings.length
      summaryParts.unshift(`média ${avgRating.toFixed(1)} estrelas —`)
    }
  }

  const summary = summaryParts.length > 0
    ? `📊 ${summaryParts.join(', ')}.`
    : '📊 As avaliações são variadas — confira os comentários abaixo.'

  // Top positive and negative comments
  const sortedByScore = [...results].sort((a, b) => b.analysis.score - a.analysis.score)
  const topComments = {
    positive: sortedByScore.filter((r) => r.analysis.sentiment === 'positive').slice(0, 3).map((r) => r.text),
    negative: sortedByScore.filter((r) => r.analysis.sentiment === 'negative').slice(0, 2).map((r) => r.text),
    topRated: sortedByScore.slice(0, 3).map((r) => ({ text: r.text, score: r.analysis.score })),
  }

  return {
    overall: averageScore > 0.3 ? 'positive' : averageScore < -0.3 ? 'negative' : 'mixed',
    averageScore,
    totalReviews: results.length,
    positiveCount,
    negativeCount,
    neutralCount,
    summary,
    aspectSummary,
    topComments,
  }
}

export function generateSummarySentence(reviews) {
  if (!reviews || reviews.length === 0) {
    return 'Nenhuma avaliação disponível para este prato.'
  }
  const result = analyzeSentiment(reviews)
  return `${result.summary} (${result.positiveCount} positivas, ${result.negativeCount} negativas, com base em ${result.totalReviews} avaliações)`
}
