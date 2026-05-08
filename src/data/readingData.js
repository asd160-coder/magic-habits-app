export const READING_TYPES = [
  { id: 'book', label: 'Book', emoji: '📚' },
  { id: 'article', label: 'Article', emoji: '📰' },
  { id: 'fun-topic', label: 'Fun Topic', emoji: '🔍' },
  { id: 'magazine', label: 'Magazine', emoji: '📖' },
  { id: 'other', label: 'Other', emoji: '✨' },
]

export const BOOK_GENRES = [
  'Fiction', 'Non-fiction', 'Fantasy', 'Sci-Fi',
  'Mystery', 'History', 'Biography', 'Adventure',
]

export const READING_SUGGESTIONS = {
  articles: [
    { title: 'How Black Holes Work', topic: 'Space & Science', emoji: '🕳️' },
    { title: 'The History of the Olympics', topic: 'Sports & History', emoji: '🏅' },
    { title: 'How the Internet Was Built', topic: 'Technology', emoji: '🌐' },
    { title: 'Why Do We Dream?', topic: 'Science & Biology', emoji: '💭' },
    { title: 'The World\'s Most Extreme Weather', topic: 'Nature', emoji: '🌪️' },
    { title: 'How Businesses Make Money', topic: 'Business', emoji: '💼' },
  ],
  books: [
    { title: 'The Hitchhiker\'s Guide to the Galaxy', author: 'Douglas Adams', genre: 'Sci-Fi' },
    { title: 'Holes', author: 'Louis Sachar', genre: 'Adventure' },
    { title: 'The Hunger Games', author: 'Suzanne Collins', genre: 'Fiction' },
    { title: 'A Short History of Nearly Everything', author: 'Bill Bryson', genre: 'Non-fiction' },
    { title: 'The Boy in the Striped Pyjamas', author: 'John Boyne', genre: 'History' },
    { title: 'Wonder', author: 'R.J. Palacio', genre: 'Fiction' },
  ],
  funTopics: [
    { title: 'Deep Sea Creatures', emoji: '🦑' },
    { title: 'Unsolved Mysteries of the World', emoji: '🔎' },
    { title: 'Strangest Animal Facts', emoji: '🦎' },
    { title: 'Famous Inventions That Changed Everything', emoji: '💡' },
    { title: 'Space Records & Extremes', emoji: '🚀' },
    { title: 'How Ancient Civilisations Lived', emoji: '🏛️' },
  ],
}

export function getTypeById(id) {
  return READING_TYPES.find((t) => t.id === id) ?? null
}

export function formatReadingDate(timestamp) {
  const d = new Date(timestamp)
  const now = new Date()
  const diffMs = now - d
  const diffMin = Math.floor(diffMs / 60000)

  if (diffMin < 1) return 'Just now'
  if (diffMin < 60) return `${diffMin}m ago`
  const diffH = Math.floor(diffMin / 60)
  if (diffH < 24) return `${diffH}h ago`
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}
