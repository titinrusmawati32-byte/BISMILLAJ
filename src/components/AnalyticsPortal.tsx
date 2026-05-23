import React from 'react';
import { 
  Award, Clock, CheckCircle2, XCircle, AlertCircle, RefreshCw, 
  BookOpen, Calendar, Printer, BarChart2, Check, ArrowRight 
} from 'lucide-react';
import { ExamSubject, AnswerState, Student } from '../types';

interface AnalyticsPortalProps {
  student: Student;
  subject: ExamSubject;
  answers: Record<number, AnswerState>;
  timeRemainingSeconds: number;
  onRestart: () => void;
}

export default function AnalyticsPortal({ student, subject, answers, timeRemainingSeconds, onRestart }: AnalyticsPortalProps) {
  // Calculations
  const totalQuestions = subject.questions.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let emptyCount = 0;

  subject.questions.forEach((q) => {
    const studentAns = answers[q.id]?.selectedOption;
    if (studentAns === null || studentAns === undefined) {
      emptyCount++;
    } else if (studentAns === q.correctAnswer) {
      correctCount++;
    } else {
      incorrectCount++;
    }
  });

  const finalScore = Math.round((correctCount / totalQuestions) * 100);
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / (totalQuestions - emptyCount || 1)) * 100) : 0;
  
  // Time elapsed translation
  const totalTimeSeconds = subject.durationMinutes * 60;
  const timeUsedSeconds = totalTimeSeconds - timeRemainingSeconds;
  
  const formatUsedTime = (seconds: number) => {
    if (seconds <= 0) return '0 detik';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    
    if (m > 0) {
      return `${m} menit ${s} detik`;
    }
    return `${s} detik`;
  };

  const getDynamicFeedback = (score: number) => {
    if (score >= 85) return {
      title: 'Luar Biasa / Sangat Kompeten (A)',
      text: 'Selamat! Pemahaman Anda terhadap materi ini sangat luar biasa. Anda mampu memecahkan masalah tingkat tinggi dengan sangat presisi dan cepat.',
      color: 'text-green-700 bg-green-50 border-green-200'
    };
    if (score >= 70) return {
      title: 'Kompeten / Baik (B)',
      text: 'Kerja bagus! Anda sudah menguasai kompetensi dasar materi dengan sangat baik. Masih ada beberapa kesalahan kecil yang dapat dioptimalkan kembali dengan belajar mandiri.',
      color: 'text-blue-700 bg-blue-50 border-blue-200'
    };
    if (score >= 50) return {
      title: 'Cukup Kompeten / Perlu Latihan (C)',
      text: 'Pemahaman Anda cukup memadai namun masih membutuhkan latihan soal tambahan. Pelajari kembali ringkasan analisis pembahasan di bawah untuk memperbaiki miskonsepsi.',
      color: 'text-amber-700 bg-amber-50 border-amber-200'
    };
    return {
      title: 'Belum Kompeten / Butuh Bimbingan (D)',
      text: 'Disarankan untuk menelaah ulang materi ini bersama guru pengampu atau proktor Anda. Luangkan waktu untuk mencermati pembahasan kunci jawaban secara seksama.',
      color: 'text-red-700 bg-red-50 border-red-200'
    };
  };

  const feedback = getDynamicFeedback(finalScore);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-[#f7f9fb] min-h-screen text-[#191c1e] font-sans flex flex-col py-6 px-4 print:bg-white print:p-0">
      
      {/* 1. REPORT CONTAINER CARPET */}
      <div className="max-w-4xl w-full mx-auto space-y-6 print:max-w-full">
        
        {/* Buttons Action bar (Hidden on Print) */}
        <div className="flex justify-between items-center bg-white p-4 border border-gray-200 rounded-xl shadow-xs print:hidden">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1">
            <BarChart2 className="w-4 h-4 text-[#00288e]" />
            Lembar Hasil Penilaian Komputerisasi
          </span>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              type="button"
              className="px-3.5 py-1.5 border border-gray-300 rounded-lg text-xs font-bold text-gray-700 bg-white hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer select-none"
            >
              <Printer className="w-4 h-4" />
              Cetak Transkrip
            </button>
            <button
              onClick={onRestart}
              type="button"
              className="px-4 py-1.5 bg-[#00288e] text-white hover:bg-[#1e40af] rounded-lg text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer leading-none"
            >
              Kembali ke Portal
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2. OFFICIAL RESULTS SHEET ACADEMIC CERTIFICATE */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 shadow-sm space-y-6 relative overflow-hidden print:border-0 print:shadow-none">
          {/* Top blue bar decorative */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#00288e]"></div>

          {/* Institutional logo stamp in header */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-gray-100 pb-5">
            <div>
              <span className="text-[10px] font-sans tracking-widest text-[#00288e] font-extrabold uppercase">
                COMPUTER BASED TEST TRANSCRIPT
              </span>
              <h1 className="text-xl md:text-2xl font-black text-gray-950 mt-1 tracking-tight">
                Bukti Hasil Evaluasi Belajar
              </h1>
              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Diolah pada {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            
            <div className="bg-[#1e40af]/10 text-[#00288e] p-3 rounded-xl flex items-center gap-2 border border-blue-100 font-sans shrink-0">
              <Award className="w-8 h-8" />
              <div>
                <span className="block text-[8px] font-extrabold text-[#00288e] uppercase leading-none">VERIFIED KEY</span>
                <span className="text-xs font-mono font-bold leading-none">NO: CBT-{subject.id.toUpperCase()}-{student.nisn.slice(-4)}</span>
              </div>
            </div>
          </div>

          {/* Student details display */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs bg-[#f7f9fb] p-4 rounded-xl border border-gray-100">
            <div>
              <span className="text-gray-400 font-bold block uppercase text-[10px]">Nama Peserta</span>
              <span className="text-gray-900 font-extrabold text-sm">{student.name}</span>
            </div>
            <div>
              <span className="text-gray-400 font-bold block uppercase text-[10px]">NISN</span>
              <span className="text-sm font-mono font-bold text-gray-900">{student.nisn}</span>
            </div>
            <div>
              <span className="text-gray-400 font-bold block uppercase text-[10px]">Kelas / Kelompok</span>
              <span className="text-gray-900 font-extrabold text-sm">{student.schoolClass}</span>
            </div>
            <div>
              <span className="text-gray-400 font-bold block uppercase text-[10px]">Mata Ujian</span>
              <span className="text-[#00288e] font-extrabold text-sm">{subject.title}</span>
            </div>
          </div>

          {/* Key statistical and score donuts display */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
            
            {/* Concentric Score Donut Gauge (Left 5 Cols) */}
            <div className="md:col-span-4 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-100 pb-6 md:pb-0 md:pr-6">
              <div className="relative w-36 h-36 flex items-center justify-center animate-pulse">
                {/* SVG circular progress ring */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="60"
                    stroke="#eceef0"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r="60"
                    stroke={finalScore >= 70 ? '#16a34a' : finalScore >= 50 ? '#f59e0b' : '#dc2626'}
                    strokeWidth="11"
                    strokeDasharray={2 * Math.PI * 60}
                    strokeDashoffset={2 * Math.PI * 60 * (1 - finalScore / 100)}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-1000"
                  />
                </svg>
                {/* Central text showing score out of 100 */}
                <div className="absolute text-center">
                  <span className="block text-4xl font-black text-gray-900 leading-none">{finalScore}</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1 block">Skor Akhir</span>
                </div>
              </div>
            </div>

            {/* Score statistics chips (Right 8 Cols) */}
            <div className="md:col-span-8 space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
                
                <div className="bg-green-50 border border-green-200 text-green-800 p-3.5 rounded-lg flex flex-col justify-center items-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mb-1" />
                  <span className="font-mono text-lg font-black">{correctCount}</span>
                  <span className="text-[9px] font-bold text-green-700 uppercase">Jawaban Benar</span>
                </div>

                <div className="bg-red-50 border border-red-200 text-red-800 p-3.5 rounded-lg flex flex-col justify-center items-center">
                  <XCircle className="w-5 h-5 text-red-600 mb-1" />
                  <span className="font-mono text-lg font-black">{incorrectCount}</span>
                  <span className="text-[9px] font-bold text-red-700 uppercase">Jawaban Salah</span>
                </div>

                <div className="bg-slate-50 border border-gray-200 text-gray-800 p-3.5 rounded-lg flex flex-col justify-center items-center">
                  <AlertCircle className="w-5 h-5 text-gray-500 mb-1" />
                  <span className="font-mono text-lg font-black">{emptyCount}</span>
                  <span className="text-[9px] font-bold text-gray-600 uppercase">Tidak Diisi</span>
                </div>

                <div className="bg-blue-50 border border-blue-200 text-blue-800 p-3.5 rounded-lg flex flex-col justify-center items-center">
                  <Clock className="w-5 h-5 text-blue-600 mb-1" />
                  <span className="font-semibold text-xs leading-none mt-1 text-center font-mono block font-black">
                    {formatUsedTime(timeUsedSeconds)}
                  </span>
                  <span className="text-[9px] font-bold text-blue-700 uppercase mt-0.5">Durasi Kerja</span>
                </div>

              </div>

              {/* Dynamic feedback opinion text */}
              <div className={`p-4 rounded-xl border text-xs leading-relaxed ${feedback.color}`}>
                <h4 className="font-extrabold text-sm flex items-center gap-1.5 mb-1">
                  <Award className="w-4.5 h-4.5 shrink-0" />
                  Keterangan: {feedback.title}
                </h4>
                <p>{feedback.text}</p>
              </div>

            </div>

          </div>

        </div>

        {/* 3. QUESTION EXPLANATORY DETAILED KEY CARD (Hidden on print if preferred, but CBT students demand viewing explanations!) */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 shadow-sm space-y-6 print:border-0 print:shadow-none">
          
          <div className="border-b border-gray-100 pb-3 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#00288e]" />
            <h2 className="text-sm md:text-base font-extrabold text-gray-900 uppercase tracking-wider">
              Pembahasan Komprehensif Jawaban
            </h2>
          </div>

          <div className="space-y-6">
            {subject.questions.map((q, idx) => {
              const studentChoice = answers[q.id]?.selectedOption;
              const isCorrect = studentChoice === q.correctAnswer;
              
              return (
                <div 
                  key={q.id} 
                  className={`p-5 rounded-xl border transition-all ${
                    studentChoice === null 
                      ? 'border-gray-200 bg-[#f7f9fb]/50'
                      : isCorrect 
                        ? 'border-green-200 bg-green-50/20' 
                        : 'border-red-200 bg-red-50/20'
                  }`}
                >
                  {/* Stem and Correctness check label */}
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <span className="text-xs font-bold font-mono bg-white border border-gray-200 px-2.5 py-1 rounded shadow-xs text-gray-800 block shrink-0">
                      SOAL NO {q.number}
                    </span>
                    
                    {studentChoice === null ? (
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-500 rounded-full px-2.5 py-1 flex items-center gap-1">
                        TIDAK DIJAWAB
                      </span>
                    ) : isCorrect ? (
                      <span className="text-[10px] font-bold bg-green-100 text-green-700 rounded-full px-2.5 py-1 flex items-center gap-1">
                        ✓ BENAR (SKOR 1)
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold bg-red-100 text-red-700 rounded-full px-2.5 py-1 flex items-center gap-1">
                        ✗ SALAH (SKOR 0)
                      </span>
                    )}
                  </div>

                  <p className="text-xs md:text-sm font-semibold text-gray-900 leading-relaxed whitespace-pre-wrap select-text mb-4">
                    {q.stem}
                  </p>

                  {/* Options highlighting model keys */}
                  <div className="grid grid-cols-1 gap-2 border-t border-b border-gray-100/50 py-3.5 mb-4 text-xs font-medium">
                    {q.options.map((opt) => {
                      const isCorrectKey = opt.key === q.correctAnswer;
                      const isUserChoice = opt.key === studentChoice;

                      let rowClass = 'border-gray-100 bg-white text-gray-700';
                      if (isCorrectKey) {
                        rowClass = 'border-green-400 bg-green-100/40 text-green-950 font-bold';
                      } else if (isUserChoice && !isCorrect) {
                        rowClass = 'border-red-400 bg-red-100/40 text-red-950 font-bold';
                      }

                      return (
                        <div key={opt.key} className={`border rounded-lg p-3.5 flex items-start gap-3 ${rowClass}`}>
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] border shrink-0 ${
                            isCorrectKey 
                              ? 'bg-green-600 text-white border-green-600' 
                              : isUserChoice 
                                ? 'bg-red-600 text-white border-red-600' 
                                : 'bg-gray-100 text-gray-500 border-gray-200'
                          }`}>
                            {opt.key}
                          </span>
                          <span className="pt-0.5 leading-snug">{opt.text}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation card section */}
                  <div className="bg-white/80 p-3.5 rounded-lg border border-dashed border-gray-200 text-[11px] md:text-xs text-[#444653] leading-relaxed">
                    <strong className="text-gray-900 font-bold block mb-1">Analisis & Kunci Pembahasan:</strong>
                    <span>Kombinasi Kunci yang benar adalah <strong className="text-[#00288e]">({q.correctAnswer})</strong>. {q.explanation}</span>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
}
