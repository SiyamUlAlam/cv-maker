import { createClient } from '@supabase/supabase-js'
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
if (!url || !key) {
  document.body.innerHTML = '<p style="font:16px sans-serif;padding:24px">Setup incomplete: set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in the hosting environment variables, then redeploy.</p>'
  throw new Error('Missing Supabase environment variables')
}
export const supabase = createClient(url, key)
