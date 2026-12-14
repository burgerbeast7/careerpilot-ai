import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, Mail, Briefcase, Building, 
  CheckCircle2, Save
} from 'lucide-react';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card, { CardTitle } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';

export const Profile: React.FC = () => {
  const { user } = useAuth();
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [targetRole, setTargetRole] = useState(user?.target_role || 'Full Stack Software Engineer');
  const [targetCompany, setTargetCompany] = useState(user?.target_company || 'IBM');
  const [experienceLevel, setExperienceLevel] = useState(user?.experience_level || 'Mid-Level (2-4 yrs)');
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSavedSuccess(false);

    try {
      await api.put('/auth/profile', {
        full_name: fullName,
        target_role: targetRole,
        target_company: targetCompany,
        experience_level: experienceLevel
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to update profile', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 p-4 sm:p-8 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Candidate Profile & DNA</h1>
            <Badge variant="ai">PORTFOLIO MATRIX</Badge>
          </div>
          <p className="text-xs text-[#888888]">
            Manage your personal profile and career aspirations driving CareerPilot's recommendation agents.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Avatar & Summary Card */}
        <div className="md:col-span-4 space-y-6">
          <Card className="p-6 text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#0070F3] to-[#7928CA] mx-auto flex items-center justify-center text-white text-2xl font-bold shadow-ai-glow">
              {user?.full_name?.charAt(0).toUpperCase() || 'U'}
            </div>

            <div>
              <h3 className="text-base font-bold text-white tracking-tight">{user?.full_name || 'Candidate'}</h3>
              <p className="text-xs text-[#888888] font-mono mt-0.5">{user?.email}</p>
            </div>

            <div className="pt-3 border-t border-white/[0.06] space-y-2 text-left text-xs">
              <div className="flex justify-between text-[#888888]">
                <span>Target Role:</span>
                <span className="text-white font-medium">{targetRole}</span>
              </div>
              <div className="flex justify-between text-[#888888]">
                <span>Target Company:</span>
                <span className="text-white font-medium">{targetCompany}</span>
              </div>
              <div className="flex justify-between text-[#888888]">
                <span>Seniority Level:</span>
                <span className="text-white font-medium">{experienceLevel}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Edit Profile Form */}
        <div className="md:col-span-8">
          <Card className="p-6 space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <CardTitle>Professional Parameters</CardTitle>
              <p className="text-xs text-[#888888] mt-0.5">These inputs calibrate ATS evaluation models and mock interviews.</p>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                leftIcon={<User className="w-4 h-4" />}
              />

              <Input
                label="Email Address"
                value={user?.email || ''}
                disabled
                leftIcon={<Mail className="w-4 h-4" />}
                helperText="Email is locked to your authenticated session."
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Target Job Role"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  leftIcon={<Briefcase className="w-4 h-4" />}
                />
                <Input
                  label="Target Company / Benchmark"
                  value={targetCompany}
                  onChange={(e) => setTargetCompany(e.target.value)}
                  leftIcon={<Building className="w-4 h-4" />}
                />
              </div>

              <div className="space-y-1.5">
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

              <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                {savedSuccess ? (
                  <span className="text-xs text-emerald-400 flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4" /> Changes saved successfully
                  </span>
                ) : (
                  <span className="text-[11px] text-[#666666] font-mono">Last updated recently</span>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={isSaving}
                  leftIcon={<Save className="w-3.5 h-3.5" />}
                >
                  Save Profile
                </Button>
              </div>
            </form>
          </Card>
        </div>

      </div>

    </div>
  );
};

export default Profile;
