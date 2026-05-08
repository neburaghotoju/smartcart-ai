import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://uffstifgylwlrbtcpcdi.supabase.co'
const supabaseAnonKey = 'sb_publishable_BX-FZB8HgRBx_z403rbEgw_-wWUOBYl'

export const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey
)
