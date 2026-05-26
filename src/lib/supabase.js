import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Detect if real Supabase keys are configured
const isConfigured = supabaseUrl && 
                      supabaseKey && 
                      !supabaseUrl.includes('mock-supabase-project') && 
                      !supabaseKey.includes('mock-anon-key') &&
                      !supabaseKey.includes('your_publishable_key');

export const isRealSupabase = isConfigured;

// 1. REAL SUPABASE CLIENT
let realClient = null;
if (isRealSupabase) {
  try {
    realClient = createClient(supabaseUrl, supabaseKey);
    console.log('[Supabase Client] Real Supabase instance successfully initialized.');
  } catch (err) {
    console.error('[Supabase Client] Failed to initialize real Supabase client:', err);
  }
}

// 2. MOCK FALLBACK CLIENT ENGINE WITH LOCALSTORAGE PERSISTENCE
// Initial static seed records
const SEED_PRODUCTS = [
  {
    id: "lustra-001",
    name: "Aura Solitaire Ring",
    tagline: "18k Yellow Gold and Brilliant-Cut Diamond",
    price: 3450,
    category: "rings",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80",
    description: "The Aura Solitaire Ring is a masterpiece of timeless sophistication. Featuring a majestic, conflict-free, brilliant-cut diamond suspended gracefully in a solid 18-karat yellow gold band, it catches light from every conceivable angle. A perfect emblem of everlasting romance.",
    material: "Yellow Gold",
    weight: "4.8 grams",
    is_featured: true,
    is_trending: true,
    stock: 12
  },
  {
    id: "lustra-002",
    name: "Elysian Pendant Necklace",
    tagline: "Rose Gold Celestial Emerald Drop",
    price: 4200,
    category: "necklaces",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    description: "Suspended from a delicate 18-karat rose gold chain, the Elysian Pendant showcases a captivating pear-shaped Colombian emerald of the finest grade. Encircled by a halo of pavé-set diamonds, it evokes the romance of a bygone era with modern elegance.",
    material: "Rose Gold",
    weight: "6.2 grams",
    is_featured: true,
    is_trending: false,
    stock: 8
  },
  {
    id: "lustra-003",
    name: "Lumine Pearl Drop Earrings",
    tagline: "White Gold, South Sea Pearl, and Baguette Diamonds",
    price: 2850,
    category: "earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80",
    description: "Lumine Earrings pair the soft, iridescent luster of perfectly round South Sea pearls with the modern geometry of vertical baguette diamonds. Handcrafted in 18-karat white gold, they catch the light with subtle, fluid movement.",
    material: "White Gold",
    weight: "5.1 grams per pair",
    is_featured: false,
    is_trending: true,
    stock: 15
  },
  {
    id: "lustra-004",
    name: "Helios Diamond Cuff",
    tagline: "18k Yellow Gold Structured Chevron Bracelet",
    price: 5900,
    category: "bracelets",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&auto=format&fit=crop&q=80",
    description: "The Helios Diamond Cuff is a bold statement of architectural luxury. Inspired by rays of the sun, this structured bracelet is crafted from solid 18k yellow gold and embedded with a sweeping row of hand-selected brilliant diamonds in a chevron sequence.",
    material: "Yellow Gold",
    weight: "18.5 grams",
    is_featured: true,
    is_trending: true,
    stock: 5
  }
];

const SEED_REVIEWS = [
  { id: "rev-1", product_id: "lustra-001", author_name: "Victoria Sterling", rating: 5, comment: "This ring exceeded all my expectations. The diamond has incredible sparkle, and the gold feels solid yet elegant.", created_at: "2026-04-12T12:00:00Z" },
  { id: "rev-2", product_id: "lustra-001", author_name: "Marcus Vance", rating: 5, comment: "Proposed with this ring and she was absolutely blown away. The craftsmanship is flawless. Highly recommend Lustra!", created_at: "2026-05-01T15:30:00Z" },
  { id: "rev-3", product_id: "lustra-002", author_name: "Sophia Laurent", rating: 5, comment: "The emerald color is deep, rich, and breathtaking. I receive compliments every time I wear it.", created_at: "2026-03-22T09:15:00Z" }
];

const SEED_ADMINS = [
  { id: "admin-1", email: "admin@lustra.com", role: "admin" }
];

// Helper to initialize and retrieve localStorage state for mock client
const getLocalStorageState = (key, initialVal) => {
  const data = localStorage.getItem(`lustra_db_${key}`);
  if (!data) {
    localStorage.setItem(`lustra_db_${key}`, JSON.stringify(initialVal));
    return initialVal;
  }
  return JSON.parse(data);
};

const setLocalStorageState = (key, value) => {
  localStorage.setItem(`lustra_db_${key}`, JSON.stringify(value));
};

