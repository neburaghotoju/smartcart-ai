import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://uffstifgylwlrbtcpcdi.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVmZnN0aWZneWx3bHJidGNwY2RpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgxMzg2MjIsImV4cCI6MjA5MzcxNDYyMn0.-Bl-_fGAQ-eoH08EfzClK3vTLx4_EvM9yt6rhOGAA5U'

export const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey
)
