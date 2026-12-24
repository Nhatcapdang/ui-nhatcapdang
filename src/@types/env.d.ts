declare global {
  namespace NodeJS {
    interface ProcessEnv {
      OPENROUTER_API_KEY: string
      GITHUB_APP_ID: string
      GITHUB_APP_PRIVATE_KEY: number
    }
  }
}

export {}
