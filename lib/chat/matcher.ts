/**
 * Chat Response Matcher
 * Matches user queries against the prewritten response bank
 * using keyword scoring and fuzzy matching.
 */

import { CHAT_RESPONSES, type ChatResponse } from './responses'

interface MatchResult {
  response: ChatResponse
  score: number
}

function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokenise(text: string): string[] {
  return normalise(text).split(' ').filter(t => t.length > 1)
}

// Common stop words to ignore in matching
const STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'but',
  'in', 'with', 'to', 'for', 'of', 'not', 'no', 'can', 'do', 'does',
  'how', 'what', 'when', 'where', 'why', 'who', 'my', 'your', 'it',
  'this', 'that', 'these', 'those', 'am', 'are', 'was', 'were', 'be',
  'been', 'being', 'have', 'has', 'had', 'having', 'will', 'would',
  'could', 'should', 'may', 'might', 'shall', 'about', 'from', 'into',
  'through', 'during', 'before', 'after', 'above', 'below', 'between',
  'me', 'we', 'they', 'them', 'i', 'you', 'he', 'she', 'us',
])

function scoreMatch(query: string, entry: ChatResponse): number {
  const queryTokens = tokenise(query).filter(t => !STOP_WORDS.has(t))
  const queryNorm = normalise(query)

  if (queryTokens.length === 0) return 0

  let score = 0

  // Exact keyword match (highest weight)
  for (const keyword of entry.keywords) {
    const kwNorm = normalise(keyword)
    if (queryNorm.includes(kwNorm)) {
      score += 10
    } else {
      // Partial token overlap
      const kwTokens = tokenise(keyword)
      for (const kt of kwTokens) {
        if (queryTokens.includes(kt)) {
          score += 3
        }
        // Fuzzy: starts-with matching
        for (const qt of queryTokens) {
          if (qt.startsWith(kt.substring(0, 4)) || kt.startsWith(qt.substring(0, 4))) {
            score += 1
          }
        }
      }
    }
  }

  // Category keyword bonus
  const categoryNorm = normalise(entry.category)
  if (queryTokens.includes(categoryNorm)) {
    score += 5
  }

  return score
}

export function findBestResponse(query: string): ChatResponse {
  if (!query || query.trim().length === 0) {
    return getGreetingResponse()
  }

  const results: MatchResult[] = CHAT_RESPONSES.map(entry => ({
    response: entry,
    score: scoreMatch(query, entry),
  }))

  results.sort((a, b) => b.score - a.score)

  // If best score is too low, return a fallback
  if (results[0].score < 3) {
    return getFallbackResponse()
  }

  return results[0].response
}

export function findTopResponses(query: string, limit: number = 3): ChatResponse[] {
  const results: MatchResult[] = CHAT_RESPONSES.map(entry => ({
    response: entry,
    score: scoreMatch(query, entry),
  }))

  results.sort((a, b) => b.score - a.score)

  return results
    .filter(r => r.score >= 3)
    .slice(0, limit)
    .map(r => r.response)
}

function getGreetingResponse(): ChatResponse {
  const greetings = CHAT_RESPONSES.filter(r => r.category === 'general' && r.keywords.some(k =>
    ['hello', 'hi', 'hey', 'greeting', 'help'].includes(k.toLowerCase())
  ))
  return greetings[0] || {
    keywords: ['hello'],
    response: 'Hello! I\'m Techbot, your customs declaration assistant. Ask me anything about CDS declarations, EORI numbers, procedure codes, or how Techport works.',
    category: 'general',
  }
}

function getFallbackResponse(): ChatResponse {
  const fallbacks = CHAT_RESPONSES.filter(r => r.category === 'general' && r.keywords.some(k =>
    ['fallback', 'unknown', 'unclear'].includes(k.toLowerCase())
  ))
  return fallbacks[0] || {
    keywords: ['fallback'],
    response: 'I\'m not sure I have a specific answer for that. Could you rephrase your question? I can help with CDS declarations, EORI numbers, procedure codes, tariffs, compliance, and how to use the Techport platform.',
    category: 'general',
  }
}
