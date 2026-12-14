import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bot, Mail, Key, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';

export const ResetPassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !code || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      await api.post('/auth/reset-password', { email, code, password });
      setIsSuccess(true);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Reset failed. Please verify your 6-digit recovery code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#0070F3]/10 to-[#7928CA]/10 blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-sm relative z-10 space-y-6"
      >
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center justify-center w-10 h-10 rounded-vercel-sm bg-white text-black font-bold mb-1 shadow-sm">
            <Bot className="w-5 h-5 text-black" />
          </Link>
          <h1 className="text-xl font-bold text-white tracking-tight">Reset Password</h1>
          <p className="text-xs text-[#888888]">Enter your 6-digit verification code and new password.</p>
        </div>

        <Card className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-vercel-sm bg-red-500/10 border border-red-500/20 text-xs text-red-400">
              {error}
            </div>
          )}

          {isSuccess ? (
            <div className="text-center space-y-3 py-2">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-xs text-[#ededed] leading-relaxed">
                Password updated successfully! You can now log into your CareerPilot console.
              </p>
              <Link 
                to="/login" 
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0070F3] hover:underline pt-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <Input
                label="Email Address"
                type="email"
                required
                placeholder="name@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail className="w-4 h-4" />}
              />

              <Input
                label="6-Digit Verification Code"
                required
                placeholder="123456"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                leftIcon={<Key className="w-4 h-4" />}
              />

              <Input
                label="New Password"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="w-4 h-4" />}
              />

              <Input
                label="Confirm New Password"
                type="password"
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                leftIcon={<Lock className="w-4 h-4" />}
              />

              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full"
                isLoading={isSubmitting}
              >
                Reset Password
              </Button>

              <div className="text-center pt-1">
                <Link 
                  to="/forgot-password" 
                  className="inline-flex items-center gap-1 text-xs text-[#888888] hover:text-white"
                >
                  <ArrowLeft className="w-3 h-3" /> Back
                </Link>
              </div>
            </form>
          )}
        </Card>
      </motion.div>
    </div>
  );
};

export default ResetPassword;
