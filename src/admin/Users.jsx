import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users as UsersIcon, Mail, Calendar, ShieldCheck, RefreshCw, Key } from 'lucide-react';
import { supabase, isRealSupabase } from '../lib/supabase';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      if (isRealSupabase) {
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setUsers(data || []);
      } else {
        // Fallback mock calculations
        await new Promise(resolve => setTimeout(resolve, 500));
        const local = JSON.parse(localStorage.getItem('lustra_db_users') || '[]');
        if (local.length > 0) {
          setUsers(local);
        } else {
          // Mock seed registered clients
          const seed = [
            { id: "usr-8820", name: "Alexander Lustra", email: "admin@lustra.com", role: "admin", created_at: "2026-01-15T12:00:00Z" },
            { id: "usr-8821", name: "Elizabeth Windsor", email: "elizabeth.w@aurum.com", role: "customer", created_at: "2026-04-12T15:30:00Z" },
            { id: "usr-8822", name: "James Vanderbilt", email: "james.vanderbilt@lux.com", role: "customer", created_at: "2026-05-01T09:15:00Z" },
            { id: "usr-8823", name: "Sophia Marceau", email: "sophia.marceau@haute.fr", role: "customer", created_at: "2026-05-18T18:45:00Z" }
          ];
          localStorage.setItem('lustra_db_users', JSON.stringify(seed));
          setUsers(seed);
        }
      }
    } catch (err) {
      console.error('[Admin Fetch Users Fail]:', err);
      setFeedback('Failed to audit user directory.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="space-y-8">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-serif tracking-wider font-semibold text-luxury-gold-light uppercase">
            Patron Directory
          </h2>
          <p className="text-xs text-gray-400 font-sans tracking-wide mt-1">
            Browse and inspect registered accounts, luxury profile dossiers, and signup logs.
          </p>
        </div>
        <button
          onClick={fetchUsers}
          className="flex items-center space-x-2 border border-luxury-border/50 text-gray-300 hover:text-luxury-gold hover:border-luxury-gold bg-luxury-card/30 px-4 py-2 rounded-lg text-xs uppercase tracking-widest transition-all font-sans"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Directory</span>
        </button>
      </div>

      {/* Directory Table */}
      <div className="bg-luxury-card border border-luxury-border/30 rounded-xl overflow-hidden shadow-gold">
        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center space-y-4">
            <div className="w-8 h-8 border-2 border-luxury-gold border-t-transparent animate-spin rounded-full" />
            <p className="text-xs text-gray-500 uppercase tracking-widest font-serif">Compiling dossiers...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="p-20 text-center space-y-4">
            <UsersIcon className="w-8 h-8 text-luxury-gold/30 mx-auto" />
            <p className="text-xs text-gray-500 uppercase tracking-widest font-serif">No customer profiles indexed.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-luxury-bg border-b border-luxury-border/30 text-[9px] uppercase tracking-[0.2em] text-luxury-gold font-semibold">
                  <th className="py-4 px-6">Patron Title</th>
                  <th className="py-4 px-6">Email Address</th>
                  <th className="py-4 px-6">Dossier ID</th>
                  <th className="py-4 px-6">Elite Status</th>
                  <th className="py-4 px-6 text-right">Registered Since</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-luxury-border/20 text-xs font-sans">
                {users.map((client) => (
                  <tr key={client.id} className="hover:bg-luxury-cardHover/40 transition-colors">
                    {/* Patron Name details */}
                    <td className="py-4.5 px-6 flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-full border border-luxury-border bg-luxury-bg flex items-center justify-center text-xs text-luxury-gold-light uppercase font-serif font-bold">
                        {client.name?.charAt(0) || client.email?.charAt(0) || 'U'}
                      </div>
                      <span className="font-serif font-bold text-gray-200 uppercase tracking-wider">{client.name || 'Elite Patron'}</span>
                    </td>

                    {/* Email */}
                    <td className="py-4.5 px-6 text-gray-300 font-sans">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-3.5 h-3.5 text-luxury-gold/60" />
                        <span>{client.email}</span>
                      </div>
                    </td>

                    {/* Dossier ID */}
                    <td className="py-4.5 px-6 font-mono text-[10px] text-gray-500 uppercase">
                      {client.id}
                    </td>

                    {/* Status */}
                    <td className="py-4.5 px-6">
                      <span className={`inline-flex items-center space-x-1 text-[8px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-full ${
                        client.role === 'admin' || client.email?.includes('admin')
                          ? 'bg-amber-950/20 text-amber-400 border border-amber-900/30'
                          : 'bg-luxury-bg text-gray-400 border border-luxury-border/30'
                      }`}>
                        {client.role === 'admin' || client.email?.includes('admin') ? (
                          <>
                            <Key className="w-2.5 h-2.5 mr-0.5" />
                            <span>Atelier Admin</span>
                          </>
                        ) : (
                          <span>Elite Patron</span>
                        )}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-4.5 px-6 text-right text-gray-400 font-mono text-[10px]">
                      <div className="flex items-center justify-end space-x-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-500" />
                        <span>{new Date(client.created_at || Date.now()).toLocaleDateString()}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
