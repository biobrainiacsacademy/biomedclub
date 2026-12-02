import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { Reveal, EASE } from "@/lib/motion";

interface StudentReviewsProps {
  onRateClick: () => void;
}

const reviews = [
  {
    text: "This academy has helped me increase my knowledge and interest in biology. The interactive learning, and the way the slides are made, keeps me attentive. If anyone has an interest in biology, I highly suggest learning from here.",
    name: "Viren",
    role: "BioBrainiacs Learner",
  },
  {
    text: "This is one of the most efficient technological websites that I have ever seen. I have found it easy to browse, learned a lot, and got all the answers to my questions that I wanted.",
    name: "Yazman",
    role: "BioBrainiacs Learner",
  },
  {
    text: "You taught me more than my science teacher and helped me with an upcoming test.",
    name: "Dalam",
    role: "BioBrainiacs Learner",
  },
  {
    text: "I like how the organizers are very interactive with their members and include everyone in the labs.",
    name: "Jeevesh",
    role: "BioBrainiacs Learner",
  },
  {
    text: "The club is very amazing because it has very hands-on labs. I learned so much about blood.",
    name: "Shaun",
    role: "BioBrainiacs Learner",
  },
  {
    text: "Great information present within this organization.",
    name: "Sachin",
    role: "BioBrainiacs Learner",
  },
];

const ReviewCard = ({ review }: { review: typeof reviews[0] }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouse = useMousePosition(cardRef as React.RefObject<HTMLElement>);

  return (
    <div
      ref={cardRef}
      className="card-gradient rounded-xl p-6 md:p-8 relative interactive-card group min-h-[240px] md:min-h-[210px] flex flex-col justify-between"
      style={{
        transform: `perspective(600px) rotateX(${mouse.y * -5}deg) rotateY(${mouse.x * 5}deg)`,
        transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <Quote className="w-8 h-8 text-accent/30 absolute top-4 right-4 group-hover:text-accent/50 transition-colors duration-300" />
      <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4 italic">
        "{review.text}"
      </p>
      <div>
        <p className="text-foreground font-semibold">{review.name}</p>
        <p className="text-accent text-xs">{review.role}</p>
      </div>
    </div>
  );
};

const ArrowButton = ({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) => {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "left" ? "Previous review" : "Next review"}
      className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-accent/40 bg-card/60 flex items-center justify-center text-accent hover:bg-accent/15 hover:border-accent hover:scale-110 active:scale-95 transition-all duration-300"
    >
      <Icon className="w-5 h-5 md:w-6 md:h-6" />
    </button>
  );
};

const StudentReviews = ({ onRateClick }: StudentReviewsProps) => {
  const reduce = useReducedMotion();
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);
  const touchX = useRef<number | null>(null);

  const paginate = useCallback((dir: number) => {
    setState(([i]) => [(i + dir + reviews.length) % reviews.length, dir]);
  }, []);

  const goTo = useCallback((target: number) => {
    setState(([i]) => [target, target > i ? 1 : -1]);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") paginate(1);
      if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paginate]);

  const variants = {
    enter: (dir: number) =>
      reduce ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? 70 : -70 },
    center: { opacity: 1, x: 0 },
    exit: (dir: number) =>
      reduce ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? -70 : 70 },
  };

  return (
    <section className="py-8 px-4">
      <Reveal variant="up" distance={32}>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          <span className="text-primary">Student</span>
          <span className="text-foreground"> Reviews</span>
        </h2>

        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="text-4xl font-bold text-primary">5.0</span>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-primary text-primary animate-star-pop" style={{ animationDelay: `${i * 100}ms` }} />
            ))}
          </div>
          <span className="text-muted-foreground text-sm">(7 reviews)</span>
        </div>
      </Reveal>

      <Reveal variant="up" distance={36}>
        <div
          className="flex items-center justify-center gap-3 md:gap-5 max-w-3xl mx-auto mb-5"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) paginate(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <ArrowButton direction="left" onClick={() => paginate(-1)} />

          <div className="flex-1 min-w-0 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={index}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: reduce ? 0.25 : 0.45, ease: EASE }}
              >
                <ReviewCard review={reviews[index]} />
              </motion.div>
            </AnimatePresence>
          </div>

          <ArrowButton direction="right" onClick={() => paginate(1)} />
        </div>
      </Reveal>

      <div className="flex items-center justify-center gap-2 mb-6">
        {reviews.map((review, i) => (
          <button
            key={review.name}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show review from ${review.name}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground/70"
            }`}
          />
        ))}
      </div>

      <Reveal variant="scale" delay={0.15}>
        <div className="text-center">
          <button
            onClick={onRateClick}
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-medium hover:bg-accent/90 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_hsl(180,100%,50%,0.3)] active:scale-95"
          >
            <Star className="w-4 h-4" />
            Rate Us
          </button>
        </div>
      </Reveal>
    </section>
  );
};

export default StudentReviews;
