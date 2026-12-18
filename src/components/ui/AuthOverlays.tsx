import React, { useState } from 'react';
import { ArrowLeft, Compass, Lock, LogIn, Sparkles, UserPlus } from 'lucide-react';
import { museum, useMuseum } from '../../state/museumStore';
import { soundManager } from '../../utils/sound';
import { api } from '../../utils/api';

export const AuthOverlays: React.FC = () => {
  const viewState = useMuseum((s) => s.viewState);
  const authGuardOpen = useMuseum((s) => s.authGuardOpen);
  const actionNotice = useMuseum((s) => s.actionNotice);

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleExplore = () => {
    soundManager.playInteractChime();
    museum.setViewState('main');
  };

  const handleGoLogin = () => {
    soundManager.playUiClick();
    setError('');
    setMode('login');
    museum.setViewState('login');
  };

  const handleSubmitLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identity.trim() || !password.trim() || (mode === 'register' && !name.trim())) {
      setError(
        mode === 'register'
          ? 'Mohon isi nama, email, dan kata sandi (minimal 6 karakter).'
          : 'Mohon isi email dan kata sandi.'
      );
      return;
    }

    setLoading(true);
    setError('');
    try {
      const result =
        mode === 'register'
          ? await api.register(name.trim(), identity.trim(), password)
          : await api.login(identity.trim(), password);

      soundManager.playInteractChime();
      museum.login(result.user.name, result.token);
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal terhubung ke server backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {(viewState === 'landing' || viewState === 'login') && (
        <div
          className="stage-blur"
          role="dialog"
          aria-modal="true"
          aria-label={viewState === 'landing' ? 'Selamat datang di CultureVerse' : 'Login CultureVerse'}
        >
          {viewState === 'landing' ? (
            <div className="landing-hero">
              <div className="landing-hero__eyebrow">
                <Sparkles size={14} /> Future Heritage &amp; UMKM 3D Museum
              </div>
              <h1 className="landing-hero__title">
                Selamat Datang di <span>CultureVerse</span>
              </h1>
              <p className="landing-hero__sub">
                Jelajahi kekayaan budaya dan produk unggulan UMKM Nusantara dalam ruang pameran 3D interaktif.
              </p>
              <div className="landing-hero__actions">
                <button type="button" className="btn-gold landing-btn" onClick={handleExplore}>
                  <Compass size={17} />
                  Jelajahi Sekarang
                </button>
                <button type="button" className="btn-outline-glass landing-btn" onClick={handleGoLogin}>
                  <LogIn size={17} />
                  Login
                </button>
              </div>
            </div>
          ) : (
            <form className="login-card glass" onSubmit={handleSubmitLogin}>
              <button
                type="button"
                className="login-card__back"
                onClick={() => {
                  soundManager.playUiClick();
                  setError('');
                  museum.goBackFromLogin();
                }}
              >
                <ArrowLeft size={15} />
                Kembali
              </button>
              <div className="login-card__head">
                <div className="login-card__icon">
                  {mode === 'register' ? <UserPlus size={20} /> : <LogIn size={20} />}
                </div>
                <h2>{mode === 'register' ? 'Daftar Akun CultureVerse' : 'Masuk ke CultureVerse'}</h2>
                <p>
                  {mode === 'register'
                    ? 'Buat akun baru untuk menyimpan keranjang dan pesanan UMKM.'
                    : 'Login untuk menggunakan keranjang dan membeli produk UMKM Nusantara.'}
                </p>
              </div>

              {mode === 'register' && (
                <label className="field">
                  <span>Nama Lengkap</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="contoh: Budi Santoso"
                    autoFocus
                  />
                </label>
              )}

              <label className="field">
                <span>Email</span>
                <input
                  type="email"
                  value={identity}
                  onChange={(e) => setIdentity(e.target.value)}
                  placeholder="contoh: admin@cultureverse.id"
                  autoFocus={mode === 'login'}
                />
              </label>

              <label className="field">
                <span>Kata Sandi</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </label>

              {error && <div className="login-card__err">{error}</div>}

              <button type="submit" className="btn-gold" style={{ width: '100%', marginTop: 6 }} disabled={loading}>
                {mode === 'register' ? <UserPlus size={16} /> : <LogIn size={16} />}
                {loading ? 'Memproses...' : mode === 'register' ? 'Daftar' : 'Login'}
              </button>
              <button
                type="button"
                className="chip-btn"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  setError('');
                  setMode(mode === 'login' ? 'register' : 'login');
                }}
              >
                {mode === 'login' ? 'Belum punya akun? Daftar di sini' : 'Sudah punya akun? Login'}
              </button>
              <button
                type="button"
                className="chip-btn"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={handleExplore}
              >
                Jelajahi sebagai Tamu
              </button>
            </form>
          )}
        </div>
      )}

      {authGuardOpen && (
        <div
          className="modal-bg auth-guard-bg"
          role="dialog"
          aria-modal="true"
          aria-label="Peringatan belum login"
          onClick={() => museum.closeAuthGuard()}
        >
          <div className="auth-guard-card glass" onClick={(e) => e.stopPropagation()}>
            <div className="auth-guard-card__icon">
              <Lock size={22} />
            </div>
            <h3>Anda belum login</h3>
            <p>Silakan login terlebih dahulu untuk mengakses keranjang atau membeli produk UMKM.</p>
            <div className="auth-guard-card__actions">
              <button
                type="button"
                className="btn-gold"
                onClick={() => {
                  soundManager.playUiClick();
                  museum.setViewState('login');
                }}
              >
                <LogIn size={16} />
                Login
              </button>
              <button
                type="button"
                className="chip-btn"
                onClick={() => {
                  soundManager.playUiClick();
                  museum.closeAuthGuard();
                }}
              >
                Nanti Saja
              </button>
            </div>
          </div>
        </div>
      )}

      {actionNotice && viewState === 'main' && (
        <div className="action-notice glass" role="status" aria-live="polite">
          {actionNotice}
        </div>
      )}
    </>
  );
};
