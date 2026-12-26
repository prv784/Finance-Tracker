import React from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from './Modal';

export default function SignInRequiredModal({ isOpen, onClose, actionLabel, targetPath = '/dashboard' }) {
  const navigate = useNavigate();

  const goTo = path => {
    onClose();
    navigate(path, { state: { from: targetPath, authRequired: true } });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Sign In Required" size="sm">
      <div className="text-center space-y-5">
        <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center text-2xl mx-auto shadow-md">
          🔒
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-gray-900">Sign in to continue</h3>
          <p className="text-sm text-gray-500">
            Signing in is required to {actionLabel || 'use this feature'} and securely save your financial data.
          </p>
        </div>
        <div className="flex flex-col gap-2.5 pt-2">
          <button type="button" onClick={() => goTo('/login')} className="btn-primary w-full">
            Sign In
          </button>
          <button type="button" onClick={() => goTo('/register')} className="btn-secondary w-full">
            Create Free Account
          </button>
        </div>
      </div>
    </Modal>
  );
}
