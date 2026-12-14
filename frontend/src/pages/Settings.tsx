import React, { useState } from 'react';
import { 
  Shield, Key, 
  Cpu, CheckCircle2, Lock
} from 'lucide-react';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card, { CardTitle } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';

export const Settings: React.FC = () => {
  const [newPassword, setNewPassword] = useState('');
  const [aiModel, setAiModel] = useState('auto');
  const [isChangingPass, setIsChangingPass] = useState(false);
  const [passSuccess, setPassSuccess] = useState(false);
  const [passError, setPassError] = useState('');

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setPassError('Password must be at least 6 characters.');
      return;
    }

    setIsChangingPass(true);
    setPassError('');
    setPassSuccess(false);

    try {
      await api.put('/auth/profile', {
        password: newPassword
      });
      setPassSuccess(true);
      setNewPassword('');
      setTimeout(() => setPassSuccess(false), 3000);
    } catch (err: any) {
      setPassError(err.response?.data?.detail || 'Failed to update password');
    } finally {
      setIsChangingPass(false);
    }
  };

  return (
    <div className="space-y-8 p-4 sm:p-8 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">System Preferences</h1>
            <Badge variant="default">SECURITY & ENGINE</Badge>
          </div>
          <p className="text-xs text-[#888888]">
            Configure AI model routing, account credentials, and platform security.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        
        <div className="md:col-span-6 space-y-6">
          
          {/* AI Engine Routing */}
          <Card className="p-6 space-y-4">
            <div className="border-b border-white/[0.06] pb-3 flex items-center justify-between">
              <div>
                <CardTitle>AI Reasoning Engine</CardTitle>
                <p className="text-xs text-[#888888] mt-0.5">Select preferred orchestrator for interview & ATS analysis.</p>
              </div>
              <Cpu className="w-4 h-4 text-[#0070F3]" />
            </div>

            <div className="space-y-2.5">
              {[
                { id: 'auto', title: 'Auto-Orchestrator (Recommended)', desc: 'Dynamic synergy between Google Gemini & watsonx' },
                { id: 'gemini', title: 'Gemini Flash 2.5', desc: 'Ultra-fast low latency resume & chat reasoning' },
                { id: 'watsonx', title: 'IBM watsonx Granite', desc: 'Enterprise calibrated coding & ATS validation' },
              ].map((model) => (
                <div
                  key={model.id}
                  onClick={() => setAiModel(model.id)}
                  className={`p-3.5 rounded-vercel border cursor-pointer transition-all ${
                    aiModel === model.id
                      ? 'bg-white/[0.08] border-white/25 text-white'
                      : 'bg-white/[0.02] border-white/[0.06] text-[#888888] hover:border-white/15'
                  }`}
                >
                  <div className="text-xs font-semibold text-white">{model.title}</div>
                  <div className="text-[11px] text-[#888888] mt-0.5">{model.desc}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Privacy & Zero-Retention */}
          <Card className="p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Data Protection & Zero-Retention</span>
            </div>
            <p className="text-xs text-[#888888] leading-relaxed">
              Your resume files and interview audio recordings are parsed in ephemeral memory and discarded after feature extraction. CareerPilot AI does not sell or train third-party public models on your personal data.
            </p>
          </Card>

        </div>

        {/* Right Column: Password & Security */}
        <div className="md:col-span-6 space-y-6">
          <Card className="p-6 space-y-5">
            <div className="border-b border-white/[0.06] pb-3 flex items-center justify-between">
              <div>
                <CardTitle>Account Security</CardTitle>
                <p className="text-xs text-[#888888] mt-0.5">Update your password or credential tokens.</p>
              </div>
              <Lock className="w-4 h-4 text-[#888888]" />
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4">
              <Input
                label="New Password"
                type="password"
                placeholder="Enter new password (min 6 chars)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                leftIcon={<Key className="w-4 h-4" />}
                error={passError}
              />

              <div className="flex items-center justify-between pt-2">
                {passSuccess ? (
                  <span className="text-xs text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Password updated!
                  </span>
                ) : <span />}

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={isChangingPass}
                  disabled={!newPassword}
                >
                  Update Password
                </Button>
              </div>
            </form>
          </Card>
        </div>

      </div>

    </div>
  );
};

export default Settings;
