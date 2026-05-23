import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, ChevronLeft, ChevronRight, Bookmark, BookmarkCheck, 
  HelpCircle, AlertTriangle, CheckSquare, CheckCircle2, User, HelpCircle as HelpIcon,
  BookOpen, Eye, EyeOff, Sparkles, Network, RefreshCw
} from 'lucide-react';
import { ExamSubject, AnswerState, Student } from '../types';

interface CBTWorkspaceProps {
  student: Student;
  subject: ExamSubject;
  onFinishExam: (answers: Record<number, AnswerState>, timeRemainingSeconds: number) => void;
}

export default function CBTWorkspace({ student, subject, onFinishExam }: CBTWorkspaceProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswerState>>(() => {
    // Initialize empty answers map for all questions in the subject
    const initial: Record<number, AnswerState> = {};
    subject.questions.forEach((q) => {
      initial[q.id] = { selectedOption: null, isDoubtful: false };
    });
    return initial;
  });

  // State for exam timer
  const [timeLeft, setTimeLeft] = useState(subject.durationMinutes * 60);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [textSize, setTextSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [autoSubmitted, setAutoSubmitted] = useState(false);

  // Reference to avoid closure issues in callbacks
  const answersRef = useRef(answers);
  answersRef.current = answers;

  // Timer Countdown Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time (MM:SS)
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleAutoSubmit = () => {
    setAutoSubmitted(true);
    // Submit immediately with current states
    setTimeout(() => {
      onFinishExam(answersRef.current, 0);
    }, 3000);
  };

  const currentQuestion = subject.questions[currentIdx];
  const totalQuestions = subject.questions.length;
  const currentAnswer = answers[currentQuestion.id] || { selectedOption: null, isDoubtful: false };

  // Select option handler
  const handleSelectOption = (optionKey: 'A' | 'B' | 'C' | 'D' | 'E') => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...prev[currentQuestion.id],
        selectedOption: optionKey
      }
    }));
  };

  // Toggle doubtful flag handler
  const handleToggleDoubtful = () => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...prev[currentQuestion.id],
        isDoubtful: !prev[currentQuestion.id].isDoubtful
      }
    }));
  };

  // Switch questions using index
  const goToQuestion = (index: number) => {
    if (index >= 0 && index < totalQuestions) {
      setCurrentIdx(index);
    }
  };

  // Calculate stats for overview
  const answersList = Object.values(answers) as AnswerState[];
  const totalAnswered = answersList.filter(a => a.selectedOption !== null).length;
  const totalDoubtful = answersList.filter(a => a.isDoubtful).length;
  const totalUnanswered = totalQuestions - totalAnswered;

  // Determine classes based on font size selection
  const getTextSizeClass = () => {
    switch (textSize) {
      case 'sm': return 'text-sm md:text-base leading-relaxed';
      case 'lg': return 'text-lg md:text-xl md:leading-loose leading-relaxed';
      case 'md':
      default:
        return 'text-base md:text-lg leading-relaxed';
    }
  };

  return (
    <div className="bg-[#f7f9fb] min-h-screen text-[#191c1e] font-sans flex flex-col selection:bg-blue-100 selection:text-blue-950">
      
      {/* 1. STICKY TOP HEADER */}
      <header className="bg-white border-b border-gray-200 shadow-xs sticky top-0 z-40 py-3.5 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Left panel: Logo and Exam title */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-9 h-9 rounded-lg bg-[#00288e] flex items-center justify-center text-white shrink-0 shadow-sm font-bold">
              CBT
            </div>
            <div>
              <h1 className="font-bold text-sm md:text-base text-gray-900 leading-tight">
                {subject.title}
              </h1>
              <span className="inline-flex items-center gap-1 text-[10px] text-green-700 font-bold bg-green-50 px-1.5 py-0.5 rounded border border-green-200 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                SESI AKTIF • DIPANTAU PROKTOR PUSAT
              </span>
            </div>
          </div>

          {/* Center panel: Countdown timer */}
          <div className={`px-5 py-2 rounded-lg flex items-center justify-center gap-2 border shadow-xs min-w-[180px] text-center transition-all ${
            timeLeft < 300 
              ? 'bg-red-50 border-red-200 text-red-600 font-extrabold animate-pulse' 
              : 'bg-[#f7f9fb] border-gray-200 text-[#00288e] font-bold'
          }`}>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-80 block select-none">
              SISA WAKTU:
            </span>
            <span className="font-mono text-base md:text-lg tracking-wider">
              {formatTime(timeLeft)}
            </span>
          </div>

          {/* Right panel: User credentials */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end border-t border-gray-100 md:border-0 pt-3 md:pt-0">
            <div className="text-right">
              <p className="font-bold text-xs text-gray-900">{student.name}</p>
              <p className="text-[10px] text-gray-500 font-mono">NISN: {student.nisn} • {student.schoolClass}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#1e40af]/15 text-[#00288e] flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
          </div>

        </div>
      </header>

      {/* 2. TWO-COLUMN WORKGRID */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: ACTIVE QUESTION CARD CONTAINER (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          
          {/* Font selection & Info action bar */}
          <div className="bg-white rounded-lg border border-gray-200 p-3 flex justify-between items-center shadow-xs text-xs">
            <div className="flex items-center gap-2 font-bold text-[#757684]">
              <span className="bg-[#f2f4f6] text-[#00288e] px-2 py-1 rounded font-mono text-xs">
                SOAL {currentIdx + 1} / {totalQuestions}
              </span>
              <span className="hidden sm:inline bg-blue-50 text-blue-700 px-2 py-1 rounded font-mono text-[10px]">
                ID No: {currentQuestion.id}
              </span>
            </div>

            {/* Font sizing panel */}
            <div className="flex items-center gap-2">
              <span className="text-gray-400 font-medium text-[10px] uppercase tracking-wide">Ukuran Teks:</span>
              <div className="inline-flex rounded-md shadow-xs bg-[#f2f4f6] p-0.5 border border-gray-200">
                <button
                  type="button"
                  onClick={() => setTextSize('sm')}
                  className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                    textSize === 'sm' ? 'bg-white text-[#00288e] shadow-xs' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Kecil (A-)
                </button>
                <button
                  type="button"
                  onClick={() => setTextSize('md')}
                  className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                    textSize === 'md' ? 'bg-white text-[#00288e] shadow-xs' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Sedang (A)
                </button>
                <button
                  type="button"
                  onClick={() => setTextSize('lg')}
                  className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                    textSize === 'lg' ? 'bg-white text-[#00288e] shadow-xs' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Besar (A+)
                </button>
              </div>
            </div>
          </div>

          {/* QUESTION TEXT AND OPTIONS COMPROMISE CARD */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 flex-1 flex flex-col justify-between min-h-[460px]">
            <div>
              {/* Question stem */}
              <div className={`${getTextSizeClass()} text-[#191c1e] font-sans whitespace-pre-wrap leading-relaxed select-text tracking-wide mb-8 border-b border-gray-100 pb-6`}>
                {currentQuestion.stem}
              </div>

              {/* Stacked Multiple-Choice options */}
              <div className="space-y-4">
                {currentQuestion.options.map((opt) => {
                  const isSelected = currentAnswer.selectedOption === opt.key;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => handleSelectOption(opt.key)}
                      type="button"
                      className={`w-full text-left rounded-lg border-2 p-4 flex items-start gap-4 transition-all duration-150 cursor-pointer group hover:scale-[1.005] select-none ${
                        isSelected
                          ? 'border-[#00288e] bg-blue-50/70 shadow-xs'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-slate-50'
                      }`}
                    >
                      {/* Round badge indicator */}
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 border transition-all ${
                        isSelected
                          ? 'bg-[#00288e] text-white border-[#00288e]'
                          : 'bg-white text-gray-500 border-gray-300 group-hover:border-gray-400 group-hover:text-gray-800'
                      }`}>
                        {opt.key}
                      </span>
                      {/* Option text content */}
                      <span className={`text-xs md:text-sm pt-1.5 font-medium leading-relaxed transition-all ${
                        isSelected ? 'text-[#00288e] font-bold' : 'text-gray-700'
                      }`}>
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Float Bottom Navigation panel inside the card */}
            <div className="border-t border-gray-100 pt-6 mt-8 flex flex-wrap gap-4 items-center justify-between">
              
              {/* Prev question */}
              <button
                type="button"
                onClick={() => goToQuestion(currentIdx - 1)}
                disabled={currentIdx === 0}
                className={`py-2.5 px-4 border rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  currentIdx === 0
                    ? 'border-gray-100 text-gray-300 bg-gray-50/50 cursor-not-allowed'
                    : 'border-gray-300 hover:bg-gray-50 text-[#191c1e]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                Sebelumnya
              </button>

              {/* Ragu-Ragu (Doubtful) checkbox option */}
              <button
                type="button"
                onClick={handleToggleDoubtful}
                className={`py-2.5 px-4 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer border ${
                  currentAnswer.isDoubtful
                    ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-500 shadow-xs'
                    : 'border-[#757684]/30 hover:border-amber-500/50 hover:bg-amber-50/50 text-[#757684] hover:text-amber-600'
                }`}
              >
                {currentAnswer.isDoubtful ? (
                  <BookmarkCheck className="w-4.5 h-4.5 animate-bounce" />
                ) : (
                  <Bookmark className="w-4.5 h-4.5" />
                )}
                Ragu - Ragu 
              </button>

              {/* Next Question or Submit trigger */}
              {currentIdx === totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="py-2.5 px-4.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-xs shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <CheckSquare className="w-4 h-4" />
                  Kumpulkan Ujian
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goToQuestion(currentIdx + 1)}
                  className="py-2.5 px-4 bg-[#00288e] hover:bg-[#1e40af] text-white font-bold rounded-lg text-xs shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  Selanjutnya
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}

            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: ASSESSMENT NAVIGATION PANEL (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Connectivity Status & General Board info */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 text-xs">
              <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px]">CBT Server Engine</span>
              <span className="flex items-center gap-1.5 font-bold text-green-600">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
                Secure (HTTPS)
              </span>
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
              <div className="bg-green-50 text-green-700 p-2 rounded border border-green-100">
                <span className="block font-bold text-base">{totalAnswered}</span>
                <span className="text-[10px] text-green-600 font-sans uppercase">Dijawab</span>
              </div>
              <div className="bg-amber-50 text-amber-700 p-2 rounded border border-amber-100">
                <span className="block font-bold text-base">{totalDoubtful}</span>
                <span className="text-[10px] text-amber-600 font-sans uppercase">Ragu-Ragu</span>
              </div>
              <div className="bg-slate-50 text-slate-700 p-2 rounded border border-slate-200">
                <span className="block font-bold text-base">{totalUnanswered}</span>
                <span className="text-[10px] text-slate-600 font-sans uppercase">Kosong</span>
              </div>
            </div>
          </div>

          {/* MULTI GRID QUESTION MAP WORKPLACE */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 md:p-5 flex-1 flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-xs font-extrabold text-[#191c1e] uppercase tracking-wider border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
                <Network className="w-4 h-4 text-[#00288e]" />
                Navigasi Lembar Jawaban
              </h2>

              {/* Number squares grid mapping */}
              <div className="grid grid-cols-5 gsm:grid-cols-5 md:grid-cols-5 gap-2.5 max-h-[320px] overflow-y-auto pr-1">
                {subject.questions.map((q, idx) => {
                  const state = answers[q.id];
                  const hasAnswer = state?.selectedOption !== null;
                  const isDoubtful = state?.isDoubtful;
                  const isActive = idx === currentIdx;

                  let cellClass = 'border-gray-300 text-gray-700 hover:bg-slate-50 hover:border-gray-400';
                  
                  if (isActive) {
                    // Thick Blue border
                    cellClass = 'border-[#00288e] bg-blue-100 text-[#00288e] border-2 scale-105 shadow-inner scale-105';
                  } else if (isDoubtful) {
                    // Amber background
                    cellClass = 'bg-amber-500 text-white border-amber-500 hover:bg-amber-600';
                  } else if (hasAnswer) {
                    // Green background
                    cellClass = 'bg-green-600 text-white border-green-600 hover:bg-green-700';
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => goToQuestion(idx)}
                      type="button"
                      className={`h-11 rounded-lg border text-xs font-extrabold flex flex-col justify-center items-center transition-all cursor-pointer select-none ${cellClass}`}
                    >
                      <span>{q.number}</span>
                      {hasAnswer && !isDoubtful && !isActive && (
                        <span className="text-[9px] font-mono block -mt-0.5 opacity-90">{state.selectedOption}</span>
                      )}
                      {isActive && hasAnswer && (
                        <span className="text-[9px] font-mono block -mt-0.5 font-extrabold text-[#00288e]">{state.selectedOption}</span>
                      )}
                      {isDoubtful && hasAnswer && !isActive && (
                        <span className="text-[9px] font-mono block -mt-0.5 opacity-90">{state.selectedOption}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Color Key Explanation Legend */}
              <div className="border-t border-gray-100 pt-4 mt-6 space-y-2">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Keterangan Warna:</h4>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-gray-600">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 bg-green-600 rounded"></span>
                    <span>Sudah Dijawab</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 bg-amber-500 rounded"></span>
                    <span>Ragu-Ragu</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 bg-white border border-gray-300 rounded"></span>
                    <span>Belum Dijawab</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 bg-blue-100 border-2 border-[#00288e] rounded"></span>
                    <span>Soal Aktif</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar bottom submission trigger */}
            <div className="border-t border-gray-100 pt-4 mt-4 text-center">
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="w-full py-3 bg-[#00288e] hover:bg-[#1e40af] text-white font-bold rounded-lg text-xs leading-none tracking-wide shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <CheckSquare className="w-4 h-4" />
                Kumpulkan Lembar Ujian
              </button>
            </div>

          </div>

        </div>

      </main>

      {/* 3. VERIFICATION DIALOG MODAL */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-[#00288e] text-white p-5 font-bold flex items-center gap-2.5">
              <ShieldAlert className="w-6 h-6 text-yellow-300" />
              <div>
                <h3 className="text-sm md:text-base leading-none">Konfirmasi Pengiriman Jawaban</h3>
                <p className="text-[10px] text-blue-100 font-medium font-sans mt-1">SIMPULAN BERKAS JAWABAN ANDA</p>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-gray-700 leading-relaxed font-medium">
                Apakah Anda yakin ingin menyelesaikan ujian <strong className="text-gray-900">"{subject.title}"</strong> sekarang? Tindakan ini akan menutup ujian, menghitung skor, dan tidak dapat dibatalkan.
              </p>

              {/* Mini statistic reports inside modal */}
              <div className="bg-[#f7f9fb] rounded-xl p-4 border border-gray-200 grid grid-cols-3 gap-4 text-center">
                <div className="border-r border-gray-200">
                  <span className="text-green-600 font-extrabold text-lg block">{totalAnswered}</span>
                  <span className="text-[10px] text-gray-500 font-bold uppercase font-sans">Selesai Dijawab</span>
                </div>
                <div className="border-r border-gray-200">
                  <span className="text-amber-500 font-extrabold text-lg block">{totalDoubtful}</span>
                  <span className="text-[10px] text-gray-500 font-bold uppercase font-sans">Ragu - Ragu</span>
                </div>
                <div>
                  <span className="text-red-500 font-extrabold text-lg block">{totalUnanswered}</span>
                  <span className="text-[10px] text-gray-500 font-bold uppercase font-sans">Belum Diisi</span>
                </div>
              </div>

              {/* Warning message if anything is doubtful or unanswered */}
              {totalDoubtful > 0 && (
                <div className="bg-amber-50 rounded-lg p-3.5 border border-amber-200 text-xs text-amber-800 flex gap-2 w-full animate-bounce">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Peringatan!</strong> Anda masih memiliki <strong>{totalDoubtful} soal yang ditandai Ragu-Ragu</strong>. Kolom jawaban ragu-ragu akan tetap dihitung nilainya sesuai pilihan yang disimpan, namun disarankan untuk mematikan status ragu-ragu demi integritas jawaban Anda.
                  </span>
                </div>
              )}

              {totalUnanswered > 0 && (
                <div className="bg-red-50 rounded-lg p-3.5 border border-red-200 text-xs text-red-800 flex gap-2 w-full">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Perhatian!</strong> Masih terdapat <strong>{totalUnanswered} nomor soal yang kosong</strong>. Nilai tidak akan dikurangi untuk jawaban salah, jadi disarankan mengisi semua opsi sebisa Anda.
                  </span>
                </div>
              )}

              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3 justify-end text-xs">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-4 py-2.5 rounded-lg font-bold border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors w-full sm:w-auto cursor-pointer"
                >
                  Batal, Periksa Kembali
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowSubmitModal(false);
                    onFinishExam(answers, timeLeft);
                  }}
                  className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg shadow-md transition-colors w-full sm:w-auto cursor-pointer"
                >
                  Ya, Kirim & Akhiri Ujian
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AUTO BACKUP STATUS OVERLAY FOR TIMEOUTS */}
      {autoSubmitted && (
        <div className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center p-4 backdrop-blur-sm select-none">
          <div className="bg-white rounded-xl shadow-2xl p-6 text-center max-w-sm w-full space-y-4 border border-red-300 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center animate-bounce">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-extrabold text-red-700">Waktu Ujian Selesai!</h2>
            <p className="text-xs text-[#444653] leading-relaxed">
              Waktu pengerjaan untuk mata ujian ini telah habis. Sistem melakukan backup otomatis lembar jawaban Anda agar tidak hilang.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-[#00288e] justify-center p-2.5 bg-blue-50 w-full rounded border border-blue-200">
              <RefreshCw className="w-4.5 h-4.5 animate-spin" />
              Menyimpan Kode & Mengalihkan...
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
