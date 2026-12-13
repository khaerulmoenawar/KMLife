import { FormEvent, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  AtSign,
  Award,
  CheckCircle2,
  Cloud,
  CloudOff,
  Eye,
  EyeOff,
  FolderKanban,
  GitBranch,
  KeyRound,
  LogIn,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Trophy,
  UserPlus,
  X,
} from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { useAccountStore } from '@/store/useAccountStore';
import { useLifeStore } from '@/life/useLifeStore';
import { validatePasswordInput, validateUsernameInput } from '@/lib/accountAuth';

export function AccountModal() {
  const lang = useGameStore((s) => s.lang);
  const account = useAccountStore((s) => s.account);
  const modalOpen = useAccountStore((s) => s.modalOpen);
  const modalTab = useAccountStore((s) => s.modalTab);
  const isSubmitting = useAccountStore((s) => s.isSubmitting);
  const errorCode = useAccountStore((s) => s.errorCode);
  const errorMessage = useAccountStore((s) => s.errorMessage);
  const syncStatus = useAccountStore((s) => s.syncStatus);
  const lastSyncedAt = useAccountStore((s) => s.lastSyncedAt);
  const closeModal = useAccountStore((s) => s.closeModal);
  const setModalTab = useAccountStore((s) => s.setModalTab);
  const clearError = useAccountStore((s) => s.clearError);
  const register = useAccountStore((s) => s.register);
  const login = useAccountStore((s) => s.login);
  const promoteToCloud = useAccountStore((s) => s.promoteToCloud);
  const syncNow = useAccountStore((s) => s.syncNow);
  const signOut = useAccountStore((s) => s.signOut);

  const life = useLifeStore((s) => s.life);
  const activeSlotId = useLifeStore((s) => s.activeSlotId);
  const saveSlots = useLifeStore((s) => s.saveSlots);
  const allUnlockedStamps = useLifeStore((s) => s.allUnlockedStamps);
  const archivedLives = useLifeStore((s) => s.archivedLives);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [promotePassword, setPromotePassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (!modalOpen) return;
    setLocalError(null);
    setPromotePassword('');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, closeModal]);

  useEffect(() => {
    setLocalError(null);
    clearError();
  }, [modalTab, clearError]);

  if (!modalOpen || typeof document === 'undefined') return null;

  const safeSlots = saveSlots && typeof saveSlots === 'object' ? saveSlots : {};
  const safeStamps = Array.isArray(allUnlockedStamps) ? allUnlockedStamps : [];
  const safeArchived = Array.isArray(archivedLives) ? archivedLives : [];

  const filledSlotCount = ([1, 2, 3] as const).filter(
    (id) => Boolean(safeSlots[id]?.life) || (life !== null && activeSlotId === id)
  ).length;

  const displayedError = localError || errorMessage;
  const cleanPreviewUsername = username.trim().replace(/^@+/, '');
  const canQuickRegisterFromLogin =
    modalTab === 'login' &&
    (errorCode === 'ACCOUNT_NOT_FOUND' || errorCode === 'CLOUD_UNREACHABLE_LOGIN') &&
    validateUsernameInput(username).ok &&
    validatePasswordInput(password).ok;

  const hasEmailOrSpaceWarning =
    username.includes(' ') || (username.includes('@') && username.indexOf('@') > 0);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    if (modalTab === 'register') {
      const uRes = validateUsernameInput(username);
      if (!uRes.ok) {
        setLocalError(
          lang === 'id'
            ? 'Username harus 3–20 karakter tanpa spasi/email (huruf, angka, atau _). Contoh: khaerul_km'
            : 'Username must be 3–20 characters without spaces/email (letters, numbers, or _). Example: khaerul_km'
        );
        return;
      }
      const pRes = validatePasswordInput(password);
      if (!pRes.ok) {
        setLocalError(
          lang === 'id' ? 'Password minimal 6 karakter.' : 'Password must be at least 6 characters.'
        );
        return;
      }
      const ok = await register(username, password, lang);
      if (ok) {
        setUsername('');
        setPassword('');
      }
    } else {
      if (!username.trim() || !password) {
        setLocalError(
          lang === 'id' ? 'Masukkan username dan password.' : 'Please enter your username and password.'
        );
        return;
      }
      const ok = await login(username, password, lang);
      if (ok) {
        setUsername('');
        setPassword('');
      }
    }
  };

  const handleQuickRegister = async () => {
    setLocalError(null);
    const ok = await register(username, password, lang);
    if (ok) {
      setUsername('');
      setPassword('');
    }
  };

  const handlePromoteToCloud = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    const pRes = validatePasswordInput(promotePassword);
    if (!pRes.ok) {
      setLocalError(
        lang === 'id'
          ? 'Masukkan password akunmu (minimal 6 karakter).'
          : 'Enter your account password (at least 6 characters).'
      );
      return;
    }
    const ok = await promoteToCloud(promotePassword, lang);
    if (ok) {
      setPromotePassword('');
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#18181B]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={closeModal}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl border-[1.5px] border-[#E8E4DC] bg-white p-5 sm:p-6 shadow-2xl space-y-5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#F4F1EA] pb-3.5">
          <div>
            <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B6B]">
              {account
                ? lang === 'id'
                  ? 'AKUN ITSLIFE BY KM'
                  : 'ITSLIFE BY KM ACCOUNT'
                : lang === 'id'
                ? 'SINKRONISASI CLOUD · TANPA EMAIL'
                : 'CLOUD SYNC · NO EMAIL NEEDED'}
            </p>
            <h2
              id="account-modal-title"
              className="mt-0.5 font-display text-xl font-extrabold text-[#18181B]"
            >
              {account
                ? `@${account.username}`
                : modalTab === 'register'
                ? lang === 'id'
                  ? 'Buat Akun Baru'
                  : 'Create Account'
                : lang === 'id'
                ? 'Masuk ke Akunmu'
                : 'Log In to Your Account'}
            </h2>
          </div>
          <button
            id="btn-close-account-modal"
            type="button"
            onClick={closeModal}
            aria-label="Close"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#71717A] hover:bg-[#FAF8F5] hover:text-[#18181B]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* LOGGED-IN ACCOUNT VIEW */}
        {account ? (
          <div className="space-y-4">
            <div
              className={`rounded-2xl border-[1.5px] p-4 space-y-3 ${
                account.isLive
                  ? 'border-[#A7F3D0] bg-[#ECFDF5]/70'
                  : 'border-[#FDE68A] bg-[#FFFBEB]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white font-display text-base font-extrabold ${
                      account.isLive ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                    }`}
                  >
                    {account.username.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-base font-extrabold text-[#18181B]">
                      @{account.username}
                    </p>
                    <p
                      className={`flex items-center gap-1 font-mono text-[10px] font-bold ${
                        account.isLive ? 'text-[#047857]' : 'text-[#B45309]'
                      }`}
                    >
                      {syncStatus === 'syncing' ? (
                        <>
                          <RefreshCw className="h-3 w-3 animate-spin" />
                          {lang === 'id' ? 'Menyinkronkan…' : 'Syncing…'}
                        </>
                      ) : account.isLive ? (
                        <>
                          <Cloud className="h-3 w-3" />
                          {lang === 'id'
                            ? 'Cloud Synced · Bisa login di semua device'
                            : 'Cloud Synced · Works on all devices'}
                        </>
                      ) : (
                        <>
                          <CloudOff className="h-3 w-3" />
                          {lang === 'id'
                            ? 'Tersimpan Lokal (Belum ada di Cloud)'
                            : 'Local Only (Not in Cloud yet)'}
                        </>
                      )}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full bg-white border px-2.5 py-1 font-mono text-[10px] font-extrabold ${
                    account.isLive
                      ? 'border-[#A7F3D0] text-[#047857]'
                      : 'border-[#FDE68A] text-[#B45309]'
                  }`}
                >
                  {account.isLive ? 'CLOUD' : 'LOKAL'}
                </span>
              </div>

              {lastSyncedAt && (
                <p
                  className={`font-mono text-[10px] tabular-nums ${
                    account.isLive ? 'text-[#065F46]/80' : 'text-[#92400E]/80'
                  }`}
                >
                  {lang === 'id' ? 'Sinkronisasi terakhir: ' : 'Last synced: '}
                  {new Date(lastSyncedAt).toLocaleTimeString(lang === 'id' ? 'id-ID' : 'en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              )}
            </div>

            {/* 1-Click Cloud Promotion Form when an older account was created locally/offline */}
            {!account.isLive && (
              <form
                onSubmit={handlePromoteToCloud}
                className="rounded-2xl border-[1.5px] border-[#BFDBFE] bg-[#EFF6FF]/75 p-4 space-y-3"
                noValidate
              >
                <div className="space-y-1">
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#1D4ED8]">
                    {lang === 'id' ? 'AKTIFKAN AKSES LINTAS DEVICE' : 'ENABLE CROSS-DEVICE ACCESS'}
                  </p>
                  <p className="text-xs leading-relaxed text-[#1E3A8A]">
                    {lang === 'id'
                      ? `Akun @${account.username} masih tersimpan lokal di perangkat ini saja. Masukkan password akunmu sekali untuk mengunggahnya ke Cloud agar bisa diakses dari HP & laptop lain.`
                      : `@${account.username} is currently saved locally on this device only. Enter your password once to upload it to Cloud so you can log in on any device.`}
                  </p>
                </div>

                <div className="relative">
                  <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
                  <input
                    id="auth-promote-password-input"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder={lang === 'id' ? 'Password akunmu' : 'Your account password'}
                    value={promotePassword}
                    onChange={(e) => {
                      setPromotePassword(e.target.value);
                      if (localError) setLocalError(null);
                      if (errorMessage) clearError();
                    }}
                    className="min-h-[46px] w-full rounded-xl border-[1.5px] border-[#BFDBFE] bg-white py-2.5 pr-11 pl-10 text-sm font-semibold text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#3B82F6] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-1 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-[#71717A] hover:text-[#18181B]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {displayedError && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-3 py-2 text-xs font-bold text-[#BE123C]">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{displayedError}</span>
                  </div>
                )}

                <button
                  id="btn-promote-to-cloud"
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#3B82F6] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#2563EB] disabled:opacity-50"
                >
                  <Cloud className="h-4 w-4" />
                  {isSubmitting
                    ? lang === 'id'
                      ? 'Mengunggah ke Cloud…'
                      : 'Uploading to Cloud…'
                    : lang === 'id'
                    ? 'Unggah & Aktifkan Cloud Sync'
                    : 'Upload & Enable Cloud Sync'}
                </button>
              </form>
            )}

            {/* Synced Progress Summary */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3">
                <FolderKanban className="mx-auto h-4 w-4 text-[#3B82F6]" />
                <p className="mt-1 font-mono text-sm font-extrabold text-[#18181B] tabular-nums">
                  {filledSlotCount}/3
                </p>
                <p className="font-mono text-[9px] font-bold uppercase text-[#71717A]">
                  {lang === 'id' ? 'Slot Hidup' : 'Save Slots'}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3">
                <Award className="mx-auto h-4 w-4 text-[#F59E0B]" />
                <p className="mt-1 font-mono text-sm font-extrabold text-[#18181B] tabular-nums">
                  {safeStamps.length}/32
                </p>
                <p className="font-mono text-[9px] font-bold uppercase text-[#71717A]">
                  {lang === 'id' ? 'Stempel' : 'Stamps'}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3">
                <GitBranch className="mx-auto h-4 w-4 text-[#8B5CF6]" />
                <p className="mt-1 font-mono text-sm font-extrabold text-[#18181B] tabular-nums">
                  {safeArchived.length}
                </p>
                <p className="font-mono text-[9px] font-bold uppercase text-[#71717A]">
                  {lang === 'id' ? 'Arsip Dinasti' : 'Dynasty'}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              {account.isLive && (
                <button
                  id="btn-account-sync-now"
                  type="button"
                  disabled={syncStatus === 'syncing'}
                  onClick={() => void syncNow(true)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#18181B] px-4 py-3 text-xs font-extrabold text-white transition hover:bg-[#27272A] disabled:opacity-50"
                >
                  <RefreshCw className={`h-4 w-4 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                  {lang === 'id' ? 'Sinkronkan Cloud Sekarang' : 'Sync Cloud Save Now'}
                </button>
              )}

              <button
                id="btn-account-signout"
                type="button"
                onClick={() => void signOut(lang)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-[1.5px] border-[#FECDD3] bg-[#FFF1F2] px-4 py-3 text-xs font-extrabold text-[#BE123C] transition hover:bg-[#FFE4E6]"
              >
                <LogOut className="h-4 w-4" />
                {lang === 'id' ? 'Keluar ke Mode Tamu' : 'Sign Out to Guest Mode'}
              </button>
            </div>
          </div>
        ) : (
          /* GUEST LOGIN / REGISTER FORM */
          <div className="space-y-4">
            {/* Segmented Tabs: Masuk (Login) | Buat Akun (Register) */}
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-1">
              {(
                [
                  { id: 'login' as const, icon: LogIn, idL: 'Masuk', enL: 'Log In' },
                  { id: 'register' as const, icon: UserPlus, idL: 'Buat Akun', enL: 'Create Account' },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = modalTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`tab-auth-${tab.id}`}
                    type="button"
                    onClick={() => setModalTab(tab.id)}
                    className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold transition ${
                      active
                        ? 'bg-[#18181B] text-white shadow-2xs'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {lang === 'id' ? tab.idL : tab.enL}
                  </button>
                );
              })}
            </div>

            {/* Guest-to-Account Linking Assurance Banner */}
            {modalTab === 'register' && (filledSlotCount > 0 || safeStamps.length > 0) && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/80 p-3 text-xs text-[#065F46]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>
                  {lang === 'id'
                    ? `Progres Mode Tamu (${filledSlotCount} slot hidup, ${safeStamps.length} stempel) akan otomatis tertaut ke akun barumu tanpa hilang.`
                    : `Your Guest progress (${filledSlotCount} save slots, ${safeStamps.length} stamps) will automatically link to your new account with zero loss.`}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <div>
                <label
                  htmlFor="auth-username-input"
                  className="mb-1 block text-xs font-bold text-[#18181B]"
                >
                  {lang === 'id' ? 'Username' : 'Username'}
                </label>
                <div className="relative">
                  <AtSign className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
                  <input
                    id="auth-username-input"
                    type="text"
                    autoComplete="username"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    maxLength={20}
                    placeholder="khaerul_km"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (localError) setLocalError(null);
                      if (errorMessage) clearError();
                    }}
                    className="min-h-[48px] w-full rounded-2xl border-[1.5px] border-[#E8E4DC] bg-[#FAF8F5] py-2.5 pr-3.5 pl-10 text-sm font-semibold text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
                  />
                </div>
                <p
                  className={`mt-1 text-[11px] ${
                    hasEmailOrSpaceWarning ? 'font-bold text-[#D97706]' : 'text-[#71717A]'
                  }`}
                >
                  {hasEmailOrSpaceWarning
                    ? lang === 'id'
                      ? 'Tidak perlu pakai email atau spasi — cukup username pendek seperti khaerul_km.'
                      : 'No email or spaces needed — just a short handle like khaerul_km.'
                    : lang === 'id'
                    ? '3–20 karakter: huruf, angka, atau garis bawah (_).'
                    : '3–20 characters: letters, numbers, or underscore (_).'}
                </p>
              </div>

              <div>
                <label
                  htmlFor="auth-password-input"
                  className="mb-1 block text-xs font-bold text-[#18181B]"
                >
                  {lang === 'id' ? 'Password' : 'Password'}
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
                  <input
                    id="auth-password-input"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={modalTab === 'register' ? 'new-password' : 'current-password'}
                    maxLength={128}
                    placeholder={lang === 'id' ? 'Minimal 6 karakter' : 'At least 6 characters'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (localError) setLocalError(null);
                      if (errorMessage) clearError();
                    }}
                    className="min-h-[48px] w-full rounded-2xl border-[1.5px] border-[#E8E4DC] bg-[#FAF8F5] py-2.5 pr-12 pl-10 text-sm font-semibold text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
                  />
                  <button
                    id="btn-toggle-password-visibility"
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-1 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl text-[#71717A] hover:text-[#18181B]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {displayedError && (
                <div
                  id="auth-error-banner"
                  role="alert"
                  className="space-y-2.5 rounded-2xl border border-[#FECDD3] bg-[#FFF1F2] px-3.5 py-3 text-xs font-bold text-[#BE123C]"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{displayedError}</span>
                  </div>

                  {canQuickRegisterFromLogin && (
                    <button
                      id="btn-quick-register-from-login"
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => void handleQuickRegister()}
                      className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#18181B] px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-[#27272A]"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'id'
                          ? `Buat Akun "@${cleanPreviewUsername}" Sekarang →`
                          : `Create "@${cleanPreviewUsername}" Account Now →`}
                      </span>
                    </button>
                  )}

                  {modalTab === 'register' && errorCode === 'USERNAME_TAKEN' && (
                    <button
                      type="button"
                      onClick={() => setModalTab('login')}
                      className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#FECDD3] bg-white px-3 py-1.5 text-xs font-extrabold text-[#18181B]"
                    >
                      <LogIn className="h-3.5 w-3.5" />
                      <span>{lang === 'id' ? 'Pindah ke Tab Masuk →' : 'Switch to Log In →'}</span>
                    </button>
                  )}
                </div>
              )}

              <button
                id="btn-auth-submit"
                type="submit"
                disabled={isSubmitting}
                className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B6B] px-5 py-3 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#E11D48] disabled:opacity-50"
              >
                {isSubmitting
                  ? lang === 'id'
                    ? 'Memproses…'
                    : 'Processing…'
                  : modalTab === 'register'
                  ? lang === 'id'
                    ? 'Buat Akun & Sinkronkan'
                    : 'Create Account & Sync'
                  : lang === 'id'
                  ? 'Masuk ke Akun'
                  : 'Log In'}
              </button>
            </form>

            {/* Account Perks Summary */}
            <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3.5 space-y-2">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#52525B]">
                {lang === 'id' ? 'KEUNTUNGAN AKUN @USERNAME' : '@USERNAME ACCOUNT PERKS'}
              </p>
              <ul className="space-y-1.5 text-[11px] text-[#52525B]">
                <li className="flex items-center gap-2">
                  <Cloud className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
                  <span>
                    {lang === 'id'
                      ? 'Cloud Save otomatis 3 slot hidup lintas browser & HP'
                      : 'Automatic 3-slot Cloud Save across browser & phone'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Trophy className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                  <span>
                    {lang === 'id'
                      ? 'Badge @username terverifikasi di Papan Skor Harian Global'
                      : 'Verified @username badge on the Global Daily Leaderboard'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                  <span>
                    {lang === 'id'
                      ? 'Cadangan permanen Pohon Dinasti & 32 koleksi stempel'
                      : 'Permanent cloud backup for Dynasty Tree & 32 stamps'}
                  </span>
                </li>
              </ul>
            </div>

            <button
              id="btn-modal-continue-guest"
              type="button"
              onClick={closeModal}
              className="min-h-[44px] w-full rounded-xl py-2 text-xs font-bold text-[#71717A] hover:bg-[#FAF8F5] hover:text-[#18181B]"
            >
              {lang === 'id' ? 'Lanjut Main Tanpa Login (Mode Tamu)' : 'Continue Without Login (Guest Mode)'}
            </button>
          </div>
        )}
      </motion.div>
    </div>,
    document.body
  );
}
