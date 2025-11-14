import { createClient } from '@supabase/supabase-js'

// 直接硬编码Supabase配置，避免环境变量问题
const supabaseUrl = 'https://zutlndaexvbbqakluxdu.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp1dGxuZGFleHZiYnFha2x1eGR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0OTc2NjcsImV4cCI6MjA3ODA3MzY2N30.sfS0TLfTx8TgZJDUrmpzkoJk1jyNWiwXqu0GOiAvIb8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)