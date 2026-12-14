import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Bot, Mail, Lock, User, Briefcase, Building, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';

export const Signup: React.FC = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [targetRole, setTargetRole] = useState('Full Stack Developer');
  const [targetCompany, setTargetCompany] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('Internship / Student');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      await signup(
        fullName,
        email,
        password,
        targetRole || undefined,
        targetCompany || undefined,
        experienceLevel || undefined
      );
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create account. Email might be in use.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center p-4 py-12 relative overflow-hidden">
      {/* Radial lens glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#0070F3]/10 to-[#7928CA]/10 blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md relative z-10 space-y-6"
      >
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center justify-center w-10 h-10 rounded-vercel-sm bg-white text-black font-bold mb-1 shadow-sm">
            <Bot className="w-5 h-5 text-black" />
          </Link>
          <h1 className="text-xl font-bold text-white tracking-tight">Create your CareerPilot Account</h1>
          <p className="text-xs text-[#888888]">Initialize your personalized career copilot and ATS readiness radar.</p>
        </div>

        <Card className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-vercel-sm bg-red-500/10 border border-red-500/20 text-xs text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <Input
              label="Full Name"
              required
              placeholder="e.g. Alex Morgan"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              leftIcon={<User className="w-4 h-4" />}
            />

            <Input
              label="Email Address"
              type="email"
              required
              placeholder="alex@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="w-4 h-4" />}
            />

            <Input
              label="Password"
              type="password"
              required
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock className="w-4 h-4" />}
            />

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <Input
                label="Target Role"
                placeholder="e.g. Backend Engineer"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                leftIcon={<Briefcase className="w-4 h-4" />}
              />
              <Input
                label="Target Company"
                placeholder="e.g. Google, IBM"
                value={targetCompany}
                onChange={(e) => setTargetCompany(e.target.value)}
                leftIcon={<Building className="w-4 h-4" />}
              />
            </div>

            <div className="space-y-1.5 pt-1">
              <label className="block text-xs font-medium text-[#a1a1a1]">Experience Seniority</label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full h-9 px-3 text-xs bg-[#0a0a0a] text-white rounded-vercel border border-white/[0.1] focus:outline-none focus:border-white/30"
              >
                <option value="Internship / Student">Internship / Student</option>
                <option value="Entry-Level (0-2 yrs)">Entry-Level (0-2 yrs)</option>
                <option value="Mid-Level (2-4 yrs)">Mid-Level (2-4 yrs)</option>
                <option value="Senior (5+ yrs)">Senior (5+ yrs)</option>
              </select>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full"
                isLoading={isSubmitting}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Create Account
              </Button>
            </div>
          </form>
        </Card>

        <div className="text-center text-xs text-[#888888]">
          Already registered?{' '}
          <Link to="/login" className="text-white font-medium hover:underline">
            Sign in &rarr;
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
