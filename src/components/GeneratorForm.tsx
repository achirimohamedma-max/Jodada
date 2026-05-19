import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Loader2, Sparkles, ClipboardList, Network, GraduationCap, BookOpen, School, Stars, Eye, X } from 'lucide-react';

interface GeneratorFormProps {
  onGenerate: (topic: string, type: 'lesson' | 'mindmap', schoolType: 'standard' | 'pioneering') => void;
  isLoading: boolean;
}

export function GeneratorForm({ onGenerate, isLoading }: GeneratorFormProps) {
  const [topic, setTopic] = useState('');
  const [activeTab, setActiveTab] = useState<'lesson' | 'mindmap'>('lesson');
  const [schoolType, setSchoolType] = useState<'standard' | 'pioneering'>('standard');
  const [showPreview, setShowPreview] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onGenerate(topic, activeTab, schoolType);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-[#48C9B0]/5 border border-[#F2F4F4] p-6 md:p-8 mb-12 relative">
      {/* Quick Preview Modal */}
      <AnimatePresence>
        {showPreview && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowPreview(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <div className={`p-4 text-white flex justify-between items-center ${schoolType === 'pioneering' ? 'bg-[#E67E22]' : 'bg-[#48C9B0]'}`}>
                <div className="flex items-center gap-2 font-bold">
                  <Eye size={18} />
                  <span>معاينة النموذج المختار</span>
                </div>
                <button onClick={() => setShowPreview(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 text-right" dir="rtl">
                <div className="flex items-center gap-3 mb-6">
                   <div className={`p-2 rounded-xl ${schoolType === 'pioneering' ? 'bg-[#FEF5ED] text-[#E67E22]' : 'bg-[#E8F8F5] text-[#48C9B0]'}`}>
                      {activeTab === 'lesson' ? <ClipboardList size={22} /> : <Network size={22} />}
                   </div>
                   <div>
                      <h4 className="font-bold text-[#1A252F]">
                        {activeTab === 'lesson' ? 'جذاذة تربوية' : 'خطاطة ذهنية'} - {schoolType === 'pioneering' ? 'مؤسسات الريادة' : 'مدرسة عادية'}
                      </h4>
                      <p className="text-xs text-[#AAB7B8]">سيتم بناء المحتوى بناءً على هذا الهيكل</p>
                   </div>
                </div>
                
                <div className="border-2 border-dashed border-[#D5DBDB] rounded-xl p-4 bg-[#FBFCFC] space-y-3">
                   {activeTab === 'lesson' ? (
                     <>
                        <div className={`h-4 rounded w-3/4 mb-4 ${schoolType === 'pioneering' ? 'bg-[#FEF5ED]' : 'bg-[#E8F8F5]'}`}></div>
                        <div className="grid grid-cols-3 gap-2">
                           <div className="h-3 bg-gray-100 rounded"></div>
                           <div className="h-3 bg-gray-100 rounded"></div>
                           <div className="h-3 bg-gray-100 rounded"></div>
                        </div>
                        <div className="h-20 bg-white border border-gray-100 rounded p-2">
                           <div className="h-2 bg-gray-50 rounded w-full mb-1"></div>
                           <div className="h-2 bg-gray-50 rounded w-5/6 mb-1"></div>
                           <div className="h-2 bg-gray-50 rounded w-4/6"></div>
                        </div>
                     </>
                   ) : (
                     <div className="flex flex-col items-center gap-4 py-4">
                        <div className={`w-16 h-12 rounded-[1rem] border-2 flex items-center justify-center ${schoolType === 'pioneering' ? 'bg-[#FEF5ED] border-[#E67E22]' : 'bg-[#E8F8F5] border-[#48C9B0]'}`}>
                           <div className={`w-8 h-2 rounded ${schoolType === 'pioneering' ? 'bg-[#E67E22]' : 'bg-[#48C9B0]'}`}></div>
                        </div>
                        <div className="flex gap-8">
                           <div className="w-12 h-10 bg-gray-50 border border-gray-200 rounded-lg"></div>
                           <div className="w-12 h-10 bg-gray-50 border border-gray-200 rounded-lg"></div>
                        </div>
                     </div>
                   )}
                </div>
                
                <div className="mt-6">
                   <div className="text-xs text-[#5D6D7E] flex items-center justify-end gap-1">
                      <span>سيتم استخدام الذكاء الاصطناعي لملء هذه الخانات بالمعلومات التربوية الصحيحة.</span>
                      <Sparkles size={12} className="text-[#F1C40F]" />
                   </div>
                </div>
              </div>
              <div className="p-4 bg-[#F9FBFC] border-t border-[#F2F4F4] flex justify-end gap-2">
                 <button 
                   onClick={() => setShowPreview(false)}
                   className={`px-6 py-2 text-white rounded-xl font-bold shadow-md transition-all ${schoolType === 'pioneering' ? 'bg-[#E67E22] hover:bg-[#D35400]' : 'bg-[#48C9B0] hover:bg-[#45B39D]'}`}
                 >
                   فهمت، استكمال التوليد
                 </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* School Type Selection at the Top */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <button
          type="button"
          onClick={() => setSchoolType('standard')}
          className={`flex-1 flex items-center justify-between p-5 rounded-2xl border-2 transition-all relative overflow-hidden group ${
            schoolType === 'standard' 
              ? 'border-[#48C9B0] bg-[#F4FDFB] shadow-md' 
              : 'border-[#F2F4F4] bg-[#FBFCFC] hover:border-[#D1F2EB] hover:bg-white'
          }`}
        >
          <div className="flex items-center gap-4 relative z-10">
            <div className={`p-3 rounded-xl transition-colors ${
              schoolType === 'standard' ? 'bg-[#48C9B0] text-white' : 'bg-white border border-[#F2F4F4] text-[#AAB7B8]'
            }`}>
              <School size={28} />
            </div>
            <div className="text-right">
              <span className={`block font-bold text-lg ${schoolType === 'standard' ? 'text-[#1A252F]' : 'text-[#AAB7B8]'}`}>
                مدرسة عادية
              </span>
              <div className="flex gap-2 mt-1">
                <ClipboardList size={14} className={schoolType === 'standard' ? 'text-[#48C9B0]' : 'text-[#48C9B0]/40'} />
                <Network size={14} className={schoolType === 'standard' ? 'text-[#48C9B0]' : 'text-[#48C9B0]/40'} />
              </div>
            </div>
          </div>
          {schoolType === 'standard' && (
            <motion.div layoutId="schoolGlow" className="absolute inset-0 bg-[#48C9B0]/5 z-0" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setSchoolType('pioneering')}
          className={`flex-1 flex items-center justify-between p-5 rounded-2xl border-2 transition-all relative overflow-hidden group ${
            schoolType === 'pioneering' 
              ? 'border-[#E67E22] bg-[#FEF5ED] shadow-md' 
              : 'border-[#F2F4F4] bg-[#FBFCFC] hover:border-[#FADBD8] hover:bg-white'
          }`}
        >
          <div className="flex items-center gap-4 relative z-10">
            <div className={`p-3 rounded-xl transition-colors ${
              schoolType === 'pioneering' ? 'bg-[#E67E22] text-white' : 'bg-white border border-[#F2F4F4] text-[#AAB7B8]'
            }`}>
              <Stars size={28} />
            </div>
            <div className="text-right">
              <span className={`block font-bold text-lg ${schoolType === 'pioneering' ? 'text-[#1A252F]' : 'text-[#AAB7B8]'}`}>
                مدرسة رائدة
              </span>
              <div className="flex gap-2 mt-1">
                <ClipboardList size={14} className={schoolType === 'pioneering' ? 'text-[#E67E22]' : 'text-[#E67E22]/40'} />
                <Network size={14} className={schoolType === 'pioneering' ? 'text-[#E67E22]' : 'text-[#E67E22]/40'} />
              </div>
            </div>
          </div>
          {schoolType === 'pioneering' && (
            <motion.div layoutId="schoolGlow" className="absolute inset-0 bg-[#E67E22]/5 z-0" />
          )}
        </button>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b border-[#F2F4F4] pb-4">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('lesson')}
            className={`pb-4 px-4 text-lg font-semibold transition-all relative flex items-center gap-2 ${
              activeTab === 'lesson' ? 'text-[#48C9B0]' : 'text-[#AAB7B8] hover:text-[#5D6D7E]'
            }`}
          >
            <ClipboardList size={22} className={activeTab === 'lesson' ? 'scale-110' : ''} />
            جذاذة تربوية
            {activeTab === 'lesson' && (
              <motion.div 
                layoutId="activeTab"
                className="absolute bottom-[-1px] left-0 right-0 h-1 bg-[#48C9B0] rounded-full" 
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab('mindmap')}
            className={`pb-4 px-4 text-lg font-semibold transition-all relative flex items-center gap-2 ${
              activeTab === 'mindmap' ? 'text-[#48C9B0]' : 'text-[#AAB7B8] hover:text-[#5D6D7E]'
            }`}
          >
            <Network size={22} className={activeTab === 'mindmap' ? 'scale-110' : ''} />
            خطاطة ذهنية
            {activeTab === 'mindmap' && (
              <motion.div 
                layoutId="activeTab"
                className="absolute bottom-[-1px] left-0 right-0 h-1 bg-[#48C9B0] rounded-full" 
              />
            )}
          </button>
        </div>

        <div className="hidden lg:flex items-center gap-4 text-[#AAB7B8]">
          <div className="flex items-center gap-2 bg-[#F8F9F9] px-3 py-1.5 rounded-full border border-[#F2F4F4]">
            <GraduationCap size={16} className="text-[#48C9B0]" />
            <span>المستوى الدراسي</span>
          </div>
          <div className="flex items-center gap-2 bg-[#F8F9F9] px-3 py-1.5 rounded-full border border-[#F2F4F4]">
            <BookOpen size={16} className="text-[#48C9B0]" />
            <span>المادة الدراسية</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="relative group">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="اكتب عنوان الدرس هنا... (مثال: التربية الإسلامية للمستوى الرابع)"
            className="w-full bg-[#FBFCFC] border-2 border-[#F2F4F4] rounded-2xl py-5 px-6 pr-14 text-lg focus:border-[#48C9B0] focus:bg-white focus:ring-0 outline-none transition-all shadow-sm"
            disabled={isLoading}
          />
          <div className="absolute left-5 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
            <Sparkles className="text-[#48C9B0] opacity-50 group-focus-within:opacity-100 transition-opacity" size={24} />
          </div>
          <div className="absolute right-5 top-1/2 -translate-y-1/2 text-[#AAB7B8]">
            <Search size={24} />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <button
            type="button"
            onClick={() => setShowPreview(true)}
            className="flex-1 md:flex-initial px-6 py-5 rounded-2xl border-2 border-[#D1F2EB] text-[#48C9B0] font-bold hover:bg-[#F4FDFB] transition-all flex items-center justify-center gap-2 group"
          >
            <Eye size={22} className="group-hover:scale-110 transition-transform" />
            <span>معاينة سريعة</span>
          </button>
          
          <button
            type="submit"
            disabled={isLoading || !topic.trim()}
            className="flex-1 bg-[#48C9B0] text-white py-5 rounded-2xl text-xl font-bold hover:bg-[#1ABC9C] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#48C9B0]/20"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" />
                جاري تحضير المحتوى...
              </>
            ) : (
              <>
                {activeTab === 'lesson' ? <ClipboardList size={24} /> : <Network size={24} />}
                توليد {activeTab === 'lesson' ? 'الجذاذة' : 'الخطاطة'} الآن
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
