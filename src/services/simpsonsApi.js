const BASE_URL = 'https://thesimpsonsapi.com/api'

export const getCharacters = async (page = 1) => {
  const res = await fetch(`${BASE_URL}/characters?page=${page}`)
  return res.json()
}

export const getEpisodes = async (page = 1) => {
  const res = await fetch(`${BASE_URL}/episodes?page=${page}`)
  return res.json()
}

export const getLocations = async (page = 1) => {
  const res = await fetch(`${BASE_URL}/locations?page=${page}`)
  return res.json()
}
