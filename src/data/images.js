import { slug } from './casinoList'

// All images used by the UI live in /public/images.
// Casino and crash tiles are real artwork cropped from the live site: /public/images/casino/<slug>.jpg
export const IMAGES = {
  logo: '/images/logo.svg',
  secure: '/images/secure.svg',
  aviator: '/images/aviator.png',
  casino: (name) => `/images/casino/${slug(name)}.jpg`,
}
