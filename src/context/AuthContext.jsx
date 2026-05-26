import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isRealSupabase } from '../lib/supabase';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Listen to Supabase Auth State Changes on start
  useEffect(() => {
    const initializeAuth = async () => {
      // Instant recovery load from cache
      loadMockUser();

      // Safety timeout: force resolve loading spinner in 1.5 seconds under any network conditions
      const safetyTimeout = setTimeout(() => {
        setLoading(false);
        console.warn('[Supabase Auth Init] safetyTimeout triggered. Forcing loading state to resolve.');
      }, 1500);

      if (isRealSupabase) {
        try {
          // Get current session
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            await fetchAndSetUserData(session.user);
          }
        } catch (err) {
          console.error('[Supabase Auth Init] Error fetching session:', err);
        } finally {
          clearTimeout(safetyTimeout);
          setLoading(false);
        }
      } else {
        clearTimeout(safetyTimeout);
        setLoading(false);
      }
    };

    initializeAuth();

    // Subscribe to auth state transitions
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        await fetchAndSetUserData(session.user);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        localStorage.removeItem('lustra_user');
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const loadMockUser = () => {
    try {
      const saved = localStorage.getItem('lustra_user');
      if (saved) setUser(JSON.parse(saved));
    } catch (e) {
      console.error('[AuthContext] Failed to parse local storage mock user:', e);
      localStorage.removeItem('lustra_user');
    }
  };

  // Helper: Fetch Profile records from users & admins tables
  const fetchAndSetUserData = async (authUser) => {
    try {
      let role = 'customer';
      let name = authUser.email.split('@')[0];
      
      // Check admin status
      const { data: adminData } = await supabase
        .from('admins')
        .select('*')
        .eq('email', authUser.email)
        .maybeSingle();

      if (adminData) {
        role = 'admin';
      }

      // Fetch user profile name
      const { data: userData } = await supabase
        .from('users')
        .select('*')
        .eq('id', authUser.id)
        .maybeSingle();

      if (userData) {
        name = userData.name;
      }

      const mergedUser = {
        id: authUser.id,
        email: authUser.email,
        role: role,
        name: name.charAt(0).toUpperCase() + name.slice(1)
      };

      setUser(mergedUser);
      localStorage.setItem('lustra_user', JSON.stringify(mergedUser));
    } catch (err) {
      console.error('[Supabase Fetch Profile] Failed:', err);
    }
  };

  // 2. SIGN IN
  const login = async (email, password) => {
    setLoading(true);

    if (isRealSupabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setLoading(false);
        return { success: false, message: error.message };
      }
      await fetchAndSetUserData(data.user);
      setLoading(false);
      return { success: true, message: 'Welcome back!' };
    }

    // Mock Login Fallback
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (email.toLowerCase() === 'admin@lustra.com') {
      const adminUser = {
        id: 'usr-admin',
        email: 'admin@lustra.com',
        role: 'admin',
        name: 'Alexander Lustra'
      };
      setUser(adminUser);
      localStorage.setItem('lustra_user', JSON.stringify(adminUser));
      setLoading(false);
      return { success: true, message: 'Logged in as administrator.' };
    }

    const customerUser = {
      id: 'usr-customer',
      email: email,
      role: 'customer',
      name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1)
    };
    setUser(customerUser);
    localStorage.setItem('lustra_user', JSON.stringify(customerUser));
    setLoading(false);
    return { success: true, message: `Welcome back, ${customerUser.name}!` };
  };

  // 3. SIGN UP
  const signup = async (name, email, password) => {
    setLoading(true);
    
    if (isRealSupabase) {
      // Create auth user
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setLoading(false);
        return { success: false, message: error.message };
      }

      if (data?.user) {
        // Insert public user profile record
        const { error: profileError } = await supabase
          .from('users')
          .insert({
            id: data.user.id,
            name: name,
            email: email
          });
        
        if (profileError) {
          console.error('[Supabase SignUp Profile] Error:', profileError.message);
        }
      }

      setLoading(false);
      return { success: true, message: 'Registration successful! Checking private credentials.' };
    }

    // Mock Sign Up Fallback
    await new Promise(resolve => setTimeout(resolve, 800));
    setLoading(false);
    return { success: true, message: 'Mock account created!' };
  };

  // 4. SIGN OUT
  const logout = () => {
    // 1. Instantly flush user memory state
    setUser(null);
    
    // 2. Clear custom app cache
    localStorage.removeItem('lustra_user');
    
    // 3. Clear all Supabase-related keys from localStorage and sessionStorage
    try {
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.startsWith('sb-') || key.toLowerCase().includes('supabase') || key === 'lustra_user')) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(k => localStorage.removeItem(k));

      const sessionKeysToRemove = [];
      for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i);
        if (key && (key.startsWith('sb-') || key.toLowerCase().includes('supabase'))) {
          sessionKeysToRemove.push(key);
        }
      }
      sessionKeysToRemove.forEach(k => sessionStorage.removeItem(k));
    } catch (e) {
      console.error('[Logout Storage Clear] Failed:', e);
    }

    // 4. Fire-and-forget Supabase session termination in the background
    try {
      if (isRealSupabase) {
        supabase.auth.signOut().catch(err => {
          console.warn('[Supabase Auth SignOut Background Warn]:', err);
        });
      }
    } catch (err) {
      console.warn('[Supabase Auth SignOut Fail]:', err);
    }

    // 5. Instantly redirect home with a clean page reload to wipe memory states
    window.location.href = '/';
  };

  // 5. FORGOT PASSWORD
  const forgotPassword = async (email) => {
    if (isRealSupabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login`
      });
      if (error) return { success: false, message: error.message };
      return { success: true, message: 'Password recovery email dispatched.' };
    }
    return { success: true, message: 'Recovery email dispatched.' };
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, forgotPassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
