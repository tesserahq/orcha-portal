export const getEventTypeSummary = (types: string[]) => {
  const uniqueTypes = [...new Set(types)].filter(Boolean)
  const prefixParts = uniqueTypes.length > 1 ? uniqueTypes[0].split('.').slice(0, -1) : []

  for (const type of uniqueTypes.slice(1)) {
    const parts = type.split('.')
    let shared = 0
    // Leave at least one segment in every label, even when one type is a
    // prefix of another (for example order.created and order.created.v2).
    while (
      shared < prefixParts.length &&
      shared < parts.length - 1 &&
      prefixParts[shared] === parts[shared]
    ) {
      shared += 1
    }
    prefixParts.length = shared
  }

  const prefix = prefixParts.join('.')
  return {
    prefix,
    items: uniqueTypes.map((type) => ({
      type,
      label: prefix ? type.slice(prefix.length + 1) : type,
    })),
  }
}
