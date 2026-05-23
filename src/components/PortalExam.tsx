import React, { useState } from 'react';
import { BookOpen, Clock, FileText, Lock, ArrowLeft, Play, ShieldAlert, LogOut, CheckSquare } from 'lucide-react';
import { EXAM_SUBJECTS, GENERAL_INSTRUCTIONS } from '../data';
import { Student, ExamSubject } from '../types';

interface PortalExamProps {
  student: Student;
  onLogout: () => void;
  onStartExam: (subject: ExamSubject) => void;
}

export default function PortalExam({ student, onLogout, onStartExam }: PortalExamProps) {
  const [selectedSubject, setSelectedSubject] = useState<ExamSubject | null>(null);
  const [tokenInput, setTokenInput] = useState('');
  const [tokenError, setTokenError] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);

  const handleSelectSubject = (subject: ExamSubject) => {
    setSelectedSubject(subject);
    setTokenInput('');
    setTokenError('');
    setAgreedTerms(false);
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubject) return;

    if (!agreedTerms) {
      setTokenError('Anda harus menyetujui Pakta Integritas sebelum memulai ujian.');
      return;
    }

    if (tokenInput.trim().toUpperCase() !== selectedSubject.requiredToken) {
      setTokenError(`Token salah. Silakan coba masukkan "${selectedSubject.requiredToken}" (sensitive case).`);
      return;
    }

    setTokenError('');
    onStartExam(selectedSubject);
  };

  return (
    <div className="bg-[#f7f9fb] min-h-screen text-[#191c1e] font-sans flex flex-col">
      {/* Top Header Panel */}
      <header className="bg-[#00288e] text-white py-4 px-6 shadow-md border-b border-blue-900 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center font-bold text-lg border border-white/20">
              {student.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-bold text-sm md:text-base tracking-wide flex items-center gap-2">
                {student.name}
                <span className="text-xs bg-green-500 text-white font-mono px-2 py-0.5 rounded-full uppercase">
                  Siswa Aktif
                </span>
              </h2>
              <p className="text-[11px] md:text-xs text-blue-200">
                NISN: {student.nisn} • Kelas: {student.schoolClass}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="text-right text-xs hidden md:block">
              <span className="text-blue-100 block">Sistem Server</span>
              <span className="font-mono text-green-300 font-bold">● ONLINE • CBT CLOUD</span>
            </div>
            <button
              onClick={onLogout}
              className="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Keluar Portal
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-6 flex flex-col gap-6">
        {!selectedSubject ? (
          /* SUBJECT LIST SELECTION SCREEN */
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
              <h1 className="text-xl md:text-2xl font-extrabold text-[#00288e]">
                Daftar Ujian Aktif Hari Ini
              </h1>
              <p className="text-xs md:text-sm text-gray-500 mt-1">
                Silakan pilih salah satu mata ujian di bawah ini untuk memulai simulasi pengujian objektif.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EXAM_SUBJECTS.map((sub) => {
                let badgeBg = 'bg-blue-100 text-[#00288e]';
                if (sub.category.includes('UTBK')) {
                  badgeBg = 'bg-purple-100 text-purple-700';
                } else if (sub.category.includes('ENGLISH')) {
                  badgeBg = 'bg-amber-100 text-amber-800';
                }

                return (
                  <div
                    key={sub.id}
                    className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md hover:border-gray-300 transition-all group"
                  >
                    <div className="p-5 md:p-6 space-y-4">
                      <div className="flex justify-between items-start">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${badgeBg}`}>
                          {sub.category}
                        </span>
                        <div className="text-xs font-mono text-gray-400 font-semibold bg-[#f7f9fb] px-2 py-0.5 rounded border border-gray-100">
                          Token: {sub.requiredToken}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-base md:text-lg text-gray-900 group-hover:text-[#00288e] transition-colors leading-snug">
                          {sub.title}
                        </h3>
                        <p className="text-xs text-[#444653] mt-2 line-clamp-3 leading-relaxed">
                          {sub.description}
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#f7f9fb] px-5 py-4 border-t border-gray-100 flex items-center justify-between gap-2 text-xs">
                      <div className="flex flex-col gap-1 text-[#757684]">
                        <span className="flex items-center gap-1">
                          <FileText className="w-4 h-4 text-[#00288e]" />
                          {sub.questions.length} Soal Pilihan Ganda
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-green-600" />
                          {sub.durationMinutes} Menit Penilaian
                        </span>
                      </div>
                      <button
                        onClick={() => handleSelectSubject(sub)}
                        className="px-4 py-2 bg-[#00288e] text-white hover:bg-[#1e40af] font-bold rounded-lg shadow-sm transition-colors cursor-pointer flex items-center gap-1"
                      >
                        Ikut Ujian
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* General CBT Dashboard Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 md:p-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="space-y-1">
                <h4 className="font-bold text-sm md:text-base text-blue-900 flex items-center gap-1.5">
                  <ShieldAlert className="w-5 h-5 text-[#00288e] shrink-0" />
                  Butuh Bantuan Teknis Selama Simulasi Ujian?
                </h4>
                <p className="text-xs text-blue-700 leading-relaxed max-w-2xl">
                  Simulasi ini berjalan secara lokal menggunakan JavaScript terenskripsi. Jika halaman tidak responsif, pastikan tidak ada ad-blocker eksternal yang menghambat render skrip, atau klik segarkan tab browser Anda.
                </p>
              </div>
              <div className="bg-white/80 border border-blue-300 text-xs text-blue-800 px-3 py-2 rounded-lg font-mono">
                Browser: V8 Native CBT
              </div>
            </div>
          </div>
        ) : (
          /* INSTRUCTION & TOKEN ENTRANCE SCREEN */
          <div className="max-w-3xl mx-auto w-full space-y-6">
            <button
              onClick={() => setSelectedSubject(null)}
              className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#00288e] bg-white border border-gray-200 hover:border-gray-300 px-3 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali Ke Beranda Portal
            </button>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Header Box */}
              <div className="bg-slate-50 border-b border-gray-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-[#00288e] uppercase">
                    Petunjuk & Verifikasi Token
                  </span>
                  <h2 className="text-xl font-extrabold text-gray-900 mt-1">
                    {selectedSubject.title}
                  </h2>
                </div>
                <div className="flex gap-4 text-xs font-semibold text-gray-500 bg-white border border-gray-200 p-2.5 rounded-lg shadow-xs shrink-0 font-mono">
                  <div>
                    <span className="block text-gray-400 text-[10px]">WAKTU</span>
                    <span className="text-[#00288e]">{selectedSubject.durationMinutes} Menit</span>
                  </div>
                  <div className="border-l border-gray-200 pl-3">
                    <span className="block text-gray-400 text-[10px]">SOAL</span>
                    <span className="text-green-600">{selectedSubject.questions.length} Multi Choice</span>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                {/* Guidelines Checklist */}
                <div>
                  <h3 className="font-bold text-sm text-gray-900 mb-3 uppercase tracking-wider">
                    Petunjuk Umum Peserta Ujian:
                  </h3>
                  <div className="space-y-4">
                    {GENERAL_INSTRUCTIONS.map((instr, idx) => (
                      <div key={idx} className="flex gap-3 items-start bg-[#f7f9fb] p-3 rounded-lg border border-gray-100">
                        <div className="w-5 h-5 rounded-full bg-blue-100 text-[#00288e] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          {idx + 1}
                        </div>
                        <div className="text-xs">
                          <h4 className="font-bold text-gray-900">{instr.title}</h4>
                          <p className="text-[#444653] mt-1 leading-relaxed">{instr.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleStart} className="border-t border-gray-100 pt-6 space-y-4">
                  {tokenError && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-lg text-xs border border-red-100 leading-snug">
                      <strong>Validasi Gagal: </strong> {tokenError}
                    </div>
                  )}

                  {/* Agreed to terms checkbox */}
                  <div className="flex items-start gap-2.5 bg-yellow-50 border border-yellow-200/50 p-4 rounded-lg">
                    <input
                      id="agree"
                      type="checkbox"
                      checked={agreedTerms}
                      onChange={(e) => setAgreedTerms(e.target.checked)}
                      className="w-4.5 h-4.5 text-[#00288e] border-gray-300 rounded focus:ring-[#00288e] mt-0.5 cursor-pointer"
                    />
                    <label htmlFor="agree" className="text-xs text-yellow-800 font-medium leading-relaxed select-none cursor-pointer">
                      <strong>Pakta Integritas:</strong> Saya bersedia menjunjung tinggi kejujuran akademik. Saya berjanji tidak akan menyontek, mencari jawaban di internet, atau mendapatkan bantuan dari orang lain selama pengerjaan simulasi ini berlangsung.
                    </label>
                  </div>

                  {/* Token entrance row */}
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="w-full md:w-1/2">
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                        Masukkan Token Ujian
                      </label>
                      <div className="relative rounded-lg shadow-sm">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                          <Lock className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          value={tokenInput}
                          onChange={(e) => setTokenInput(e.target.value)}
                          placeholder="Contoh: LIT2026"
                          className="block w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm font-semibold tracking-widest text-[#191c1e] placeholder-gray-400 focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] outline-none uppercase transition-colors"
                        />
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1 items-center">
                        <span className="text-[10px] text-gray-500 font-medium">Bocoran Token:</span>
                        <button
                          type="button"
                          onClick={() => setTokenInput(selectedSubject.requiredToken)}
                          className="text-[10px] font-mono font-bold text-[#00288e] hover:underline cursor-pointer bg-blue-50 hover:bg-blue-100 border border-blue-200 px-1.5 py-0.5 rounded transition-colors"
                        >
                          {selectedSubject.requiredToken}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full md:w-auto px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer text-sm"
                    >
                      <Play className="w-4.5 h-4.5" />
                      Mulai Ujian Sekarang
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
