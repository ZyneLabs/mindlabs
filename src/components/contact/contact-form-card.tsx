'use client';

import { useState } from 'react';
import { Button, Input, Label, Textarea, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
import { Send } from 'lucide-react';
import { submitContactForm } from '@/core/services';

export default function ContactFormCard() {
  const [topic, setTopic] = useState('General Inquiry');
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'loading' | null, message: string }>({ type: null, message: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      const fullName = String(formData.get('fullName') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const selectedTopic = topic || String(formData.get('topic') || '').trim() || 'General Inquiry';
      const message = String(formData.get('message') || '').trim();

      setStatus({ 
        type: 'loading', 
        message: 'Sending your message...' 
      });

      const res = await submitContactForm({
        fullName,
        name: fullName,
        email,
        topic: selectedTopic,
        message,
        source: 'Contact Form Card',
      });

      if (res.success) {
        setStatus({
          type: 'success',
          message: res.message || 'Thank you! Your message has been sent successfully.',
        });
        form.reset();
        setTopic('General Inquiry');
      } else {
        setStatus({
          type: 'error',
          message: res.error || 'Failed to send message. Please try again or reach out directly.',
        });
      }
    } catch (err) {
      console.error('Contact form card submission error:', err);
      setStatus({
        type: 'error',
        message: 'An unexpected error occurred. Please try again.',
      });
    }
  };

  return (
    <div className="reveal">
      <div className="bg-card backdrop-blur-2xl border border-border p-8 lg:p-12 rounded-[40px] shadow-2xl transition-colors duration-500">
        <form action="#" method="POST" className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Full Name <span className="text-red-500">*</span></Label>
              <Input 
                name="fullName"
                type="text" 
                required
                className="bg-muted/50 border-border rounded-2xl h-auto py-4 px-6 focus:border-brand-lime"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address <span className="text-red-500">*</span></Label>
              <Input 
                name="email"
                type="email" 
                required
                className="bg-muted/50 border-border rounded-2xl h-auto py-4 px-6 focus:border-brand-lime"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Subject <span className="text-red-500">*</span></Label>
            <Select value={topic} onValueChange={setTopic} defaultValue="General Inquiry" required name="topic">
              <SelectTrigger className="w-full bg-muted/50 border-border rounded-2xl h-auto py-4 px-6 text-foreground focus:ring-0 focus:ring-offset-0 focus:border-brand-lime transition-colors">
                <SelectValue placeholder="Select a topic" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border text-foreground rounded-2xl">
                <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                <SelectItem value="Cloud Solutions">Cloud Solutions</SelectItem>
                <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Message <span className="text-red-500">*</span></Label>
            <Textarea 
              name="message"
              rows={5}
              required
              className="bg-muted/50 border-border rounded-2xl py-4 px-6 focus:border-brand-lime resize-none min-h-[150px]"
            />
          </div>

          <Button 
            type="submit" 
            className="w-full btn-primary h-auto py-4 text-base sm:text-lg font-semibold rounded-full group flex items-center justify-center gap-3 disabled:opacity-50"
            disabled={status.type === 'loading'}
          >
            <span>{status.type === 'loading' ? 'Sending...' : 'Send Message'}</span>
            <Send className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
          </Button>

          {status.type === 'success' && (
            <div className="p-4 rounded-2xl bg-green-500/10 text-green-400 border border-green-500/20 text-center font-bold text-sm animate-in fade-in slide-in-from-bottom-2">
              {status.message}
            </div>
          )}

          {status.type === 'error' && (
            <div className="p-4 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20 text-center font-bold text-sm animate-in fade-in slide-in-from-bottom-2">
              {status.message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
