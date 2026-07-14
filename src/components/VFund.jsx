import React, { useEffect, useRef } from 'react';
import { ArrowRight, Zap, Users, CheckCircle, Rocket, Globe2, Layers, ShieldCheck, Cpu, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function VFund() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Add subtle reveal animations
      gsap.utils.toArray('.reveal-up').forEach((elem) => {
        gsap.fromTo(elem, 
          { y: 50, opacity: 0 }, 
          {
            y: 0, 
            opacity: 1, 
            duration: 0.8, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: elem,
              start: 'top 85%',
            }
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#050505] text-white py-32 overflow-hidden border-t border-white/5 relative">
      
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* 1. Hero Statement */}
        <div className="text-center mb-32 reveal-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-blue-400 mb-8">
            <Zap className="w-4 h-4" />
            <span>VijayWiz Investment Arm</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-[72px] font-display font-medium mb-6 tracking-tight leading-[1.1]">
            We invest where content, <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">technology, and AI meet.</span>
          </h2>

          <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            VFund backs early-stage builders in content creation, tech startups, and AI-driven products — spaces we understand because we operate in them ourselves.
          </p>
        </div>

        {/* 2. The Manifesto */}
        <div className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 lg:p-12 reveal-up">
              <h3 className="text-3xl font-display font-medium mb-6">Why VFund Exists</h3>
              <p className="text-white/70 leading-relaxed mb-8 text-lg">
                Most funds pick one lane — they either understand content, or they understand tech, or they understand AI. Rarely all three. But the biggest opportunities right now sit exactly at the intersection: creators building tech products, startups using AI to do more with less, and platforms reshaping how content gets made and distributed.
              </p>
              <p className="text-white/70 leading-relaxed mb-8 text-lg">
                We started VFund because we live in that intersection. We're not investors watching from the outside — we're builders who happen to also write checks.
              </p>

            </div>

            <div className="flex flex-col gap-8 reveal-up">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-10 flex-1">
                <h3 className="text-2xl font-display font-medium mb-4">What Changed</h3>
                <p className="text-white/70 leading-relaxed">
                  AI has collapsed the cost of building. A single creator can now run a media brand that once needed a studio. A two-person startup can ship AI features that once needed a whole ML team. The barrier isn't resources anymore — it's clarity of vision and speed of execution.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-white/10 rounded-3xl p-10 flex-1">
                <h3 className="text-2xl font-display font-medium mb-6">What We Believe</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-white/80"><strong className="text-white">Content is infrastructure.</strong> Founders who understand audience have an unfair advantage.</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-white/80"><strong className="text-white">AI is table stakes.</strong> We look for real problem solving, not just buzzwords.</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-white/80"><strong className="text-white">Small teams, real leverage.</strong> 3 sharp people building fast over a large team building slow.</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-white/80"><strong className="text-white">Founder-first, always.</strong> No forced control. We invest in people we trust.</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 3. What We Look For (Criteria) */}
        <div className="mb-32 reveal-up">
          <h3 className="text-4xl font-display font-medium mb-12 text-center">Investment Criteria</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors">
              <Layers className="w-10 h-10 text-emerald-400 mb-6" />
              <h4 className="text-xl font-bold mb-3">Focus Areas</h4>
              <p className="text-white/60">Content Creation platforms/tools, Tech Startups, and AI Integration products.</p>
            </div>

            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors">
              <Rocket className="w-10 h-10 text-purple-400 mb-6" />
              <h4 className="text-xl font-bold mb-3">Stage</h4>
              <p className="text-white/60">Pre-seed to Seed. We want to be your first serious check.</p>
            </div>

            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors">
              <Users className="w-10 h-10 text-blue-400 mb-6" />
              <h4 className="text-xl font-bold mb-3">Team</h4>
              <p className="text-white/60">Founders building something they personally use or deeply understand.</p>
            </div>

            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors lg:col-span-2">
              <TrendingUp className="w-10 h-10 text-orange-400 mb-6" />
              <h4 className="text-xl font-bold mb-3">Traction</h4>
              <p className="text-white/60">Early users, an audience, or a working prototype — strong execution matters more than a polished deck.</p>
            </div>

            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors">
              <Globe2 className="w-10 h-10 text-cyan-400 mb-6" />
              <h4 className="text-xl font-bold mb-3">Geography</h4>
              <p className="text-white/60">India-first, but entirely open to strong remote/global teams.</p>
            </div>

          </div>
        </div>

        {/* 4. Our Promise to Founders */}
        <div className="mb-32 reveal-up bg-white/5 border border-white/10 rounded-[40px] p-10 lg:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full" />
          
          <h3 className="text-4xl font-display font-medium mb-12 relative z-10">Our Promise to Founders</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 relative z-10 mb-12">
            <div className="flex gap-4">
              <Zap className="w-8 h-8 text-yellow-400 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2">Fast Decisions</h4>
                <p className="text-white/60">Quick yes or quick no, no endless diligence loops for early checks.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <Users className="w-8 h-8 text-blue-400 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2">Direct Access</h4>
                <p className="text-white/60">You talk directly to us, not a committee or an associate.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Globe2 className="w-8 h-8 text-emerald-400 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2">Distribution Help</h4>
                <p className="text-white/60">Access to VijayWiz's audience and content network where relevant.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Cpu className="w-8 h-8 text-purple-400 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2">AI & Product Guidance</h4>
                <p className="text-white/60">Hands-on help thinking through AI integration, not just capital.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <ShieldCheck className="w-8 h-8 text-red-400 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2">No Forced Control</h4>
                <p className="text-white/60">Founders stay founders. We don't push you out.</p>
              </div>
            </div>
          </div>


        </div>

        {/* 5. Closing / CTA */}
        <div className="text-center reveal-up">
          <h2 className="text-4xl md:text-5xl font-display font-medium mb-6">
            Building at the edge of <br className="hidden md:block"/> content, tech, or AI? Let's talk.
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
            If you're an early-stage founder working on a content platform, a tech startup, or an AI-driven product, VFund wants to be your first serious check.
          </p>
          <button className="group inline-flex items-center justify-center gap-2 px-10 py-5 bg-white text-black rounded-full text-lg font-bold hover:bg-gray-100 hover:scale-105 transition-all duration-300">
            Pitch to VFund 
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
