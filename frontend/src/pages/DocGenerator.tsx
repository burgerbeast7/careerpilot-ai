import React, { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { 
  FileText, ChevronRight, Download, 
  Copy, ClipboardCheck, Sparkles, X
} from 'lucide-react';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import EmptyState from '../components/ui/EmptyState';

interface DocumentItem {
  id: string | number;
  doc_type: string;
  title: string;
  content_text: string;
  pdf_path: string | null;
  created_at: string;
}

export const DocGenerator: React.FC = () => {
  const [docType, setDocType] = useState('Cover Letter');
  const [title, setTitle] = useState('');
  const [context, setContext] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const [copied, setCopied] = useState(false);
  const [targetJob, setTargetJob] = useState<any>(null);

  useEffect(() => {
    const jobStr = localStorage.getItem('target_job');
    if (jobStr) {
      try {
        const job = JSON.parse(jobStr);
        setTargetJob(job);
        setTitle(`Cover Letter - ${job.job_title} - ${job.company}`);
        setContext(job.job_description || `Required Skills: ${job.required_skills?.join(', ')}`);
      } catch {}
    }
  }, []);

  const handleClearAlignment = () => {
    localStorage.removeItem('target_job');
    setTargetJob(null);
    setTitle('');
    setContext('');
  };

  // Load history list
  const { data: documentList = [], refetch: refetchDocuments } = useQuery<DocumentItem[]>({
    queryKey: ['generated-documents'],
    queryFn: async () => {
      const response = await api.get('/documents/list');
      return response.data;
    }
  });

  useEffect(() => {
    if (documentList.length > 0 && !selectedDoc) {
      setSelectedDoc(documentList[0]);
    }
  }, [documentList]);

  // Mutation to generate a new document
  const generateMutation = useMutation({
    mutationFn: async () => {
      const response = await api.post('/documents/generate', {
        doc_type: docType,
        title: title || `${docType} for Target Role`,
        content_text: context
      });
      return response.data;
    },
    onSuccess: (data) => {
      refetchDocuments();
      setSelectedDoc(data);
      setTitle('');
      setContext('');
    }
  });

  const handleCopy = () => {
    if (!selectedDoc) return;
    navigator.clipboard.writeText(selectedDoc.content_text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = async () => {
    if (!selectedDoc) return;
    try {
      const response = await api.get(`/documents/download/${selectedDoc.id}`, {
        responseType: 'blob',
      });
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${selectedDoc.title.replace(/\s+/g, '_')}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      console.error('PDF download failed', e);
    }
  };

  return (
    <div className="space-y-8 p-4 sm:p-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Document Generator</h1>
            <Badge variant="ai">AI COMPOSITION</Badge>
          </div>
          <p className="text-xs text-[#888888]">
            Synthesize high-impact cover letters, cold networking pitches, and executive bios tailored to your target roles.
          </p>
        </div>
      </div>

      {/* Target Job Alignment Alert Banner */}
      {targetJob && (
        <div className="p-4 rounded-vercel bg-[#0070F3]/10 border border-[#0070F3]/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#0070F3] animate-pulse" />
            <div className="text-xs">
              <span className="font-semibold text-white">Target Job Alignment: </span>
              <span className="text-[#0070F3] font-medium">{targetJob.job_title}</span> at <span className="text-white">{targetJob.company}</span>
            </div>
          </div>
          <button
            onClick={handleClearAlignment}
            className="text-xs text-[#888888] hover:text-white flex items-center gap-1 font-mono"
          >
            <X className="w-3.5 h-3.5" /> Clear Alignment
          </button>
        </div>
      )}

      {/* Main Composition Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Document Form & History */}
        <div className="lg:col-span-5 space-y-6">
          
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <span className="text-xs font-semibold text-white">Compose New Document</span>
              <span className="text-[10px] font-mono text-[#666666]">AI PROMPT</span>
            </div>

            {/* Document Type Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#a1a1a1]">Document Type</label>
              <div className="grid grid-cols-3 gap-2">
                {['Cover Letter', 'Cold Outreach', 'Executive Bio'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setDocType(type)}
                    className={`py-2 px-2 text-[11px] rounded-vercel-sm font-medium transition-all text-center ${
                      docType === type
                        ? 'bg-white text-black font-semibold shadow-sm'
                        : 'bg-white/[0.04] text-[#888888] hover:text-white border border-white/[0.06]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Document Title"
              placeholder="e.g. Senior Software Engineer Application - Stripe"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <Textarea
              label="Target Role Description & Context"
              rows={4}
              placeholder="Paste job description, target manager name, or specific highlights you want emphasized..."
              value={context}
              onChange={(e) => setContext(e.target.value)}
            />

            <Button
              variant="primary"
              size="md"
              className="w-full"
              disabled={generateMutation.isPending}
              isLoading={generateMutation.isPending}
              onClick={() => generateMutation.mutate()}
              rightIcon={<Sparkles className="w-3.5 h-3.5" />}
            >
              Generate Document
            </Button>
          </Card>

          {/* History Library */}
          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <span className="text-xs font-semibold text-white">Document Library</span>
              <span className="text-[10px] font-mono text-[#666666]">{documentList.length} Saved</span>
            </div>

            {documentList.length === 0 ? (
              <p className="text-xs text-[#666666] italic py-2">No generated documents found.</p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {documentList.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    className={`p-2.5 rounded-vercel-sm border flex items-center justify-between cursor-pointer transition-colors ${
                      selectedDoc?.id === doc.id
                        ? 'bg-white/[0.08] border-white/20 text-white'
                        : 'bg-white/[0.02] hover:bg-white/[0.04] border-white/[0.06] text-[#888888]'
                    }`}
                  >
                    <div className="truncate pr-2">
                      <div className="text-xs font-medium text-white truncate">{doc.title}</div>
                      <div className="text-[10px] text-[#666666] font-mono">
                        {doc.doc_type} &bull; {new Date(doc.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
                  </div>
                ))}
              </div>
            )}
          </Card>

        </div>

        {/* Right Column: Document Preview */}
        <div className="lg:col-span-7">
          {selectedDoc ? (
            <Card className="p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <h3 className="text-sm font-bold text-white tracking-tight">{selectedDoc.title}</h3>
                  <p className="text-[11px] font-mono text-[#666666] mt-0.5">
                    {selectedDoc.doc_type} &bull; Generated {new Date(selectedDoc.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopy}
                    leftIcon={copied ? <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleDownloadPDF}
                    leftIcon={<Download className="w-3.5 h-3.5" />}
                  >
                    Export PDF
                  </Button>
                </div>
              </div>

              {/* Document Text Box */}
              <div className="p-5 rounded-vercel bg-[#050505] border border-white/[0.06] text-xs leading-relaxed text-[#ededed] font-mono whitespace-pre-wrap max-h-[500px] overflow-y-auto">
                {selectedDoc.content_text}
              </div>
            </Card>
          ) : (
            <Card className="p-12 text-center">
              <EmptyState
                icon={FileText}
                title="No Document Selected"
                description="Compose a new cover letter or pitch on the left to review the formatted document and export PDF."
              />
            </Card>
          )}
        </div>

      </div>

    </div>
  );
};

export default DocGenerator;
