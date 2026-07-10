// src/app/admin/leads/page.tsx
'use client';
import { useEffect, useState } from 'react';
import { getAllLeads, markLeadContacted } from '../../../lib/firestore';
import toast from 'react-hot-toast';
import Link from 'next/link';

type Lead = {
  id: string;
  name: string;
  phone: string;
  city?: string;
  state?: string;
  age?: string;
  leadType: string;
  source?: string;
  contacted: boolean;
  notes?: string;
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllLeads().then((data) => {
      setLeads(data as Lead[]);
      setLoading(false);
    });
  }, []);

  const handleMarkContacted = async (id: string, notes: string) => {
    await markLeadContacted(id, notes);
    setLeads(prev => prev.map(l => l.id === id ? { ...l, contacted: true, notes } : l));
    toast.success('Marked as contacted');
  };

  const filtered = filter === 'all' ? leads : leads.filter(l => l.leadType === filter);

  const counts = {
    all: leads.length,
    registration: leads.filter(l => l.leadType === 'registration').length,
    whatsapp: leads.filter(l => l.leadType === 'whatsapp').length,
    cod_request: leads.filter(l => l.leadType === 'cod_request').length,
  };

  return (
    <div className="min-h-screen bg-green-950 px-4 pt-4 pb-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <Link href="/admin" className="text-green-400 text-sm">← Back</Link>
          <h1 className="text-white text-xl font-bold">All Leads</h1>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {[
            { key: 'all', label: `All (${counts.all})` },
            { key: 'registration', label: `Login (${counts.registration})` },
            { key: 'whatsapp', label: `WhatsApp (${counts.whatsapp})` },
            { key: 'cod_request', label: `COD (${counts.cod_request})` },
          ].map((tab) => (
            <button key={tab.key} onClick={() => setFilter(tab.key)}
              className={`flex-shrink-0px-3 py-1.5 rounded-full text-xs font-bold transition ${
                filter === tab.key
                  ? 'bg-green-600 text-white'
                  : 'bg-green-900/50 text-green-300 border border-green-800'
              }`}>
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-white text-center py-8">Loading...</div>
        ) : (
          <div className="space-y-3">
            {filtered.map((lead) => (
              <LeadCard key={lead.id} lead={lead} onMarkContacted={handleMarkContacted} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function LeadCard({ lead, onMarkContacted }: {
  lead: Lead;
  onMarkContacted: (id: string, notes: string) => void;
}) {
  const [notes, setNotes] = useState(lead.notes || '');
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`border rounded-xl p-4 ${
      lead.contacted ? 'bg-green-950/50 border-green-800/30' : 'bg-black/50 border-green-700/60'
    }`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-white font-bold text-sm">{lead.name}</div>
          <a href={`tel:${lead.phone}`}
            className="text-green-400 text-sm font-mono">{lead.phone}</a>
          <div className="text-gray-400 text-xs mt-0.5">
            {lead.city}, {lead.state} · Age: {lead.age}
          </div>
        </div>
        <div className="text-right">
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            lead.leadType === 'whatsapp' ? 'bg-green-800 text-green-200' :
            lead.leadType === 'cod_request' ? 'bg-yellow-900 text-yellow-200' :
            'bg-blue-900 text-blue-200'
          }`}>
            {lead.leadType}
          </span>
          <div className={`text-xs mt-1 ${lead.contacted ? 'text-green-400' : 'text-orange-400'}`}>
            {lead.contacted ? 'Called' : 'Pending'}
          </div>
        </div>
      </div>

      {!lead.contacted && (
        <div className="mt-3">
          <button onClick={() => setExpanded(!expanded)}
            className="text-green-400 text-xs underline">
            {expanded ? 'Hide' : '+ Add call notes & mark contacted'}
          </button>
          {expanded && (
            <div className="mt-2 space-y-2">
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Call notes (e.g. interested, call back tomorrow)"
                className="input-field text-xs"
              />
              <button onClick={() => onMarkContacted(lead.id, notes)}
                className="w-full bg-green-700 text-white text-xs py-2 rounded-lg font-bold">
                ✓ Mark as Contacted
              </button>
            </div>
          )}
        </div>
      )}
      {lead.contacted && lead.notes && (
        <div className="mt-2 text-gray-400 text-xs italic">Notes: {lead.notes}</div>
      )}
    </div>
  );
}