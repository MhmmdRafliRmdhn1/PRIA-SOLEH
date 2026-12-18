import React, { useEffect, useState } from 'react';
import { BarChart3, MessageSquare, Send, Star, X } from 'lucide-react';
import { museum, useMuseum } from '../../state/museumStore';
import { api } from '../../utils/api';
import { soundManager } from '../../utils/sound';

interface CommentItem {
  id: number;
  author_name: string;
  message: string;
  rating: number | null;
  created_at: string;
}

export const GuestbookModal: React.FC = () => {
  const open = useMuseum((s) => s.guestbookOpen);
  const userName = useMuseum((s) => s.userName);

  const [comments, setComments] = useState<CommentItem[]>([]);
  const [totalVisits, setTotalVisits] = useState(0);
  const [topTargets, setTopTargets] = useState<Array<{ event_type: string; target_id: string; views: number }>>([]);
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setAuthor(userName || '');
    api
      .getComments()
      .then((res) => setComments(res.comments))
      .catch(() => undefined);
    api
      .getAnalyticsSummary()
      .then((res) => {
        setTotalVisits(res.total_visits);
        setTopTargets(res.top_targets);
      })
      .catch(() => undefined);
  }, [open, userName]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalAuthor = (userName || author).trim();
    if (!finalAuthor || !message.trim()) {
      setError('Mohon isi nama dan pesan Anda.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await api.postComment(finalAuthor, message.trim(), rating);
      soundManager.playInteractChime();
      setComments((prev) => [res.comment, ...prev]);
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengirim pesan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-bg"
      role="dialog"
      aria-modal="true"
      aria-label="Buku Tamu dan Statistik Live"
      onClick={() => museum.closeGuestbook()}
    >
      <div
        className="modal glass"
        style={{ maxWidth: 640, width: '92vw', maxHeight: '85vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
            <MessageSquare size={18} color="#a8760b" />
            Buku Tamu &amp; Statistik Live
          </h3>
          <button
            type="button"
            className="icon-btn"
            onClick={() => museum.closeGuestbook()}
            aria-label="Tutup Buku Tamu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Statistik Live */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 10,
            marginBottom: 16
          }}
        >
          <div className="helpbox" style={{ padding: '10px 14px' }}>
            <div style={{ fontSize: 12, opacity: 0.7, display: 'flex', alignItems: 'center', gap: 6 }}>
              <BarChart3 size={14} color="#a8760b" /> Total Kunjungan
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#8f6200', marginTop: 2 }}>{totalVisits}</div>
          </div>
          <div className="helpbox" style={{ padding: '10px 14px' }}>
            <div style={{ fontSize: 12, opacity: 0.7 }}>Populer Saat Ini</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>
              {topTargets.length > 0
                ? topTargets
                    .slice(0, 2)
                    .map((t) => `${t.target_id} (${t.views})`)
                    .join(' · ')
                : 'Belum ada data'}
            </div>
          </div>
        </div>

        {/* Form Buku Tamu */}
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
          {!userName && (
            <label className="field">
              <span>Nama Pengunjung</span>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Nama Anda"
              />
            </label>
          )}
          <label className="field">
            <span>Pesan / Kesan</span>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tulis kesan Anda menjelajahi CultureVerse..."
            />
          </label>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 12, marginRight: 4 }}>Rating:</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 2,
                    color: n <= rating ? '#d9a82a' : '#ccc'
                  }}
                  aria-label={`Rating ${n} bintang`}
                >
                  <Star size={16} fill={n <= rating ? '#d9a82a' : 'none'} />
                </button>
              ))}
            </div>
            <button type="submit" className="btn-gold" disabled={submitting}>
              <Send size={14} />
              {submitting ? 'Mengirim...' : 'Kirim Pesan'}
            </button>
          </div>
          {error && <div className="login-card__err">{error}</div>}
        </form>

        {/* Daftar Komentar */}
        <div style={{ display: 'grid', gap: 8 }}>
          {comments.length === 0 ? (
            <div style={{ fontSize: 13, opacity: 0.7, textAlign: 'center', padding: 12 }}>
              Belum ada pesan di buku tamu. Jadilah yang pertama!
            </div>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="helpbox" style={{ padding: '10px 14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <strong style={{ fontSize: 13 }}>{c.author_name}</strong>
                  {c.rating && (
                    <span style={{ fontSize: 12, color: '#a8760b', fontWeight: 600 }}>★ {c.rating}/5</span>
                  )}
                </div>
                <div style={{ fontSize: 13, opacity: 0.9 }}>{c.message}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
