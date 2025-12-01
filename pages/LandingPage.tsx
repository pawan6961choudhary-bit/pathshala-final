
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, ArrowRight, ShieldCheck, PlayCircle, Users, Award, Facebook, Twitter, Linkedin, MessageCircle, Send, ChevronDown, ChevronUp, Star, Check, Instagram, LogIn } from 'lucide-react';
import AnthemPlayer from '../components/AnthemPlayer';

const LandingPage = () => {
  // FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const educators = [
    { name: "Dr. Siddharth Arora", subject: "Polity", img: "https://ui-avatars.com/api/?name=Siddharth+Arora&background=0D8ABC&color=fff&size=200" },
    { name: "Mrunal Patel", subject: "Economy", img: "https://ui-avatars.com/api/?name=Mrunal+Patel&background=10B981&color=fff&size=200" },
    { name: "Sudarshan Gurjar", subject: "Geography", img: "https://ui-avatars.com/api/?name=Sudarshan+Gurjar&background=F59E0B&color=fff&size=200" },
    { name: "Dr. Mahipal Rathore", subject: "History", img: "https://ui-avatars.com/api/?name=Mahipal+Rathore&background=EF4444&color=fff&size=200" },
    { name: "Arti Chhawari", subject: "History", img: "https://ui-avatars.com/api/?name=Arti+Chhawari&background=8B5CF6&color=fff&size=200" },
    { name: "Madhukar Kotawe", subject: "CSAT", img: "https://ui-avatars.com/api/?name=Madhukar+Kotawe&background=EC4899&color=fff&size=200" }
  ];

  const toppers = [
    { name: "Ishita Kishore", rank: "AIR 1", year: "2022", quote: "PathshalaX's answer writing modules were a game changer for my Mains preparation." },
    { name: "Garima Lohia", rank: "AIR 2", year: "2022", quote: "The consistency of live classes and the quality of notes helped me stay on track." },
    { name: "Uma Harathi N", rank: "AIR 3", year: "2022", quote: "I relied heavily on the mock tests provided here. They are very close to the actual exam pattern." }
  ];

  const faqs = [
    { q: "Is PathshalaX suitable for beginners?", a: "Absolutely. We have Foundation batches specifically designed for students starting from scratch, covering NCERTs to Advanced topics." },
    { q: "Can I watch recorded classes if I miss a live session?", a: "Yes! All live classes are recorded and available on your dashboard within 2 hours of completion for unlimited re-watching." },
    { q: "How are doubts resolved?", a: "We have dedicated doubt-clearing sessions after every major topic, plus a 24/7 AI-powered chat assistant to help you anytime." },
    { q: "Do you provide study material?", a: "Yes, comprehensive PDF notes, mind maps, and monthly current affairs magazines are included with your subscription." }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-600">
            <BookOpen size={28} />
            <span className="font-bold text-xl tracking-tight text-slate-900">PathshalaX</span>
          </div>
          <div className="flex items-center gap-6">
            <button className="text-slate-500 hover:text-blue-600 transition-colors">
              <Search size={20} />
            </button>
            <Link to="/login" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-medium transition-colors px-4 py-2 rounded-lg hover:bg-slate-50">
              <LogIn size={20} />
              <span>Login</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-slate-900 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 animate-[fadeInLeft_1s_ease-out]">
            <div className="inline-block px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-xs font-bold tracking-wider mb-2 border border-blue-500/30">
              #LetsCrackIt
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Prepare for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">UPSC CSE</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl max-w-lg leading-relaxed">
              Crack UPSC CSE with top educators and best classroom experience on India's largest learning platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/login" className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg shadow-blue-600/30">
                Get Started <ArrowRight size={18} />
              </Link>
              <div className="w-full sm:w-auto">
                <AnthemPlayer />
              </div>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md animate-[fadeInRight_1s_ease-out]">
             <div className="aspect-[4/5] bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-3xl p-1 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
               <div className="w-full h-full bg-slate-900 rounded-[22px] overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1470&auto=format&fit=crop" alt="Student" className="w-full h-full object-cover opacity-80" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent">
                     <p className="font-medium text-white text-lg">Live Classes</p>
                     <p className="text-sm text-slate-400">Join thousands of aspirants today.</p>
                  </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">What you'll get</h2>
            <p className="text-slate-500 mt-2">Comprehensive tools for your success</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                <PlayCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Daily Live Classes</h3>
              <p className="text-slate-600 leading-relaxed">Chat with educators, ask questions, answer live polls, and get your doubts cleared - all while the class is going on.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Live Tests & Quizzes</h3>
              <p className="text-slate-600 leading-relaxed">Evaluate your preparation with our regular mock tests and quizzes and get detailed analysis on your performance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Our Methodology</h2>
            <p className="text-slate-500 mt-2">A proven 4-step process to crack the exam</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             {[
                { title: "Learn", desc: "Comprehensive coverage of syllabus by top educators", icon: BookOpen, color: "text-blue-500" },
                { title: "Practice", desc: "Daily answer writing and MCQs to test knowledge", icon: Check, color: "text-green-500" },
                { title: "Revise", desc: "Concise notes and mind maps for quick revision", icon: Star, color: "text-yellow-500" },
                { title: "Succeed", desc: "Personalized mentorship to guide your journey", icon: Award, color: "text-purple-500" }
             ].map((step, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-lg transition-shadow">
                   <div className={`w-16 h-16 mx-auto rounded-full bg-slate-50 flex items-center justify-center mb-4 ${step.color}`}>
                      <step.icon size={28} />
                   </div>
                   <h3 className="font-bold text-lg text-slate-900 mb-2">{step.title}</h3>
                   <p className="text-sm text-slate-500">{step.desc}</p>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* Meet our Educators - UPDATED TO SMALL CIRCLES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-slate-900">Meet our Educators</h2>
             <p className="text-slate-500 mt-2">Learn from the best minds in the country</p>
           </div>
           
           {/* Parallel Horizontal Layout with Circular Icons */}
           <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {educators.map((edu, idx) => (
                 <div key={idx} className="flex flex-col items-center group cursor-pointer">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-slate-100 shadow-md group-hover:scale-110 group-hover:border-blue-500 transition-all duration-300">
                       <img src={edu.img} alt={edu.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-center mt-3">
                       <h3 className="font-semibold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">{edu.name}</h3>
                       <p className="text-xs text-slate-500">{edu.subject}</p>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* What our toppers say */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-bold">What our Toppers say</h2>
             <p className="text-slate-400 mt-2">Real stories of success and determination</p>
           </div>

           <div className="grid md:grid-cols-3 gap-8">
              {toppers.map((topper, idx) => (
                 <div key={idx} className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-colors">
                    <div className="flex items-center gap-1 text-yellow-500 mb-6">
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                    </div>
                    <p className="text-slate-300 mb-6 leading-relaxed italic">"{topper.quote}"</p>
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-xl font-bold text-blue-400">
                          {topper.name.charAt(0)}
                       </div>
                       <div>
                          <h4 className="font-bold text-white">{topper.name}</h4>
                          <p className="text-xs text-blue-400 font-medium">{topper.rank}, CSE {topper.year}</p>
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
         <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
               <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
            </div>
            
            <div className="space-y-4">
               {faqs.map((item, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200">
                     <button 
                        onClick={() => toggleFaq(idx)}
                        className="w-full flex items-center justify-between p-6 bg-white hover:bg-slate-50 transition-colors text-left"
                     >
                        <span className="font-semibold text-slate-800">{item.q}</span>
                        {openFaq === idx ? <ChevronUp className="text-blue-600" size={20} /> : <ChevronDown className="text-slate-400" size={20} />}
                     </button>
                     {openFaq === idx && (
                        <div className="px-6 pb-6 bg-white text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                           {item.a}
                        </div>
                     )}
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Footer / Join Us */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                <div className="space-y-6 max-w-lg">
                    <div className="flex items-center gap-2 text-slate-900 mb-4">
                        <BookOpen size={32} className="text-blue-600" />
                        <span className="font-bold text-2xl">PathshalaX</span>
                    </div>
                    <p className="text-slate-600">Join the revolution in education. Connect with us on social media for daily updates and free resources.</p>
                    
                    {/* Social Icons */}
                    <div className="flex flex-wrap gap-4">
                        <a href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-600 hover:text-green-500 shadow-sm hover:shadow transition-all" title="WhatsApp">
                          <MessageCircle size={20}/>
                        </a>
                        <a href="https://t.me/pathshalax" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-600 hover:text-blue-500 shadow-sm hover:shadow transition-all" title="Telegram">
                          <Send size={20}/>
                        </a>
                        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-600 hover:text-blue-600 shadow-sm hover:shadow transition-all" title="Facebook">
                          <Facebook size={20}/>
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-600 hover:text-blue-400 shadow-sm hover:shadow transition-all" title="Twitter/X">
                          <Twitter size={20}/>
                        </a>
                        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-600 hover:text-blue-700 shadow-sm hover:shadow transition-all" title="LinkedIn">
                          <Linkedin size={20}/>
                        </a>
                         <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-600 hover:text-pink-600 shadow-sm hover:shadow transition-all" title="Instagram">
                          <Instagram size={20}/>
                        </a>
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-6">
                    <div className="flex flex-col items-center text-center space-y-2 group cursor-pointer">
                        <div className="w-20 h-20 rounded-full bg-white shadow-md p-1 overflow-hidden group-hover:scale-110 transition-transform">
                            <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1470&auto=format&fit=crop" alt="Interactive" className="w-full h-full object-cover rounded-full" />
                        </div>
                        <span className="text-xs font-medium text-slate-700">Interactive<br/>Live Classes</span>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-2 group cursor-pointer">
                        <div className="w-20 h-20 rounded-full bg-white shadow-md p-1 overflow-hidden group-hover:scale-110 transition-transform">
                            <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1374&auto=format&fit=crop" alt="Educators" className="w-full h-full object-cover rounded-full" />
                        </div>
                        <span className="text-xs font-medium text-slate-700">Top<br/>Educators</span>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-2 group cursor-pointer">
                        <div className="w-20 h-20 rounded-full bg-white shadow-md p-1 overflow-hidden group-hover:scale-110 transition-transform">
                            <img src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1471&auto=format&fit=crop" alt="Syllabus" className="w-full h-full object-cover rounded-full" />
                        </div>
                        <span className="text-xs font-medium text-slate-700">Comprehensive<br/>Syllabus</span>
                    </div>
                </div>
            </div>
            <div className="mt-16 pt-8 border-t border-slate-200 text-center text-slate-500 text-sm">
                &copy; {new Date().getFullYear()} PathshalaX. All rights reserved. Made by Jai Sharma.
            </div>
        </div>
      </section>
      
      {/* CSS Animations */}
      <style>{`
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
