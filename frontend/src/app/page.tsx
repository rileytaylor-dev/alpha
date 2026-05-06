"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-indigo-950 to-black flex items-center justify-center p-4">
      <div className="max-w-2xl w-full backdrop-blur-md bg-white/5 p-10 md:p-14 rounded-3xl border border-white/10 shadow-2xl flex flex-col items-center text-center transform transition-all duration-700 hover:scale-[1.01] group hover:bg-white/10 hover:border-white/20">
        
        {/* Animated icon */}
        <div className="mb-10 inline-flex items-center justify-center p-4 bg-indigo-500/10 rounded-full border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.2)] animate-pulse group-hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] group-hover:border-indigo-400/40 transition-all duration-500">
          <svg className="w-10 h-10 text-indigo-400 group-hover:text-indigo-300 transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 mb-6 tracking-tight drop-shadow-lg">
          Something Extraordinary
        </h1>
        <h2 className="text-3xl md:text-5xl font-semibold text-white/90 mb-8 tracking-wide">
          is coming.
        </h2>
        
        <p className="text-lg md:text-xl text-indigo-100/70 mb-12 font-light leading-relaxed max-w-lg">
          We're crafting a revolutionary new experience. Be the first to know when we launch and get exclusive early access.
        </p>
        
        <form className="w-full max-w-md relative flex items-center group/form" onSubmit={(e) => e.preventDefault()}>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-full blur-xl group-hover/form:blur-2xl transition-all duration-500 opacity-50"></div>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="w-full bg-black/60 border border-indigo-500/30 rounded-full py-4 pl-6 pr-36 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-transparent transition-all duration-300 relative z-10 shadow-inner"
            required
          />
          <button 
            type="submit"
            className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium rounded-full px-6 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(79,70,229,0.5)] hover:shadow-[0_0_25px_rgba(79,70,229,0.7)] z-20 overflow-hidden group/btn"
          >
            <span className="relative z-10 flex items-center gap-2">
              Notify Me
              <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </button>
        </form>
        
        <div className="mt-14 flex items-center gap-6 text-indigo-200/40">
          <div className="h-px bg-indigo-500/20 w-12 md:w-24"></div>
          <span className="text-xs font-semibold tracking-widest uppercase">Stay Tuned</span>
          <div className="h-px bg-indigo-500/20 w-12 md:w-24"></div>
        </div>
      </div>
    </main>
  );
}
