import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { QUIZ_QUESTIONS, FLAVORS } from "../constants";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import Confetti from "react-confetti";

export default function FlavorQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<typeof FLAVORS[0] | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      // Calculate result
      const counts: Record<string, number> = {};
      newAnswers.forEach(ans => {
        counts[ans] = (counts[ans] || 0) + 1;
      });
      
      const winnerId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
      const winner = FLAVORS.find(f => f.id === winnerId) || FLAVORS[0];
      setResult(winner);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <section id="quiz" className="relative bg-drpepper-maroon py-24 text-drpepper-cream overflow-hidden">
      {showConfetti && <Confetti numberOfPieces={200} recycle={false} colors={['#711F25', '#FFB81C', '#F5F2ED']} />}
      
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          {!result ? (
            <div className="text-center">
              <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-drpepper-gold">
                PERSONALIZED RECOMMENDATION
              </span>
              <h2 className="mb-12 font-heading text-4xl font-bold md:text-5xl">
                WHICH DR PEPPER ARE YOU?
              </h2>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <Card className="border-none bg-white/10 backdrop-blur-md">
                    <CardContent className="p-8">
                      <p className="mb-8 text-xl font-medium text-white">
                        {QUIZ_QUESTIONS[step].question}
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {QUIZ_QUESTIONS[step].options.map((option) => (
                          <Button
                            key={option.text}
                            onClick={() => handleAnswer(option.value)}
                            variant="outline"
                            className="h-auto border-drpepper-cream/20 bg-white/5 py-4 text-lg font-bold text-white hover:bg-drpepper-gold hover:text-drpepper-maroon"
                          >
                            {option.text}
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  <div className="flex justify-center gap-2">
                    {QUIZ_QUESTIONS.map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 w-2 rounded-full transition-all ${
                          i === step ? "w-8 bg-drpepper-gold" : "bg-drpepper-cream/20"
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <h2 className="mb-8 font-heading text-5xl font-bold">IT'S A MATCH!</h2>
              <Card className="overflow-hidden border-none bg-white text-drpepper-maroon shadow-2xl">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-2">
                    <div className="h-64 md:h-full">
                      <img
                        src={result.image}
                        alt={result.name}
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-8 text-left">
                      <span className="mb-2 text-xs font-bold uppercase tracking-widest text-drpepper-gold">
                        YOUR PERFECT FLAVOR
                      </span>
                      <h3 className="mb-4 font-heading text-3xl font-bold">{result.name}</h3>
                      <p className="mb-8 text-muted-foreground">
                        {result.description}
                      </p>
                      <div className="flex flex-col gap-3">
                        <Button className="bg-drpepper-maroon text-drpepper-cream hover:bg-drpepper-maroon-dark">
                          FIND IT NEARBY
                        </Button>
                        <Button variant="outline" onClick={reset} className="border-drpepper-maroon text-drpepper-maroon hover:bg-drpepper-cream">
                          TAKE QUIZ AGAIN
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
