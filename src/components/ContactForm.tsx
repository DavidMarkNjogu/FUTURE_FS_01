"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContactForm } from "@/app/actions";
import { Send, Loader2, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => await submitContactForm(formData),
    null
  );
  
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state]);

  return (
    <div className="glass-card p-8 md:p-12 border border-white/5 mx-auto max-w-2xl relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none" />
      
      <h2 className="text-3xl font-bold text-white mb-2">Let&apos;s talk</h2>
      <p className="text-neutral-400 mb-8">Reach out if you want to collaborate on your next digital experience.</p>
      
      <form ref={formRef} action={formAction} className="space-y-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-neutral-300">Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required
              disabled={isPending}
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all disabled:opacity-50"
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-neutral-300">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required
              disabled={isPending}
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all disabled:opacity-50"
              placeholder="john@example.com"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-neutral-300">Message</label>
          <textarea 
            id="message" 
            name="message" 
            rows={5}
            required
            disabled={isPending}
            className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all resize-none disabled:opacity-50"
            placeholder="Tell me about your project..."
          />
        </div>

        {state && !state.success && (
          <p className="text-red-400 text-sm font-medium animate-in fade-in">{state.error}</p>
        )}

        {state?.success ? (
          <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-300 animate-in zoom-in-95 fade-in duration-300">
            <CheckCircle2 size={20} />
            <p className="font-medium">{state.message}</p>
          </div>
        ) : (
          <button 
            type="submit" 
            disabled={isPending}
            className={`
              w-full sm:w-auto px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2 group disabled:opacity-70
              ${!isPending && "emerald-glow"}
            `}
          >
            {isPending ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Sending...
              </>
            ) : (
              <>
                Send Message <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </>
            )}
          </button>
        )}
      </form>
    </div>
  );
}
