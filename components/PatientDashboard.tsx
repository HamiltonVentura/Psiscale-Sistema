import React, { useState } from 'react';
import { User, SentimentRecord } from '../types';
import { LogOut, Brain, Send, Save } from 'lucide-react';
import { SentimentChart } from './SentimentChart';

interface PatientDashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock initial history
const initialHistory: SentimentRecord[] = [
  { id: '1', date: 'Seg', type: 'Ansiedade', intensity: 4, note: 'Reunião difícil' },
  { id: '2', date: 'Seg', type: 'Felicidade', intensity: 6, note: 'Almoço bom' },
  { id: '3', date: 'Ter', type: 'Ansiedade', intensity: 7, note: 'Prazo apertado' },
  { id: '4', date: 'Qua', type: 'Ansiedade', intensity: 3, note: 'Dia tranquilo' },
  { id: '5', date: 'Qui', type: 'Estresse', intensity: 8, note: 'Trânsito' },
  { id: '6', date: 'Sex', type: 'Felicidade', intensity: 9, note: 'Sexta-feira!' },
  { id: '7', date: 'Sex', type: 'Ansiedade', intensity: 2, note: 'Relaxando' },
];

export const PatientDashboard: React.FC<PatientDashboardProps> = ({ user, onLogout }) => {
  const [history, setHistory] = useState<SentimentRecord[]>(initialHistory);
  const [selectedType, setSelectedType] = useState('Ansiedade');
  const [intensity, setIntensity] = useState(5);
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newRecord: SentimentRecord = {
      id: Date.now().toString(),
      date: 'Hoje', // Simplified date for demo
      type: selectedType as any,
      intensity,
      note
    };

    setTimeout(() => {
      setHistory([...history, newRecord]);
      setNote('');
      setIntensity(5);
      setIsSubmitting(false);
    }, 800);
  };

  const sentimentTypes = ['Ansiedade', 'Felicidade', 'Tristeza', 'Estresse', 'Calma'];

  // Colors for charts
  const getColor = (type: string) => {
    switch(type) {
      case 'Ansiedade': return '#fbbf24'; // Amber
      case 'Felicidade': return '#10b981'; // Emerald
      case 'Tristeza': return '#3b82f6'; // Blue
      case 'Estresse': return '#ef4444'; // Red
      case 'Calma': return '#8b5cf6'; // Violet
      default: return '#cbd5e1';
    }
  };

  return (
    <div className="relative min-h-screen z-10 flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-white/5 bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-4 md:px-8 sticky top-0 z-20">
        <div className="flex items-center space-x-3">
          <Brain className="w-8 h-8 text-emerald-400" />
          <span className="text-xl font-bold text-white tracking-tight">Psiscale <span className="text-xs font-normal text-slate-400 ml-2">Área do Paciente</span></span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-slate-200 text-sm hidden md:block">Olá, {user.name}</span>
          <button onClick={onLogout} className="text-slate-400 hover:text-red-400 transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-6xl mx-auto w-full space-y-8">
        
        {/* Input Section */}
        <section className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl">
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <Send className="w-6 h-6 mr-3 text-emerald-400" />
            Como você está se sentindo agora?
          </h2>
          
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {/* Type Selection */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Sentimento</label>
                <div className="flex flex-wrap gap-2">
                  {sentimentTypes.map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedType(t)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedType === t 
                          ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Intensity Slider */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="block text-sm font-medium text-slate-300">Intensidade</label>
                  <span className="text-emerald-400 font-bold text-lg">{intensity} / 10</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>Leve</span>
                  <span>Intenso</span>
                </div>
              </div>
            </div>

            <div className="space-y-6 flex flex-col">
              {/* Description */}
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-300 mb-2">Descrição (Opcional)</label>
                <textarea 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Descreva o que desencadeou esse sentimento..."
                  className="w-full h-32 bg-slate-800/50 border border-slate-700 rounded-xl p-3 text-slate-200 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-emerald-900/20"
              >
                {isSubmitting ? 'Salvando...' : (
                  <>
                    <Save className="w-5 h-5 mr-2" />
                    Registrar Sentimento
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Charts Section */}
        <section>
          <h3 className="text-xl font-semibold text-slate-200 mb-4">Sua semana em gráficos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sentimentTypes.map(type => (
              <SentimentChart 
                key={type} 
                type={type} 
                data={history} 
                color={getColor(type)} 
              />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
};