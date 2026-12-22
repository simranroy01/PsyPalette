export type AccountProfile = {
  id: string
  name: string
  email: string
  emailVerified: boolean
}

export type AccountPreferences = {
  favourites: string[]
  recent: string[]
  ready: boolean
}
