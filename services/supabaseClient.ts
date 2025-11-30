import { createClient } from '@supabase/supabase-js';
import { Registrant } from '../types';

// Configuration Supabase avec les clés fournies
// Project ID: ffizyyezebjilmdjtwlw
const projectRef = 'ffizyyezebjilmdjtwlw';
const supabaseUrl = `https://${projectRef}.supabase.co` as string;

// Clé publique (Anon Key). 
// Note: Si 'sb_publishable...' ne fonctionne pas, utilisez la clé 'anon' du dashboard Supabase (commence par 'ey...')
const supabaseAnonKey = 'sb_publishable_KREB4hLpAniuwrViWjV2VA_Ji0ftpZ6' as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured = () => {
  // Basic check: Ensure URL is present, Key is present.
  // CRITICAL: Reject 'sb_publishable' keys as they are not valid for the JS client (expects JWT 'anon' key)
  // preventing "Failed to fetch" errors on startup.
  return supabaseUrl !== '' && 
         supabaseAnonKey !== '' && 
         supabaseAnonKey.length > 20 &&
         !supabaseAnonKey.startsWith('sb_publishable');
};

// --- AUTHENTIFICATION ---

export const signInAdmin = async (email: string, password: string) => {
  if (!isSupabaseConfigured()) throw new Error("Supabase non configuré");
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data.user;
};

export const signOutAdmin = async () => {
  if (!isSupabaseConfigured()) return;
  const { error } = await supabase.auth.signOut();
  if (error) console.error('Error signing out:', error);
};

export const getCurrentUser = async () => {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      // Quietly fail for auth checks to prevent console noise if not logged in
      return null;
    }
    return data.user;
  } catch (err) {
    console.warn("Supabase auth check failed (network error):", err);
    return null;
  }
};

// --- BASE DE DONNEES ---

// Map DB snake_case to App camelCase
const mapFromDb = (row: any): Registrant => ({
  id: row.id.toString(),
  firstName: row.first_name,
  lastName: row.last_name,
  email: row.email,
  courseInterest: row.course_interest,
  level: row.level,
  type: row.type as 'ZOOM' | 'IN_PERSON',
  status: row.status as 'PENDING' | 'CONTACTED' | 'ENROLLED',
  date: row.date || new Date(row.created_at).toISOString().split('T')[0],
  amountPaid: row.amount_paid,
  paymentMethod: row.payment_method
});

export const fetchRegistrants = async (): Promise<Registrant[]> => {
  if (!isSupabaseConfigured()) return [];

  try {
    const { data, error } = await supabase
      .from('registrants')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching registrants:', error);
      throw error;
    }

    return data ? data.map(mapFromDb) : [];
  } catch (err) {
    console.error("Network error fetching registrants:", err);
    throw err;
  }
};

export const addRegistrantToDb = async (registrant: Omit<Registrant, 'id' | 'status'> & { status?: string }) => {
  if (!isSupabaseConfigured()) {
    throw new Error("Supabase not configured");
  }

  const { data, error } = await supabase
    .from('registrants')
    .insert([
      {
        first_name: registrant.firstName,
        last_name: registrant.lastName,
        email: registrant.email,
        course_interest: registrant.courseInterest,
        level: registrant.level,
        type: registrant.type,
        status: registrant.status || 'PENDING',
        date: registrant.date,
        amount_paid: registrant.amountPaid,
        payment_method: registrant.paymentMethod
      }
    ])
    .select();

  if (error) {
    console.error('Error adding registrant:', error);
    throw error;
  }

  return data ? mapFromDb(data[0]) : null;
};