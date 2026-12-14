import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
// null until you fill .env — the site still works with the built-in content below
export const supabase = url && key ? createClient(url, key) : null

export const SITE = {
  name: 'Vivek Prabhat Gautam',
  youtube: 'https://www.youtube.com/@VivekPrabhatGautam',
  email: 'hello@vivekprabhatgautam.in',
}

export const fallbackEpisodes = [
  { id: 1, youtube_id: 'TB8VZw0IzEE', title: '3D Animation & Graphic Design in the AI Era', tag: 'Ep. 1 · Creativity · AI' },
  { id: 2, youtube_id: 'OLwlCmkY3QM', title: 'How AI Can Change Your Business, Career & Income', tag: 'Ep. 2 · AI · Business' },
  { id: 3, youtube_id: 'HqALDaCI6P4', title: 'The Future of Students in the AI Era', tag: 'Ep. 3 · Students · Future' },
  { id: 4, youtube_id: 'yVSc1ZHQQlY', title: 'Students Can Buy & Sell Smarter | Ashtha Kumari | Axyon.in', tag: 'Ep. 4 · Students · Business' },
]

export const fallbackEbooks = [{
  id: 'local', slug: '22-laws-of-power', title: 'The 22 Laws of Power',
  description: 'A modern, ethical guide to building influence, respect and freedom. 22 laws, each with one action you can take this week.',
  price_inr: 9, mrp_inr: 299, cover_url: '/images/ebook-cover.jpg',
  pay_url: import.meta.env.VITE_EBOOK_PAY_URL || '',
}]

// Loads rows from Supabase; shows fallback content if Supabase is not set up yet
export function useRows(table, fallback, order = 'position') {
  const [rows, setRows] = useState(fallback)
  useEffect(() => {
    if (!supabase) return
    supabase.from(table).select('*').order(order).then(({ data, error }) => {
      if (!error && data?.length) setRows(data)
    })
  }, [table, order])
  return rows
}
