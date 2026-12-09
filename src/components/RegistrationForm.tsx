import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { formatZodErrors, isBot } from "@/lib/validation";
import { virtualMeeting, virtualRegistrationSchema } from "@/lib/virtualMeeting";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const emptyForm = { firstName: "", lastName: "", email: "", grade: "", school: "", questions: "" };

const RegistrationForm = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [data, setData] = useState(emptyForm);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const close = () => {
    if (submitting) return;
    onClose();
    setData(emptyForm);
    setHoneypot("");
    setSubmitted(false);
    setError("");
  };
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting || isBot(honeypot)) return;
    setError("");
    const result = virtualRegistrationSchema.safeParse(data);
    if (!result.success) {
      setError(formatZodErrors(result.error));
      return;
    }
    setSubmitting(true);
    try {
      const { error: saveError } = await supabase.rpc("register_biomedical_innovations", {
        _first_name: result.data.firstName,
        _last_name: result.data.lastName,
        _email: result.data.email,
        _grade: result.data.grade,
        _school: result.data.school,
        _comments: result.data.questions || undefined,
        _website: honeypot,
      });
      if (saveError) throw saveError;
      setSubmitted(true);
      setData(emptyForm);
    } catch {
      setError("Your registration could not be saved. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={open => { if (!open) close(); }}>
      <DialogContent className="w-[calc(100%-2rem)] max-h-[90dvh] overflow-y-auto rounded-xl border-border bg-background">
        <DialogHeader className="pr-6">
          <DialogTitle className="text-2xl text-primary tracking-normal">{submitted ? "Thank you for registering!" : "Register for the Virtual Meeting"}</DialogTitle>
          <DialogDescription className="leading-relaxed">{virtualMeeting.title}. {virtualMeeting.date}, {virtualMeeting.time}. {virtualMeeting.location}.</DialogDescription>
        </DialogHeader>
        {submitted ? (
          <div className="space-y-4">
            <p role="status">Your registration is saved.</p>
            <p className="text-sm text-muted-foreground">The club will email you the Zoom link before the meeting. Please check your personal email, including your spam folder.</p>
            <Button onClick={close} className="w-full">Done</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-muted-foreground">Register with your personal email so the club can provide Zoom access.</p>
            <input name="website" value={honeypot} onChange={e => setHoneypot(e.target.value)} className="absolute h-0 w-0 overflow-hidden opacity-0" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="virtual-first-name" className="text-sm font-medium">First Name (preferred) <span className="text-destructive">*</span></label>
                <Input id="virtual-first-name" required maxLength={100} autoComplete="given-name" value={data.firstName} disabled={submitting} onChange={e => setData({ ...data, firstName: e.target.value })} className="bg-muted" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="virtual-last-name" className="text-sm font-medium">Last Name <span className="text-destructive">*</span></label>
                <Input id="virtual-last-name" required maxLength={100} autoComplete="family-name" value={data.lastName} disabled={submitting} onChange={e => setData({ ...data, lastName: e.target.value })} className="bg-muted" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="virtual-grade" className="text-sm font-medium">Grade Level <span className="text-destructive">*</span></label>
                <select id="virtual-grade" required disabled={submitting} value={data.grade} onChange={e => setData({ ...data, grade: e.target.value })} className="w-full h-10 rounded-md border border-input bg-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select grade</option>
                  {["9", "10", "11", "12"].map(grade => <option key={grade} value={grade}>Grade {grade}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="virtual-school" className="text-sm font-medium">School Name <span className="text-destructive">*</span></label>
                <Input id="virtual-school" required maxLength={200} value={data.school} disabled={submitting} onChange={e => setData({ ...data, school: e.target.value })} className="bg-muted" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="virtual-email" className="text-sm font-medium">Home (Personal) Email <span className="text-destructive">*</span></label>
              <Input id="virtual-email" type="email" required maxLength={255} autoComplete="email" placeholder="john@example.com" value={data.email} disabled={submitting} onChange={e => setData({ ...data, email: e.target.value })} className="bg-muted" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="virtual-comments" className="text-sm font-medium">Any comments or concerns?</label>
              <Textarea id="virtual-comments" rows={3} maxLength={2000} value={data.questions} disabled={submitting} onChange={e => setData({ ...data, questions: e.target.value })} className="bg-muted resize-none" />
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={submitting} className="w-full" size="lg">{submitting && <Loader2 className="animate-spin" />}{submitting ? "Saving..." : "Submit Registration"}</Button>
            <p className="text-xs text-center text-muted-foreground">We use your details to manage this meeting. By registering, you agree to our <Link to="/terms" target="_blank" className="text-accent hover:underline">Terms of Service</Link> and <Link to="/privacy" target="_blank" className="text-accent hover:underline">Privacy Policy</Link>. Students under 18 should have a parent or guardian review them.</p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
export default RegistrationForm;
