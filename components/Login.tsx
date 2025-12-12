import React, { useState } from 'react';
import { Mail, Lock, Brain, ArrowRight, Loader2 } from 'lucide-react';
import { Input } from './Input';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false);
      if (email === 'demo@psiscale.com' && password === '123456') {
        onLogin({
          id: '1',
          name: 'Dr. Silva',
          email: email,
          role: 'professional'
        });
      } else if ((email === 'gestor@psiscale.com' || email === 'gestor@spiscale.com') && password === '12345') {
        onLogin({
          id: '3',
          name: 'Gestor Administrativo',
          email: email,
          role: 'admin'
        });
      } else if (email === 'usuario@psiscale.com.br' && password === '12345') {
        onLogin({
          id: '4',
          name: 'Usuário Padrão',
          email: email,
          role: 'patient'
        });
      } else if (email && password) {
         // Allow any login for demo purposes if not specific demo account
         onLogin({
          id: '2',
          name: 'Dr. Visitante',
          email: email,
          role: 'professional'
        });
      } else {
        setError('Por favor, preencha todos os campos.');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <div className="w-full max-w-md animate-slide-up">
        
        {/* Logo Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-4 bg-emerald-500/10 rounded-full ring-1 ring-emerald-500/30 mb-4 backdrop-blur-md">
            <Brain className="h-12 w-12 text-emerald-400" />
          </div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 tracking-tight">
            Psiscale
          </h1>
          <p className="text-slate-400 mt-2 font-light">
            Acesse sua plataforma neural de análises
          </p>
        </div>

        {/* Glass Card */}
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl shadow-emerald-900/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <Input
              label="E-mail Profissional"
              type="email"
              placeholder="seu.nome@psiscale.com"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Senha de Acesso"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-200 text-sm text-center">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-slate-400 cursor-pointer hover:text-slate-300">
                <input type="checkbox" className="mr-2 rounded border-slate-700 bg-slate-800 text-emerald-500 focus:ring-emerald-500/50" />
                Lembrar dispositivo
              </label>
              <a href="#" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                Esqueceu a senha?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group w-full flex items-center justify-center py-3.5 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl font-medium transition-all duration-200 shadow-lg shadow-emerald-900/30 focus:ring-2 focus:ring-emerald-500/50 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Entrar no Sistema
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-500">
            Protegido por criptografia neural de ponta a ponta.
          </div>
        </div>
      </div>
    </div>
  );
};