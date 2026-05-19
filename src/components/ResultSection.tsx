import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Copy, Check, Loader2, FileDown, Share2, MessageCircle, ClipboardList, Network } from 'lucide-react';
import { useState } from 'react';
import { MindMap } from './MindMap';
import { toPng } from 'html-to-image';
import download from 'downloadjs';
import { jsPDF } from 'jspdf';

interface ResultSectionProps {
  result: string | null;
  mindMapData: any | null;
  type: 'lesson' | 'mindmap';
  schoolType?: 'standard' | 'pioneering';
}

export function ResultSection({ result, mindMapData, type, schoolType }: ResultSectionProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState<null | 'png' | 'pdf' | 'md'>(null);
  const [showShareOptions, setShowShareOptions] = useState(false);

  const handleCopy = () => {
    const text = result || JSON.stringify(mindMapData, null, 2);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async (format: 'png' | 'pdf' | 'md') => {
    if (type === 'mindmap' && (format === 'png' || format === 'pdf')) {
      const node = document.getElementById('mindmap-capture');
      if (!node) return;
      
      setDownloading(format);
      try {
        const dataUrl = await toPng(node, { 
          backgroundColor: '#ffffff',
          style: { borderRadius: '0' }
        });

        if (format === 'png') {
          download(dataUrl, `mindmap-${Date.now()}.png`);
        } else {
          const pdf = new jsPDF('l', 'px', [node.offsetWidth, node.offsetHeight]);
          pdf.addImage(dataUrl, 'PNG', 0, 0, node.offsetWidth, node.offsetHeight);
          pdf.save(`mindmap-${Date.now()}.pdf`);
        }
      } catch (error) {
        console.error('Download failed', error);
      } finally {
        setDownloading(null);
      }
    } else if (type === 'lesson') {
      setDownloading('md');
      const blob = new Blob([result || ''], { type: 'text/markdown' });
      download(blob, `lesson-plan-${Date.now()}.md`);
      setDownloading(null);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'المعلم الآلي الذكي',
      text: `لقد قمت بتوليد ${type === 'lesson' ? 'جذاذة تربوية' : 'خطاطة ذهنية'} لموضوع: ${result?.split('\n')[0] || 'درس جديد'} عبر تطبيق المعلم الآلي.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share error:', err);
        setShowShareOptions(!showShareOptions);
      }
    } else {
      setShowShareOptions(!showShareOptions);
    }
  };

  const shareViaWhatsApp = () => {
    const text = `ألقِ نظرة على هذه ${type === 'lesson' ? 'الجذاذة' : 'الخطاطة'}: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-3xl shadow-xl border border-[#F2F4F4] overflow-hidden"
    >
      <div className="bg-[#FBFCFC] border-b border-[#F2F4F4] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${schoolType === 'pioneering' ? 'bg-[#FEF5ED] text-[#E67E22]' : 'bg-[#E8F8F5] text-[#48C9B0]'}`}>
            {type === 'lesson' ? <ClipboardList size={22} /> : <Network size={22} />}
          </div>
          <h3 className="font-bold text-[#1A252F]">
            {type === 'lesson' ? 'الجذاذة التربوية المقترحة' : 'الخطاطة الذهنية التفاعلية'}
          </h3>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          {/* Share Button Group */}
          <div className="relative">
            <button
              onClick={handleShare}
              className="p-2 text-[#5D6D7E] hover:text-[#48C9B0] hover:bg-[#E8F8F5] rounded-lg transition-all flex items-center gap-2 border border-transparent hover:border-[#D1F2EB]"
              title="مشاركة"
            >
              <Share2 size={20} />
              <span className="text-sm font-medium hidden sm:inline">مشاركة</span>
            </button>

            {showShareOptions && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-[#F2F4F4] shadow-xl rounded-xl p-2 z-50">
                <button 
                  onClick={shareViaWhatsApp}
                  className="w-full flex items-center gap-3 p-3 hover:bg-[#E8F8F5] text-[#16A085] rounded-lg transition-colors text-sm"
                >
                  <MessageCircle size={18} />
                  واتساب
                </button>
                <button 
                  onClick={handleCopy}
                  className="w-full flex items-center gap-3 p-3 hover:bg-[#F2F4F4] text-[#5D6D7E] rounded-lg transition-colors text-sm"
                >
                  <Copy size={18} />
                  نسخ الرابط
                </button>
              </div>
            )}
          </div>

          <div className="w-px h-6 bg-[#F2F4F4] mx-1" />

          {type === 'mindmap' && (
            <button 
              onClick={() => handleDownload('pdf')}
              disabled={!!downloading}
              className="p-2 text-[#5D6D7E] hover:text-[#48C9B0] hover:bg-[#E8F8F5] rounded-lg transition-all disabled:opacity-50 flex items-center gap-2" 
              title="تحميل PDF"
            >
              {downloading === 'pdf' ? <Loader2 size={20} className="animate-spin" /> : <FileDown size={20} />}
              <span className="text-sm font-medium hidden sm:inline">PDF</span>
            </button>
          )}

          <button 
            onClick={() => handleDownload(type === 'mindmap' ? 'png' : 'md')}
            disabled={!!downloading}
            className="p-2 text-[#5D6D7E] hover:text-[#48C9B0] hover:bg-[#E8F8F5] rounded-lg transition-all disabled:opacity-50 flex items-center gap-2" 
            title={type === 'mindmap' ? 'تحميل PNG' : 'تحميل الجذاذة'}
          >
            {downloading === 'png' || downloading === 'md' ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />}
            <span className="text-sm font-medium hidden sm:inline">
              {type === 'mindmap' ? 'صورة' : 'تحميل'}
            </span>
          </button>

          <button
            onClick={handleCopy}
            className="p-2 text-[#5D6D7E] hover:text-[#48C9B0] hover:bg-[#E8F8F5] rounded-lg transition-all sm:ml-2"
            title="نسخ المحتوى"
          >
            {copied ? <Check size={20} className="text-[#48C9B0]" /> : <Copy size={20} />}
          </button>
        </div>
      </div>

      <div className="p-6 md:p-10">
        {type === 'lesson' ? (
          <div className="prose prose-emerald max-w-none prose-h1:text-[#1A252F] prose-h2:text-[#2C3E50] prose-p:text-[#5D6D7E] markdown-body">
            <ReactMarkdown>{result || ''}</ReactMarkdown>
          </div>
        ) : (
          <div className="min-h-[400px] flex items-center justify-center overflow-x-auto pb-8">
            {mindMapData ? (
              <MindMap data={mindMapData} schoolType={schoolType} />
            ) : (
              <div className="text-[#5D6D7E] italic">
                <ReactMarkdown>{result || ''}</ReactMarkdown>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
