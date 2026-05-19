import { Header } from './components/Header';
import { GeneratorForm } from './components/GeneratorForm';
import { ResultSection } from './components/ResultSection';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [result, setResult] = useState<string | null>(null);
  const [mindMapData, setMindMapData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<'lesson' | 'mindmap'>('lesson');
  const [schoolType, setSchoolType] = useState<'standard' | 'pioneering'>('standard');

  const handleGenerate = async (topic: string, generationType: 'lesson' | 'mindmap', selectedSchoolType: 'standard' | 'pioneering') => {
    setLoading(true);
    setResult(null);
    setMindMapData(null);
    setType(generationType);
    setSchoolType(selectedSchoolType);

    const schoolContext = selectedSchoolType === 'pioneering' ? 'لمؤسسات الريادة' : 'لمدرسة عادية';

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          prompt: `موضوع الدرس: ${topic} (${schoolContext})`,
          type: generationType 
        }),
      });

      const data = await response.json();
      if (generationType === 'lesson') {
        setResult(data.result);
      } else {
        try {
          setMindMapData(JSON.parse(data.result));
        } catch (e) {
          console.error("Failed to parse JSON result", data.result);
          setResult(data.result);
        }
      }
    } catch (error) {
      console.error('Error generating content:', error);
      setResult('حدث خطأ أثناء التوليد. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-[#2C3E50] font-sans rtl" dir="rtl">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A252F] mb-4">
              مساعد المعلم الذكي
            </h2>
            <p className="text-[#48C9B0] font-bold mb-4 tracking-wider">بإشراف الأستاذ محمد العشيري</p>
            <p className="text-lg text-[#5D6D7E] max-w-2xl mx-auto">
              أنشئ جذاذاتك التربوية وخطاطاتك الذهنية في ثوانٍ باستخدام أحدث تقنيات الذكاء الاصطناعي.
            </p>
          </div>

          <GeneratorForm onGenerate={handleGenerate} isLoading={loading} />

          <AnimatePresence mode="wait">
            {(result || mindMapData) && (
              <ResultSection 
                result={result} 
                mindMapData={mindMapData} 
                type={type} 
                schoolType={schoolType}
              />
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      <footer className="py-8 text-center text-[#AAB7B8] text-sm border-t border-[#F2F4F4]">
        <div className="mb-2">برمجة وإشراف: <span className="text-[#5D6D7E] font-bold">الأستاذ محمد العشيري</span></div>
        © {new Date().getFullYear()} المعلم الآلي الذكي - جميع الحقوق محفوظة
      </footer>
    </div>
  );
}
