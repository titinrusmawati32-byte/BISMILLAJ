import React, { useState } from 'react';
import { School, User, Lock, Eye, EyeOff, HelpCircle, ArrowRight } from 'lucide-react';
import { DEMO_STUDENTS } from '../data';
import { Student } from '../types';

interface LoginScreenProps {
  onLoginSuccess: (student: Student) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [nisn, setNisn] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [showLupaDialog, setShowLupaDialog] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nisn.trim()) {
      setError('Mohon masukkan NISN Anda.');
      return;
    }
    if (!password.trim()) {
      setError('Mohon masukkan Password Anda.');
      return;
    }

    // Match with DEMO_STUDENTS or allow any 10-digit NISN for testing
    const found = DEMO_STUDENTS.find(s => s.nisn === nisn.trim());
    if (found) {
      setError('');
      onLoginSuccess(found);
    } else if (nisn.trim().length === 10) {
      // If it's a random 10-digit NISN, register as general student for dynamic testing
      const newStudent: Student = {
        nisn: nisn.trim(),
        name: 'Siswa Mandiri CBT',
        schoolClass: 'XII MIPA Umum'
      };
      setError('');
      onLoginSuccess(newStudent);
    } else {
      setError('NISN tidak terdaftar atau password salah. Coba gunakan akun demo di bawah.');
    }
  };

  const fillDemoAccount = (student: Student) => {
    setNisn(student.nisn);
    setPassword('********');
    setError('');
  };

  return (
    <div className="bg-[#f7f9fb] text-[#191c1e] min-h-screen flex flex-col items-center justify-center font-sans antialiased p-4">
      {/* Main Login Card */}
      <main className="w-full max-w-[440px] bg-white rounded-xl shadow-lg border border-[#c4c5d5]/30 overflow-hidden relative">
        {/* Top Accent Strip */}
        <div className="h-2 w-full bg-[#00288e]"></div>

        <div className="p-8 sm:p-10">
          {/* Branding Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-[#1e40af]/10 text-[#00288e] rounded-full flex items-center justify-center mb-4 shadow-sm transition-transform hover:scale-105">
              <School className="w-8 h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#00288e] text-center tracking-tight font-sans">
              EduTest CBT
            </h1>
            <p className="text-sm sm:text-base text-[#444653] font-medium mt-1 text-center">
              Login ke Portal Siswa
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-700 p-3 rounded-lg text-xs leading-5 border border-red-100 flex items-start gap-2">
                <span className="font-bold">Error:</span>
                <span>{error}</span>
              </div>
            )}

            {/* NISN Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="nisn">
                NISN
              </label>
              <div className="relative rounded-lg shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  id="nisn"
                  name="nisn"
                  type="text"
                  value={nisn}
                  onChange={(e) => setNisn(e.target.value)}
                  placeholder="Masukkan NISN Anda"
                  className="block w-full rounded-lg border border-gray-300 bg-[#f7f9fb] py-3 pl-10 pr-3 text-sm text-[#191c1e] placeholder-gray-400 focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] outline-none transition-colors"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="password">
                Password
              </label>
              <div className="relative rounded-lg shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="block w-full rounded-lg border border-gray-300 bg-[#f7f9fb] py-3 pl-10 pr-10 text-sm text-[#191c1e] placeholder-gray-400 focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-[#191c1e] focus:outline-none transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-sm font-bold text-white bg-[#00288e] hover:bg-[#1e40af] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00288e] active:scale-[0.99] transition-transform duration-100 cursor-pointer"
              >
                Masuk
              </button>
            </div>
          </form>

          {/* Support / Help Links */}
          <div className="mt-8 text-center flex flex-col items-center space-y-2">
            <button
              onClick={() => setShowLupaDialog(true)}
              className="text-xs sm:text-sm font-bold text-[#00288e] hover:text-[#3755c3] transition-colors flex items-center justify-center cursor-pointer gap-1"
            >
              <HelpCircle className="w-4 h-4 text-[#00288e]" />
              Lupa Password?
            </button>
            <p className="text-xs text-[#444653] font-medium max-w-xs leading-relaxed">
              Hubungi proktor ujian jika Anda mengalami kendala.
            </p>
          </div>
        </div>

        {/* Bottom Decorative Footer */}
        <div className="bg-[#f2f4f6] py-4 px-6 border-t border-[#c4c5d5]/30 text-center">
          <p className="text-xs font-semibold text-[#757684]">
            Sistem Ujian Berbasis Komputer © 2024
          </p>
        </div>
      </main>

      {/* Demo Account Quick-Selection Helper Bar */}
      <div className="w-full max-w-[440px] mt-6 bg-[#eceef0] border border-gray-300 rounded-xl p-4 shadow-sm">
        <h3 className="text-xs font-bold text-[#191c1e] mb-2 uppercase tracking-wide flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Akun Demo Simulasi Ujian (Pilih Cepat)
        </h3>
        <p className="text-[11px] text-[#444653] mb-3">
          Klik nama siswa di bawah ini untuk mengisi kredensial NISN secara otomatis untuk login cepat.
        </p>
        <div className="space-y-2">
          {DEMO_STUDENTS.map((student) => (
            <button
              key={student.nisn}
              type="button"
              onClick={() => fillDemoAccount(student)}
              className="w-full text-left bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg p-2.5 flex items-center justify-between text-xs transition-colors group cursor-pointer"
            >
              <div>
                <span className="font-bold text-gray-800">{student.name}</span>
                <span className="block text-[10px] text-gray-500 font-mono">
                  NISN: {student.nisn} • {student.schoolClass}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#00288e] transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Dialog for Lupa Password */}
      {showLupaDialog && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-xl border border-gray-200 max-w-sm w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-[#00288e] text-white p-4 font-bold flex justify-between items-center text-sm">
              <span>Bantuan Login & Lupa Password</span>
              <button 
                onClick={() => setShowLupaDialog(false)} 
                className="hover:text-gray-200 focus:outline-none text-base cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-5 text-xs text-[#191c1e] space-y-3 leading-relaxed">
              <p>
                Bagi siswa yang lupa password atau nomor NISN, harap memperhatikan prosedur berikut:
              </p>
              <ol className="list-decimal pl-4 space-y-2">
                <li>Silakan temui <strong>Proktor atau Teknisi Ujian</strong> di laboratorium komputer sekolah Anda.</li>
                <li>Tunjukkan kartu tanda pengenal siswa yang sah (Kartu Pelajar).</li>
                <li>Proktor akan mereset password akun Anda melalui konsol Admin Pusat EduTest CBT.</li>
                <li>Password default setelah reset adalah tanggal lahir Anda (format: DDMMYYYY).</li>
              </ol>
              <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowLupaDialog(false)}
                  className="bg-[#00288e] hover:bg-blue-800 text-white px-4 py-2 rounded-lg font-semibold cursor-pointer transition-colors"
                >
                  Saya Mengerti
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
