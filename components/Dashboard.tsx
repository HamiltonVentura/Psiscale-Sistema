import React, { useState } from 'react';
import { User, PatientData } from '../types';
import { PatientDashboard } from './PatientDashboard';
import { SentimentChart } from './SentimentChart';
import { 
  Activity, 
  Users, 
  Calendar, 
  FileText, 
  Settings, 
  LogOut, 
  Brain,
  Search,
  Bell,
  X
} from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock data extended for the manager view
const mockPatientsExtended: PatientData[] = [
  { 
    id: 1, 
    name: 'Ana Souza', 
    status: 'Em progresso', 
    lastSession: 'Hoje, 14:00', 
    mood: 'Estável',
    history: [
      { id: '101', date: 'Seg', type: 'Ansiedade', intensity: 3, note: 'Normal' },
      { id: '102', date: 'Ter', type: 'Ansiedade', intensity: 4, note: 'Trabalho' },
      { id: '103', date: 'Qua', type: 'Felicidade', intensity: 7, note: 'Terapia ajudou' },
      { id: '104', date: 'Qui', type: 'Ansiedade', intensity: 5, note: '' },
      { id: '105', date: 'Sex', type: 'Calma', intensity: 8, note: 'Fim de semana' },
    ]
  },
  { 
    id: 2, 
    name: 'Carlos Lima', 
    status: 'Atenção', 
    lastSession: 'Ontem, 09:00', 
    mood: 'Ansioso',
    history: [
      { id: '201', date: 'Seg', type: 'Ansiedade', intensity: 8, note: 'Pânico leve' },
      { id: '202', date: 'Ter', type: 'Ansiedade', intensity: 9, note: 'Crise' },
      { id: '203', date: 'Qua', type: 'Estresse', intensity: 8, note: 'Briga familiar' },
      { id: '204', date: 'Qui', type: 'Tristeza', intensity: 7, note: '' },
      { id: '205', date: 'Sex', type: 'Ansiedade', intensity: 6, note: 'Melhorando' },
    ]
  },
  { 
    id: 3, 
    name: 'Mariana Costa', 
    status: 'Novo', 
    lastSession: 'Agendado', 
    mood: 'N/A',
    history: [] 
  },
  {
    id: 4,
    name: 'Usuário Padrão',
    status: 'Monitorado',
    lastSession: 'Online',
    mood: 'Variável',
    history: [
      { id: '1', date: 'Seg', type: 'Ansiedade', intensity: 4, note: 'Reunião difícil' },
      { id: '3', date: 'Ter', type: 'Ansiedade', intensity: 7, note: 'Prazo apertado' },
      { id: '5', date: 'Qui', type: 'Estresse', intensity: 8, note: 'Trânsito' },
      { id: '6', date: 'Sex', type: 'Felicidade', intensity: 9, note: 'Sexta-feira!' },
    ]
  }
];

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [selectedPatient, setSelectedPatient] = useState<PatientData | null>(null);

  // If user is a patient, render their specific dashboard
  if (user.role === 'patient') {
    return <PatientDashboard user={user} onLogout={onLogout} />;
  }

  const getColor = (type: string) => {
    switch(type) {
      case 'Ansiedade': return '#fbbf24'; 
      case 'Felicidade': return '#10b981';
      case 'Tristeza': return '#3b82f6';
      case 'Estresse': return '#ef4444'; 
      case 'Calma': return '#8b5cf6';
      default: return '#cbd5e1';
    }
  };

  // Professional/Manager Dashboard
  return (
    <div className="relative min-h-screen z-10 flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900/80 backdrop-blur-xl border-r border-white/5 flex flex-col">
        <div className="p-6 flex items-center space-x-3 border-b border-white/5">
          <Brain className="w-8 h-8 text-emerald-400" />
          <span className="text-xl font-bold text-white tracking-tight">Psiscale</span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { icon: Activity, label: 'Visão Geral', active: true },
            { icon: Users, label: 'Pacientes', active: false },
            { icon: Calendar, label: 'Agenda', active: false },
            { icon: FileText, label: 'Prontuários', active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                item.active 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button className="flex items-center space-x-3 text-slate-400 hover:text-slate-200 px-4 py-2 w-full transition-colors">
            <Settings className="w-5 h-5" />
            <span>Configurações</span>
          </button>
          <button 
            onClick={onLogout}
            className="flex items-center space-x-3 text-red-400 hover:text-red-300 px-4 py-2 w-full mt-2 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-950/50 relative">
        {/* Top Header */}
        <header className="h-16 border-b border-white/5 bg-slate-900/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-20">
          <div className="flex items-center flex-1 max-w-lg">
            <Search className="w-5 h-5 text-slate-500 mr-3" />
            <input 
              type="text" 
              placeholder="Buscar paciente..." 
              className="bg-transparent border-none focus:ring-0 text-slate-200 placeholder-slate-500 w-full"
            />
          </div>
          <div className="flex items-center space-x-6">
            <button className="relative text-slate-400 hover:text-white transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 flex items-center justify-center text-xs font-bold text-white">
                {user.name.charAt(0)}
              </div>
              <span className="text-slate-200 text-sm font-medium hidden md:block">{user.name}</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
          
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Visão do Gestor</h2>
              <p className="text-slate-400">Acompanhamento clínico e estatísticas.</p>
            </div>
          </div>

          {/* Patients List */}
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl backdrop-blur-md overflow-hidden">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-white">Pacientes Monitorados</h3>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs text-slate-500 uppercase bg-slate-900/50">
                  <th className="px-6 py-4 font-medium">Nome</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Última Sessão</th>
                  <th className="px-6 py-4 font-medium">Humor Recente</th>
                  <th className="px-6 py-4 font-medium">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {mockPatientsExtended.map((patient) => (
                  <tr key={patient.id} className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setSelectedPatient(patient)}>
                    <td className="px-6 py-4 text-slate-200 font-medium">{patient.name}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        patient.status === 'Novo' ? 'bg-emerald-500/10 text-emerald-400' :
                        patient.status === 'Atenção' ? 'bg-amber-500/10 text-amber-400' :
                        'bg-teal-500/10 text-teal-400'
                      }`}>
                        {patient.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400 text-sm">{patient.lastSession}</td>
                    <td className="px-6 py-4 text-slate-400 text-sm">{patient.mood}</td>
                    <td className="px-6 py-4">
                      <button 
                        className="text-emerald-400 hover:text-emerald-300 text-sm font-medium"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPatient(patient);
                        }}
                      >
                        Ver Detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Patient Details Modal */}
        {selectedPatient && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-slate-900 border border-white/10 rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-6 border-b border-white/10 flex justify-between items-center sticky top-0 bg-slate-900/95 backdrop-blur z-10">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-xl font-bold text-white">
                    {selectedPatient.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{selectedPatient.name}</h2>
                    <p className="text-emerald-400 text-sm">{selectedPatient.status}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedPatient(null)}
                  className="p-2 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-8 space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-slate-800/50 p-5 rounded-xl border border-white/5">
                    <p className="text-slate-400 text-sm mb-1">Total de Registros</p>
                    <p className="text-2xl font-bold text-white">{selectedPatient.history.length}</p>
                  </div>
                  <div className="bg-slate-800/50 p-5 rounded-xl border border-white/5">
                    <p className="text-slate-400 text-sm mb-1">Média de Intensidade</p>
                    <p className="text-2xl font-bold text-white">
                      {selectedPatient.history.length > 0 
                        ? (selectedPatient.history.reduce((acc, curr) => acc + curr.intensity, 0) / selectedPatient.history.length).toFixed(1) 
                        : '-'}
                    </p>
                  </div>
                  <div className="bg-slate-800/50 p-5 rounded-xl border border-white/5">
                    <p className="text-slate-400 text-sm mb-1">Sentimento Predominante</p>
                    <p className="text-2xl font-bold text-emerald-400">
                      {selectedPatient.mood}
                    </p>
                  </div>
                </div>

                {/* Charts */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Análise Gráfica Semanal</h3>
                  {selectedPatient.history.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {['Ansiedade', 'Felicidade', 'Tristeza', 'Estresse', 'Calma'].map(type => (
                        <SentimentChart 
                          key={type} 
                          type={type} 
                          data={selectedPatient.history} 
                          color={getColor(type)} 
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-slate-500 bg-slate-800/30 rounded-xl border border-dashed border-slate-700">
                      Nenhum dado registrado para este paciente nesta semana.
                    </div>
                  )}
                </div>

                {/* Recent Notes */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Últimas Anotações do Paciente</h3>
                  <div className="space-y-4">
                    {selectedPatient.history.filter(h => h.note).length > 0 ? (
                      selectedPatient.history.filter(h => h.note).map((record, i) => (
                        <div key={i} className="bg-slate-800/40 p-4 rounded-xl border border-white/5">
                          <div className="flex justify-between mb-2">
                            <span className="text-emerald-400 font-medium text-sm">{record.type} (Nível {record.intensity})</span>
                            <span className="text-slate-500 text-xs">{record.date}</span>
                          </div>
                          <p className="text-slate-300 text-sm">{record.note}</p>
                        </div>
                      ))
                    ) : (
                       <p className="text-slate-500 text-sm">Nenhuma anotação disponível.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};