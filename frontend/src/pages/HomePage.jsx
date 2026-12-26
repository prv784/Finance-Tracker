import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardPage from './DashboardPage';
import SignInRequiredModal from '../components/common/SignInRequiredModal';

const FEATURES = [
  {
    icon: '💸',
    title: 'Track Expenses',
    desc: 'Log daily spending with categories, filters, and AI auto-categorization.',
    action: 'Add Expense',
    actionLabel: 'add or manage expenses',
    path: '/expenses',
    cls: 'gradient-expense',
  },
  {
    icon: '💰',
    title: 'Manage Income',
    desc: 'Record salary, freelance, and investment income streams in one place.',
    action: 'Add Income',
    actionLabel: 'record or view income',
    path: '/income',
    cls: 'gradient-income',
  },
  {
    icon: '🎯',
    title: 'Smart Budgets',
    desc: 'Set monthly category budgets with live progress bars and threshold alerts.',
    action: 'Create Budget',
    actionLabel: 'create or track budgets',
    path: '/budgets',
    cls: 'gradient-savings',
  },
  {
    icon: '🤖',
    title: 'Gemini AI Insights',
    desc: 'Get personalized saving tips, financial health grades, and AI chat advice.',
    action: 'Ask AI Assistant',
    actionLabel: 'use the Gemini AI assistant',
    path: '/ai-assistant',
    cls: 'gradient-ai',
  },
];

const PREVIEW_STATS = [
  { label: 'Monthly Income',   value: '$5,200', icon: '💰', cls: 'gradient-income',  badge: 'sample preview' },
  { label: 'Monthly Expenses', value: '$2,840', icon: '💸', cls: 'gradient-expense', badge: 'sample preview' },
  { label: 'Net Savings',      value: '$2,360', icon: '🏦', cls: 'gradient-savings', badge: 'sample preview' },
  { label: 'Health Score',     value: 'Grade A', icon: '📈', cls: 'gradient-ai',     badge: 'AI insight' },
];

export default function HomePage() {
  const { user, loading } = useAuth();
  const [gate, setGate] = useState({ open: false, actionLabel: '', targetPath: '/dashboard' });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <DashboardPage />;
  }

  const requireAuth = (actionLabel, targetPath = '/dashboard') => {
    setGate({ open: true, actionLabel, targetPath });
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="gradient-primary rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
              ✨ Powered by Google Gemini AI
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold">Welcome to Finance AI</h1>
            <p className="text-white/85 text-sm sm:text-base">
              Track expenses, monitor income, stay on top of budgets, and unlock AI-powered spending insights.
              Explore the workspace below—sign in whenever you’re ready to use any feature.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/login" className="bg-white text-primary-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-gray-100 transition-colors shadow">
              Sign In
            </Link>
            <Link to="/register" className="bg-white/15 text-white border border-white/30 font-semibold px-5 py-2.5 rounded-xl hover:bg-white/25 transition-colors">
              Create Account
            </Link>
          </div>
        </div>
      </div>

      {/* Preview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {PREVIEW_STATS.map(s => (
          <button key={s.label} type="button"
            onClick={() => requireAuth(`view your live ${s.label.toLowerCase()}`, '/dashboard')}
            className="card-hover group text-left w-full">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
                <span className="badge-purple badge mt-2">{s.badge}</span>
              </div>
              <div className={`w-12 h-12 rounded-2xl ${s.cls} flex items-center justify-center text-xl shadow-md group-hover:scale-110 transition-transform`}>
                {s.icon}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Interactive Feature Cards (Sign-In Mandatory on Use) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="section-title mb-0">Explore Features</h2>
            <p className="text-sm text-gray-500">Select any tool below to get started (sign in required).</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FEATURES.map(f => (
            <div key={f.title} className="card-hover flex flex-col justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl ${f.cls} flex items-center justify-center text-xl shadow-md shrink-0`}>
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{f.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{f.desc}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <span className="text-xs text-gray-400">🔒 Sign in required</span>
                <button type="button" onClick={() => requireAuth(f.actionLabel, f.path)} className="btn-primary py-2 px-4 text-sm">
                  {f.action} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <SignInRequiredModal
        isOpen={gate.open}
        onClose={() => setGate(g => ({ ...g, open: false }))}
        actionLabel={gate.actionLabel}
        targetPath={gate.targetPath}
      />
    </div>
  );
}
