// Headlines may mark a phrase with *asterisks* to set it in serif italic.
export interface HeadlinePart {
  text: string
  emphasis: boolean
}

export function splitHeadline(text: string): HeadlinePart[] {
  return text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map(part => part.startsWith('*') && part.endsWith('*') && part.length > 2
      ? { text: part.slice(1, -1), emphasis: true }
      : { text: part, emphasis: false })
}

export function plainHeadline(text?: string | null) {
  return text?.replace(/\*/g, '') ?? ''
}
