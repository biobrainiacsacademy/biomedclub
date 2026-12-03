import { useState } from "react";
import { Calendar, Candy, Clock, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import BioMedRegistrationForm from "@/components/BioMedRegistrationForm";
import { biomedMeeting } from "@/lib/biomedRegistration";

const NextSession = () => {
  const [showRegistration, setShowRegistration] = useState(false);

  const details = [
    { icon: Calendar, label: "Date", value: biomedMeeting.date },
    { icon: Clock, label: "Time", value: biomedMeeting.time },
    { icon: MapPin, label: "Location", value: `${biomedMeeting.room}, ${biomedMeeting.hallway}` },
  ];

  return (
    <section className="py-8 px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
        <span className="text-primary vote-title-glow">Our Next</span>
        <span className="text-foreground vote-title-glow"> Meeting</span>
      </h2>

      <div className="max-w-md mx-auto">
        <div className="relative rounded-2xl p-4 md:p-5 vote-card-glow text-center overflow-hidden">
          {/* Ambient corner glow */}
          <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-36 w-[130%] rounded-full bg-primary/10 blur-3xl" />

          <h3 className="relative text-lg md:text-xl font-bold text-foreground tracking-tight">{biomedMeeting.title}</h3>

          {/* Detail rows */}
          <div className="relative mt-4 space-y-2 text-left">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-2.5 rounded-lg border border-border/60 bg-background/40 px-3 py-2 backdrop-blur-sm">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
                  <p className="text-sm font-semibold text-foreground truncate">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Highlights */}
          <div className="relative mt-4">
            <p className="flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-widest text-muted-foreground">
              <Sparkles className="h-3 w-3 text-primary" />
              What we will do
              <Sparkles className="h-3 w-3 text-primary" />
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {biomedMeeting.activities.map((activity) => (
                <span
                  key={activity}
                  className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-medium text-foreground leading-snug"
                >
                  {activity}
                </span>
              ))}
            </div>
            {biomedMeeting.note && (
              <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <Candy className="h-3 w-3 text-primary" />
                {biomedMeeting.note}
              </p>
            )}
          </div>

          <Button onClick={() => setShowRegistration(true)} className="relative mt-5 w-full font-semibold vote-glow motion-reduce:animate-none">Register Now</Button>
          <p className="relative mt-2 text-[11px] text-muted-foreground">Registration is required to attend.</p>
        </div>
      </div>

      <BioMedRegistrationForm isOpen={showRegistration} onClose={() => setShowRegistration(false)} />
    </section>
  );
};

export default NextSession;
