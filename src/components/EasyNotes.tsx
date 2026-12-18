import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, GraduationCap, Lightbulb } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { TOPICS_DATA } from '../data/topicsData';

export const EasyNotes: React.FC = () => {
  const { language, setLanguage, selectedTopicId, navigate } = useLearning();
  const [activeTopicId, setActiveTopicId] = useState(selectedTopicId || TOPICS_DATA[0].id);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    def: true,
    explain: true,
    example: true,
    points: true,
    proscons: false,
    summary: true,
    exam: false,
  });

  const topic = TOPICS_DATA.find((t) => t.id === activeTopicId) || TOPICS_DATA[0];

  const toggle = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
            Module 5 • Easy Notes & Hinglish Explanations
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            B.Tech-Friendly OS Study Notes
          </h1>
        </div>

        {/* Language Toggle */}
        <div className="inline-flex items-center bg-slate-900 p-1 rounded-xl border border-slate-700 self-start">
          <button
            onClick={() => setLanguage('en')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              language === 'en' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Simple English
          </button>
          <button
            onClick={() => setLanguage('hinglish')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              language === 'hinglish' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Hinglish (Easy)
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Topic Sidebar */}
        <div className="lg:col-span-4 glass-panel rounded-2xl p-4 space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 pb-1">
            Select Topic
          </h2>
          {TOPICS_DATA.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTopicId(t.id)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all border ${
                activeTopicId === t.id
                  ? 'bg-blue-600/25 border-blue-400 text-white'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>

        {/* Expandable Notes Content */}
        <div className="lg:col-span-8 space-y-3">
          <div className="glass-panel rounded-2xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-blue-400" />
              <div>
                <h2 className="font-display text-xl font-bold text-white">{topic.title}</h2>
                <p className="text-xs text-slate-400">
                  Mode: {language === 'hinglish' ? 'Hinglish Explanation' : 'Simple English Explanation'}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('quiz')}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-purple-600/25 hover:bg-purple-600/40 text-purple-200 border border-purple-500/35"
            >
              Take Topic Quiz
            </button>
          </div>

          {/* 1. Definition */}
          <AccordionCard
            title="1. Definition"
            open={openSections.def}
            onToggle={() => toggle('def')}
          >
            <p className="text-sm text-slate-200 leading-relaxed">{topic.notes.definition}</p>
          </AccordionCard>

          {/* 2. Simple English / Hinglish */}
          <AccordionCard
            title={
              language === 'hinglish'
                ? '2. Explanation in Hinglish'
                : '2. Explanation in Simple English'
            }
            open={openSections.explain}
            onToggle={() => toggle('explain')}
          >
            <p className="text-sm text-slate-200 leading-relaxed">
              {language === 'hinglish' ? topic.notes.hinglish : topic.notes.simpleEnglish}
            </p>
          </AccordionCard>

          {/* 3. Real-life Example */}
          <AccordionCard
            title="3. Real-Life Example"
            open={openSections.example}
            onToggle={() => toggle('example')}
          >
            <div className="flex items-start gap-2.5 text-sm text-amber-100">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <p className="leading-relaxed">
                {language === 'hinglish'
                  ? topic.notes.realLifeExample.hinglish
                  : topic.notes.realLifeExample.en}
              </p>
            </div>
          </AccordionCard>

          {/* 4. Important Points */}
          <AccordionCard
            title="4. Important Points"
            open={openSections.points}
            onToggle={() => toggle('points')}
          >
            <ul className="space-y-2">
              {topic.notes.importantPoints.map((pt, i) => (
                <li key={i} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </AccordionCard>

          {/* 5. Advantages & Disadvantages */}
          <AccordionCard
            title="5. Advantages & Disadvantages"
            open={openSections.proscons}
            onToggle={() => toggle('proscons')}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                <p className="text-xs font-bold text-emerald-300 mb-2">Advantages</p>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {topic.notes.advantages.map((a, i) => (
                    <li key={i}>+ {a}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25">
                <p className="text-xs font-bold text-rose-300 mb-2">Disadvantages</p>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {topic.notes.disadvantages.map((d, i) => (
                    <li key={i}>- {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </AccordionCard>

          {/* 6. Short Revision Summary */}
          <AccordionCard
            title="6. Short Revision Summary"
            open={openSections.summary}
            onToggle={() => toggle('summary')}
          >
            <ul className="space-y-1.5">
              {topic.notes.revisionSummary.map((s, i) => (
                <li key={i} className="text-xs sm:text-sm font-mono text-cyan-200">
                  → {s}
                </li>
              ))}
            </ul>
          </AccordionCard>

          {/* 7. Important Exam Questions */}
          <AccordionCard
            title="7. Important Examination Questions"
            open={openSections.exam}
            onToggle={() => toggle('exam')}
          >
            <div className="space-y-3">
              {topic.notes.examQuestions.map((eq, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                  <p className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4" /> Q{i + 1}: {eq.q}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">{eq.a}</p>
                </div>
              ))}
            </div>
          </AccordionCard>
        </div>
      </div>
    </div>
  );
};

const AccordionCard: React.FC<{
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}> = ({ title, open, onToggle, children }) => (
  <div className="glass-panel rounded-2xl overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-800/30 transition-colors"
    >
      <span className="text-sm font-bold text-white">{title}</span>
      {open ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
    </button>
    {open && <div className="px-5 pb-4 pt-1 border-t border-slate-800/70">{children}</div>}
  </div>
);
