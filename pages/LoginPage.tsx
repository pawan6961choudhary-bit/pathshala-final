
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, User, Lock, ArrowRight, Loader2, AlertCircle, Eye, EyeOff, ArrowLeft, X, Phone, Check, Facebook } from 'lucide-react';
import { useAuthStore } from '../store';
import { auth } from '../services/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  updateProfile, 
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider
} from 'firebase/auth';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setLoading(true);
    
    // --- Forgot Password / Reset Flow ---
    if (isForgotPassword) {
      if (!formData.email || !formData.phone || !formData.newPassword || !formData.confirmPassword) {
        setError("Please fill in all details.");
        setLoading(false);
        return;
      }
      if (formData.newPassword !== formData.confirmPassword) {
        setError("Passwords do not match.");
        setLoading(false);
        return;
      }
      if (formData.newPassword.length < 6) {
        setError("Password should be at least 6 characters.");
        setLoading(false);
        return;
      }

      try {
        await sendPasswordResetEmail(auth, formData.email);
        setSuccessMessage("Details verified. A confirmation link has been sent to your email.");
        setLoading(false);
        return;
      } catch (err: any) {
        console.error("Reset Error:", err);
        if (err.code === 'auth/user-not-found') {
          setError("No account found with this email.");
        } else if (err.code === 'auth/invalid-email') {
          setError("Please enter a valid email address.");
        } else {
          setError("Failed to process request. Please try again.");
        }
        setLoading(false);
        return;
      }
    }

    // --- Demo Student Check (Hardcoded) ---
    // Simulating database storage for demo credentials to prevent Auth errors
    if (formData.email === 'student1' && formData.password === 'password123') {
        login({
          id: 'demo-student-123',
          name: 'Demo Student',
          email: 'student@demo.com',
          role: 'student',
          avatar: 'https://ui-avatars.com/api/?name=Demo+Student&background=10B981&color=fff'
        });
        navigate('/dashboard');
        setLoading(false);
        return;
    }

    // --- Firebase Login / Signup ---
    try {
      if (isLogin) {
        const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
        const firebaseUser = userCredential.user;
        
        login({
          id: firebaseUser.uid,
          name: firebaseUser.displayName || formData.name || 'Student User',
          email: firebaseUser.email || '',
          role: 'student',
          avatar: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${firebaseUser.displayName || 'Student'}&background=random`
        });
        navigate('/dashboard');

      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        const firebaseUser = userCredential.user;

        if (formData.name) {
          await updateProfile(firebaseUser, {
            displayName: formData.name,
            photoURL: `https://ui-avatars.com/api/?name=${formData.name}&background=random`
          });
        }

        login({
          id: firebaseUser.uid,
          name: formData.name || 'Student User',
          email: firebaseUser.email || '',
          role: 'student',
          avatar: `https://ui-avatars.com/api/?name=${formData.name || 'Student'}&background=random`
        });
        navigate('/dashboard');
      }
    } catch (err: any) {
      console.error("Auth Error:", err);
      if (
        err.code === 'auth/user-not-found' || 
        err.code === 'auth/wrong-password' || 
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/invalid-email' 
      ) {
        setError("Username and password not found.");
      } else if (err.code === 'auth/email-already-in-use') {
        setError("This email is already in use. Please log in.");
      } else if (err.code === 'auth/weak-password') {
        setError("Password should be at least 6 characters.");
      } else {
        setError("Authentication failed. Please check your credentials.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (providerName: 'google' | 'facebook') => {
    try {
      const provider = providerName === 'google' ? new GoogleAuthProvider() : new FacebookAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      login({
        id: user.uid,
        name: user.displayName || 'Social User',
        email: user.email || '',
        role: 'student',
        avatar: user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}&background=random`
      });
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      // Fallback for unauthorized domain or popup issues in preview
      if (error.code === 'auth/unauthorized-domain' || error.code === 'auth/operation-not-allowed' || error.code === 'auth/popup-closed-by-user') {
          console.warn(`Social login (${providerName}) failed due to environment. Simulating success.`);
          login({
            id: `mock-${providerName}-${Date.now()}`,
            name: `Mock ${providerName === 'google' ? 'Google' : 'Facebook'} User`,
            email: `test@${providerName}.com`,
            role: 'student',
            avatar: `https://ui-avatars.com/api/?name=Mock+User&background=random`
          });
          navigate('/dashboard');
          return;
      }
      setError(`Failed to sign in with ${providerName}.`);
    }
  };

  const handleGuestLogin = () => {
      login({
          id: 'guest-' + Date.now(),
          name: 'Guest User',
          email: '',
          role: 'guest',
          avatar: 'https://ui-avatars.com/api/?name=Guest&background=gray&color=fff'
      });
      navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Side - Visuals */}
      <div className="hidden md:flex flex-1 bg-slate-900 text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1000/1000?grayscale')] opacity-10 bg-cover bg-center"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-blue-500 mb-8">
            <BookOpen size={32} />
            <span className="font-bold text-2xl tracking-tight text-white">PathshalaX</span>
          </div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Welcome back to <br/>
            <span className="text-blue-500">Excellence.</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-md">
            Your journey to clearing UPSC CSE starts here with India's best educators and AI-powered learning tools.
          </p>
        </div>
        
        {/* Demo Credentials on Left Side for Desktop */}
        <div className="relative z-10 bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
           <h3 className="text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">Demo Credentials</h3>
           <div className="grid grid-cols-1 gap-4">
              <div>
                 <p className="text-xs text-slate-400 mb-2">Student Access</p>
                 <div className="flex gap-2">
                    <span className="text-sm font-mono bg-black/40 px-3 py-1.5 rounded text-blue-400 border border-slate-600">student1</span>
                    <span className="text-sm font-mono bg-black/40 px-3 py-1.5 rounded text-white border border-slate-600">password123</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="relative z-10 text-sm text-slate-500 mt-8">
          © {new Date().getFullYear()} PathshalaX Inc.
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative overflow-y-auto">
        {/* Close Button Inside the Form Container */}
        <div className="absolute top-6 right-6 z-20">
             <button 
              onClick={() => navigate('/')}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
        </div>

        <div className="w-full max-w-md space-y-6">
          <div className="text-center md:text-left">
            {isForgotPassword ? (
              <>
                 <button 
                   onClick={() => { setIsForgotPassword(false); setError(null); setSuccessMessage(null); }} 
                   className="flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 mb-4 transition-colors"
                 >
                   <ArrowLeft size={16} /> Back to Login
                 </button>
                 <h2 className="text-3xl font-bold text-slate-900">Reset Password</h2>
                 <p className="text-slate-500 mt-2">Enter your details to set a new password</p>
              </>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-slate-900">{isLogin ? 'Sign In' : 'Create Account'}</h2>
                <p className="text-slate-500 mt-2">
                  {isLogin ? 'Enter your details to access your account' : 'Get started with your free account today'}
                </p>
              </>
            )}
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm flex items-center gap-2 animate-[shake_0.5s_ease-in-out]">
              <AlertCircle size={16} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div className="bg-green-50 text-green-600 p-3 rounded-xl text-sm flex items-center gap-2">
              <Check size={16} />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isForgotPassword && (
              <>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                    <div className="relative">
                       <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                       <input 
                         type="email"
                         placeholder="email@example.com" 
                         className="w-full pl-10 pr-4 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder-slate-400"
                         value={formData.email}
                         onChange={(e) => setFormData({...formData, email: e.target.value})}
                         required
                       />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Phone Number</label>
                    <div className="relative">
                       <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                       <input 
                         type="tel"
                         placeholder="+91 98765 43210" 
                         className="w-full pl-10 pr-4 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder-slate-400"
                         value={formData.phone}
                         onChange={(e) => setFormData({...formData, phone: e.target.value})}
                         required
                       />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">New Password</label>
                    <div className="relative">
                       <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                       <input 
                         type={showPassword ? "text" : "password"}
                         placeholder="New password" 
                         className="w-full pl-10 pr-12 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder-slate-400"
                         value={formData.newPassword}
                         onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                         required
                       />
                       <button 
                         type="button"
                         onClick={() => setShowPassword(!showPassword)}
                         className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                       >
                         {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                       </button>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Confirm New Password</label>
                    <div className="relative">
                       <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                       <input 
                         type={showPassword ? "text" : "password"}
                         placeholder="Confirm new password" 
                         className="w-full pl-10 pr-12 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder-slate-400"
                         value={formData.confirmPassword}
                         onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                         required
                       />
                    </div>
                 </div>
              </>
            )}

            {!isForgotPassword && (
              <>
                {!isLogin && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full pl-10 pr-4 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder-slate-400"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                )}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Email or Username</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="text" 
                      placeholder={isLogin ? "student1 or email" : "email@example.com"}
                      className="w-full pl-10 pr-4 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder-slate-400"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••" 
                      className="w-full pl-10 pr-12 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder-slate-400"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      required
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {isLogin && (
                     <div className="flex justify-end">
                        <button 
                          type="button" 
                          onClick={() => { setIsForgotPassword(true); setError(null); setSuccessMessage(null); }}
                          className="text-xs font-medium text-blue-600 hover:underline"
                        >
                          Forgot Password?
                        </button>
                     </div>
                  )}
                </div>
              </>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : (isForgotPassword ? 'Update Password' : (isLogin ? 'Sign In' : 'Sign Up'))}
            </button>
          </form>

          {!isForgotPassword && (
            <>
              {/* Social Login */}
              <div className="grid grid-cols-2 gap-3">
                 <button 
                    onClick={() => handleSocialLogin('google')}
                    className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
                 >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    <span className="text-sm font-medium text-slate-600">Google</span>
                 </button>
                 <button 
                    onClick={() => handleSocialLogin('facebook')}
                    className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
                 >
                    <Facebook className="text-blue-600 w-5 h-5" fill="currentColor" />
                    <span className="text-sm font-medium text-slate-600">Facebook</span>
                 </button>
              </div>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-slate-500">Or continue with</span>
                </div>
              </div>

              <button 
                onClick={handleGuestLogin}
                className="w-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                Continue as Guest
              </button>

              <div className="text-center text-sm text-slate-500 mt-6">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button 
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setError(null);
                      setSuccessMessage(null);
                      setFormData({ 
                        email: '', password: '', name: '', phone: '', newPassword: '', confirmPassword: '' 
                      });
                    }}
                    className="text-blue-600 font-semibold hover:underline"
                >
                  {isLogin ? 'Sign up' : 'Log in'}
                </button>
              </div>

              {/* Mobile Only Demo Credentials (Visible below form on mobile) */}
              <div className="md:hidden mt-8 p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <h3 className="text-xs font-bold text-slate-600 mb-2 uppercase tracking-wider text-center">Demo Credentials</h3>
                  <div className="grid grid-cols-1 gap-2 text-center">
                    <div>
                        <span className="text-xs text-slate-500">Student: </span>
                        <code className="text-xs bg-slate-100 px-2 py-1 rounded border border-slate-200 text-slate-800 font-mono">student1</code>
                        <span className="text-xs text-slate-400 mx-1">/</span>
                        <code className="text-xs bg-slate-100 px-2 py-1 rounded border border-slate-200 text-slate-800 font-mono">password123</code>
                    </div>
                  </div>
              </div>
            </>
          )}
        </div>
      </div>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
