import { createClient } from '@supabase/supabase-js';

// Tu URL basada en tu Project ID
const supabaseUrl = 'https://kgxjrrofmtcghkaqkzfr.supabase.co';

// Tu clave anon que me acabas de pasar
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtneGpycm9mbXRjZ2hrYXFremZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAwNzI1MTAsImV4cCI6MjA4NTY0ODUxMH0.6KW1dVqjGbBT9qvnbTRQmcPtD3r2zQlr5nKBWoEBJFo';

export const supabase = createClient(supabaseUrl, supabaseKey);

//supabaseCLiente.ts