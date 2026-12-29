import { aiou } from '@aiou/eslint-config'

const configs = await aiou({ ssr: true }).toConfigs()

const dedupeRestrictedSyntax = (config) => {
  const rule = config.rules?.['no-restricted-syntax']
  if (!Array.isArray(rule)) {
    return config
  }
  const [level, ...options] = rule
  const seen = new Set()
  const uniqueOptions = options.filter((option) => {
    const key = JSON.stringify(option)
    if (seen.has(key)) {
      return false
    }
    seen.add(key)
    return true
  })
  if (uniqueOptions.length === options.length) {
    return config
  }
  return {
    ...config,
    rules: {
      ...config.rules,
      'no-restricted-syntax': [level, ...uniqueOptions],
    },
  }
}

export default [
  ...configs.map(dedupeRestrictedSyntax),
  {
    settings: {
      tailwindcss: {
        cssConfigPath: './styles/globals.css',
      },
    },
  },
]
