'use client';

import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export const ColdStartBanner: React.FC = () => {
  const [status, setStatus] = useState<'checking' | 'healthy' | 'sleeping'>('checking');
  const [sandboxInfo, setSandboxInfo] = useState<string>('');

  useEffect(() => {
    let attempts = 0;
    const checkServer = async () => {
      try {
        const res = await api.getHealth();
        if (res.status === 'ok' && (res.database === 'connected' || res.database === 'healthy')) {
          setStatus('healthy');
          setSandboxInfo(res.sandboxProvider || 'Active');
        } else {
          attempts++;
          setStatus('sleeping');
          if (attempts < 8) {
            setTimeout(checkServer, 3000);
          }
        }
      } catch (err) {
        attempts++;
        if (attempts < 8) {
          setStatus('sleeping');
          setTimeout(checkServer, 3000);
        }
      }
    };
    checkServer();
  }, []);

  if (status === 'healthy') return null;

  return (
    <div className="bg-amber-50 dark:bg-amber-950/80 border-b border-amber-300 dark:border-amber-500/40 text-amber-900 dark:text-amber-200 px-4 py-2 text-xs flex items-center justify-between font-sans">
      <div className="flex items-center space-x-2 max-w-7xl mx-auto w-full">
        {status === 'sleeping' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-amber-600 dark:text-amber-400 shrink-0" />
            <span>
              <strong>Server is starting (Free-Tier Render Cold Start).</strong> Please wait a few seconds while backend services initialize...
            </span>
          </>
        ) : (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-slate-500 dark:text-slate-400 shrink-0" />
            <span>Connecting to backend services...</span>
          </>
        )}
      </div>
    </div>
  );
};
