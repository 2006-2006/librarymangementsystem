const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  try {
    const { data, error } = await supabase.from('books').select('*').limit(1)
    if (error) {
      console.error('Error connecting to Supabase:', error.message)
      if (error.message.includes('relation "public.books" does not exist')) {
          console.log('Tables do not exist. Please run database.sql in Supabase SQL Editor.')
      }
    } else {
      console.log('Successfully connected to Supabase.')
      console.log('Found ' + (data ? data.length : 0) + ' books.')
    }
  } catch (e) {
    console.error('Unexpected error:', e)
  }
}

testConnection()