// Define standard mock client
const mockClient = {
  auth: {
    getUser: async () => {
      const u = localStorage.getItem('lustra_user');
      return { data: { user: u ? JSON.parse(u) : null }, error: null };
    },
    getSession: async () => {
      const u = localStorage.getItem('lustra_user');
      return { data: { session: u ? { user: JSON.parse(u) } : null }, error: null };
    },
    signUp: async (credentials) => {
      console.log('[Supabase Mock Auth] Signed up client:', credentials.email);
      const user = { id: `usr-${Math.random().toString(36).substr(2, 9)}`, email: credentials.email };
      return { data: { user }, error: null };
    },
    signInWithPassword: async (credentials) => {
      console.log('[Supabase Mock Auth] Logged in client:', credentials.email);
      const user = { 
        id: credentials.email.toLowerCase() === 'admin@lustra.com' ? 'usr-admin' : `usr-${Math.random().toString(36).substr(2, 9)}`, 
        email: credentials.email 
      };
      return { data: { user }, error: null };
    },
    signOut: async () => {
      localStorage.removeItem('lustra_user');
      return { error: null };
    },
    onAuthStateChange: (callback) => {
      return { data: { subscription: { unsubscribe: () => {} } } };
    },
    resetPasswordForEmail: async (email) => {
      console.log('[Supabase Mock Auth] Password recovery dispatched for:', email);
      return { error: null };
    }
  },

  from: (table) => {
    // Lazy load mock states from local storage
    let list = [];
    if (table === 'products') list = getLocalStorageState('products', SEED_PRODUCTS);
    else if (table === 'reviews') list = getLocalStorageState('reviews', SEED_REVIEWS);
    else if (table === 'admins') list = getLocalStorageState('admins', SEED_ADMINS);
    else if (table === 'users') list = getLocalStorageState('users', []);
    else if (table === 'orders') list = getLocalStorageState('orders', []);
    else if (table === 'order_items') list = getLocalStorageState('order_items', []);
    else if (table === 'wishlist') list = getLocalStorageState('wishlist', []);

    // Return fluid promise-based chain helper
    const makeChain = (filteredList) => {
      const helper = {
        data: filteredList,
        error: null,
        select: (fields) => makeChain(filteredList),
        eq: (col, val) => {
          const result = filteredList.filter(item => {
            if (item[col] === undefined) return false;
            return String(item[col]).toLowerCase() === String(val).toLowerCase();
          });
          return makeChain(result);
        },
        order: (col, opts) => {
          const sorted = [...filteredList].sort((a, b) => {
            const valA = a[col];
            const valB = b[col];
            if (typeof valA === 'string') {
              return opts?.ascending ? valA.localeCompare(valB) : valB.localeCompare(valA);
            }
            return opts?.ascending ? (valA - valB) : (valB - valA);
          });
          return makeChain(sorted);
        },
        limit: (n) => makeChain(filteredList.slice(0, n)),
        single: async () => {
          return { data: filteredList[0] || null, error: filteredList[0] ? null : { message: 'Row not found' } };
        },
        maybeSingle: async () => {
          return { data: filteredList[0] || null, error: null };
        },
        insert: (payload) => {
          const currentList = getLocalStorageState(table, []);
          const rowsToInsert = Array.isArray(payload) ? payload : [payload];
          const newRows = rowsToInsert.map(row => ({
            id: row.id || `${table.substring(0, 3)}-${Math.random().toString(36).substr(2, 9)}`,
            created_at: new Date().toISOString(),
            ...row
          }));
          const updatedList = [...currentList, ...newRows];
          setLocalStorageState(table, updatedList);
          return makeChain(newRows);
        },
        update: (payload) => {
          const currentList = getLocalStorageState(table, []);
          // In mock context, update applies to filtered items
          const updatedList = currentList.map(item => {
            const matchesFilter = filteredList.some(f => f.id === item.id);
            if (matchesFilter) {
              return { ...item, ...payload };
            }
            return item;
          });
          setLocalStorageState(table, updatedList);
          const updatedFilteredList = filteredList.map(item => ({ ...item, ...payload }));
          return makeChain(updatedFilteredList);
        },
        delete: () => {
          const currentList = getLocalStorageState(table, []);
          const updatedList = currentList.filter(item => {
            return !filteredList.some(f => f.id === item.id);
          });
          setLocalStorageState(table, updatedList);
          return makeChain([]);
        },
        // Support direct standard async await
        async then(onfulfilled) {
          return onfulfilled({ data: filteredList, error: null });
        }
      };
      return helper;
    };

    return makeChain(list);
  },

  storage: {
    from: (bucket) => ({
      upload: async (path, file) => {
        console.log(`[Supabase Mock Storage] Uploaded ${file.name} to ${bucket}/${path}`);
        return { data: { path }, error: null };
      },
      getPublicUrl: (path) => ({
        data: {
          publicUrl: path.startsWith('http') 
            ? path 
            : `https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800`
        }
      })
    })
  }
};

export const supabase = isRealSupabase && realClient ? realClient : mockClient;
