
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Languages, 
  ChevronDown, 
  ArrowRight, 
  Clock,
  Award,
  Upload,
  RefreshCw,
  Check,
  AlertCircle
} from 'lucide-react';
import { generateChatMessage } from '../../services/geminiService';

const StudentGrader = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Test of the day');
  const [activeFilter, setActiveFilter] = useState('Live');
  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);

  // Grading State
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const tabs = ['Test of the day', 'GS 1', 'GS 2', 'GS 3', 'GS 4', 'Essay'];

  const questions = [
    {
      id: 1,
      status: 'Live',
      endTime: '04 : 48 : 29',
      question: 'भारत की रक्षा प्रौद्योगिकी के अंतर्गत तेजस की प्रमुख विशेषताओं पर चर्चा करते हुए, लड़ाकू विमान के क्षेत्र में भारत की प्रमुख भविष्योन्मुखी योजना पर प्रकाश डालिए?',
      subject: 'Science and Technology',
      marks: 10
    },
    {
      id: 2,
      status: 'Live',
      endTime: '04 : 48 : 29',
      question: 'वायुदाब, पवन परिसंचरण, आर्द्रता और वर्षा को प्रभावित करने में मौसम और जलवायु की भूमिका की व्याख्या कीजिए। ये वायुमंडलीय प्रक्रियाएं दुनिया भर में पाई जाने वाली विविध जलवायु',
      subject: 'Geography',
      marks: 10
    },
    {
      id: 3,
      status: 'Live',
      endTime: '04 : 48 : 29',
      question: 'अंग्रेज हैदर अली और टीपू सुल्तान के अधीन मैसूर की राजनीतिक शक्ति को मद्रास और कर्नाटक में अंग्रेजी स्थिति के लिए सुरक्षा खतरे के रूप में देखते हैं। चर्चा करें।',
      subject: 'Modern History',
      marks: 10
    }
  ];

  const handleGrade = async () => {
    if (!answer.trim()) return;
    setLoading(true);
    setFeedback(null);
    
    try {
        const prompt = `Act as a strict UPSC examiner. Grade the following answer out of 10 and provide brief feedback in bullet points. Question: "${selectedQuestion?.question}" Answer: "${answer}"`;
        const result = await generateChatMessage([], prompt); 
        setFeedback(result);
    } catch (e) {
        setFeedback("Error generating feedback. Please try again.");
    } finally {
        setLoading(false);
    }
  };

  // If a question is selected, show the Answer Writing Interface (Old Grader UI)
  if (selectedQuestion) {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
                <button 
                onClick={() => setSelectedQuestion(null)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-600 dark:text-slate-300"
                >
                <ArrowLeft size={24} />
                </button>
                <div>
                   <h2 className="text-xl font-bold text-slate-900 dark:text-white">Answer Writing</h2>
                   <p className="text-xs text-slate-500">{selectedQuestion.subject} • {selectedQuestion.marks} Marks</p>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm mb-6">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">{selectedQuestion.question}</h3>
                
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Input */}
                    <div className="flex flex-col h-full">
                        <textarea 
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Write your answer here..." 
                        className="flex-1 w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm resize-none focus:outline-none focus:border-blue-500 dark:text-white mb-4 min-h-[300px]"
                        ></textarea>
                        <button 
                        onClick={handleGrade}
                        disabled={loading || !answer.trim()}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                        {loading ? <RefreshCw className="animate-spin" size={16} /> : <Award size={16} />}
                        Submit for Grading
                        </button>
                    </div>

                    {/* Output */}
                    <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-700 h-full">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <Check className="text-green-500" size={20} /> AI Evaluation
                        </h3>
                        {loading ? (
                            <div className="h-64 flex flex-col items-center justify-center text-slate-400 animate-pulse">
                                <Award size={48} className="mb-4 opacity-50" />
                                <p>Analyzing your answer...</p>
                            </div>
                        ) : feedback ? (
                            <div className="prose prose-sm prose-slate dark:prose-invert max-w-none">
                                <div className="whitespace-pre-wrap">{feedback}</div>
                            </div>
                        ) : (
                            <div className="h-64 flex flex-col items-center justify-center text-slate-400 text-center text-sm">
                                <AlertCircle size={48} className="mb-4 opacity-20" />
                                <p>Submit your answer to receive<br/>instant AI feedback and scoring.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
  }

  // Default List View
  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-20">
         <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="text-slate-600 dark:text-slate-300">
               <ArrowLeft size={24} />
            </button>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">AI Grader</h1>
         </div>
         <button className="p-2 rounded-full border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
            <Languages size={20} />
         </button>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-[60px] z-10">
         {tabs.map(tab => (
            <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`flex-shrink-0 px-6 py-4 text-sm font-semibold relative transition-colors whitespace-nowrap ${
                  activeTab === tab 
                  ? 'text-blue-600 dark:text-blue-400' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
               }`}
            >
               {tab}
               {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-t-full mx-6"></div>}
            </button>
         ))}
      </div>

      {/* Filters */}
      <div className="p-4 flex items-center justify-between gap-4">
         <div className="relative">
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm">
               All Subjects <ChevronDown size={16} />
            </button>
         </div>
         <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-full flex text-xs font-semibold">
            <button 
               onClick={() => setActiveFilter('Live')}
               className={`px-6 py-1.5 rounded-full transition-colors ${activeFilter === 'Live' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 dark:text-slate-400'}`}
            >
               Live
            </button>
            <button 
               onClick={() => setActiveFilter('Upcoming')}
               className={`px-6 py-1.5 rounded-full transition-colors ${activeFilter === 'Upcoming' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 dark:text-slate-400'}`}
            >
               Upcoming
            </button>
         </div>
      </div>

      {/* Questions List */}
      <div className="p-4 space-y-4 pb-20">
         {questions.map((q) => (
            <div key={q.id} className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
               <div className="flex justify-between items-start mb-3">
                  <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase flex items-center gap-1">
                     <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span> {q.status}
                  </div>
                  <div className="text-xs font-medium text-blue-600 dark:text-blue-400 flex items-center gap-1">
                     Ends in <span className="font-mono font-bold">{q.endTime}</span>
                  </div>
               </div>

               <h3 className="font-medium text-slate-800 dark:text-slate-200 text-sm leading-relaxed mb-1">
                  {q.question}
               </h3>
               
               <button className="text-blue-600 text-xs font-medium mb-4 hover:underline">read more</button>

               <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-700">
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                     <span>{q.subject}</span>
                     <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                     <span>{q.marks} Marks</span>
                  </div>
                  <button 
                     onClick={() => setSelectedQuestion(q)}
                     className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-bold hover:gap-2 transition-all"
                  >
                     Start <ArrowRight size={16} />
                  </button>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};

export default StudentGrader;
