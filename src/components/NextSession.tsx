import { useState } from "react";
import { Calendar, Candy, Clock, Video } from "lucide-react";
import { biomedMeeting } from "@/lib/biomedRegistration";
import { virtualMeeting } from "@/lib/virtualMeeting";
import { Button } from "@/components/ui/button";
import RegistrationForm from "@/components/RegistrationForm";

const NextSession = () => {
  const [showRegistration, setShowRegistration] = useState(false);
  const details = [
    { icon: Calendar, label: "Date", value: virtualMeeting.date },
    { icon: Clock, label: "Time", value: virtualMeeting.time },
    { icon: Video, label: "Location", value: virtualMeeting.location },
  ];
  return (
    <section className="py-8 px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
        <span className="text-primary vote-title-glow">Our Next</span>
        <span className="text-foreground vote-title-glow"> Meetings</span>
      </h2>
      <div className="max-w-lg mx-auto space-y-4">
        <article aria-label="Biomedical Innovations meeting" className="relative rounded-2xl p-5 md:p-6 vote-card-glow text-center overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-36 w-[130%] rounded-full bg-primary/10 blur-3xl" />
          <p className="relative text-[10px] uppercase tracking-widest text-primary mb-2">Virtual meeting</p>
          <h3 className="relative text-xl md:text-2xl font-bold text-foreground tracking-tight leading-tight">{virtualMeeting.title}</h3>
          <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">Explore autonomous blood drawing robots and wearable brain stimulation headsets, plus a quick virtual demo of our hydraulic Mega Cyborg Hand.</p>
          <div className="relative mt-4 space-y-2 text-left">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-2.5 rounded-lg border border-border/60 bg-background/40 px-3 py-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary"><Icon aria-hidden className="h-3.5 w-3.5" /></span>
                <div className="min-w-0"><p className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p><p className="text-sm font-semibold text-foreground">{value}</p></div>
              </div>
            ))}
          </div>
          <Button className="relative mt-5 w-full font-semibold" size="lg" onClick={() => setShowRegistration(true)}>Register Now</Button>
          <p className="relative mt-2 text-xs text-muted-foreground">Registration is required to receive the Zoom link.</p>
        </article>
        <article aria-label="Live Mega Cyborg Hand Demo meeting" className="max-w-md mx-auto rounded-xl border border-border/60 bg-background/40 p-4 text-center">
          <h3 className="text-base font-bold text-foreground">{biomedMeeting.title}</h3>
          <p className="mt-1.5 text-xs text-muted-foreground">Monday, December 14 · {biomedMeeting.time}</p>
          <p className="mt-1 text-xs text-muted-foreground">{biomedMeeting.room}, {biomedMeeting.hallway}</p>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-muted-foreground"><Candy aria-hidden className="h-3 w-3 text-primary" />{biomedMeeting.note}</p>
        </article>
      </div>
      <RegistrationForm isOpen={showRegistration} onClose={() => setShowRegistration(false)} />
    </section>
  );
};
export default NextSession;
