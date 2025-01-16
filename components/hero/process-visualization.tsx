"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, FileText, Clock, MessageSquare, Download } from "lucide-react";
import { ProcessStep } from "./process-step";

const processSteps = [
  {
    icon: <FileText className="w-6 h-6 text-white" />,
    title: "Submit design brief",
    description: "Tell us what you need",
  },
  {
    icon: <Clock className="w-6 h-6 text-white" />,
    title: "2-3 day delivery",
    description: "Quick turnaround time",
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-white" />,
    title: "Unlimited revisions",
    description: "Until you're satisfied",
  },
  {
    icon: <Download className="w-6 h-6 text-white" />,
    title: "Get final files",
    description: "Ready to use",
  },
];

const STEP_DURATION = 3000; // 3 seconds per step

export function ProcessVisualization() {
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(true);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isAutoAdvancing) {
      timer = setInterval(() => {
        setActiveStep((current) => {
          if (current === processSteps.length - 1) {
            return 0;
          }
          return current + 1;
        });
      }, STEP_DURATION);
    }

    return () => clearInterval(timer);
  }, [isAutoAdvancing]);

  const resetProcess = () => {
    setActiveStep(0);
    setIsAutoAdvancing(true);
  };

  const handleStepClick = (index: number) => {
    setActiveStep(index);
    setIsAutoAdvancing(false);
  };

  return (
    <div className="bg-black/50 backdrop-blur-lg rounded-2xl p-8 border border-white/10 max-w-md w-full mx-auto">
      <div className="space-y-4 mb-8">
        <AnimatePresence mode="wait">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 10 }}
              animate={{
                opacity: activeStep === index ? 1 : 0.5,
                x: 0,
                scale: activeStep === index ? 1 : 0.98,
              }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ProcessStep
                icon={step.icon}
                title={
                  <span
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 800,
                      fontSize: "1.25rem",
                    }}
                  >
                    {step.title}
                  </span>
                }
                description={
                  <span
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 500,
                      fontSize: "1rem",
                    }}
                  >
                    {step.description}
                  </span>
                }
                isActive={activeStep === index}
                isLast={index === processSteps.length - 1}
                onClick={() => handleStepClick(index)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <motion.button
        className="w-full p-4 bg-[#B8FF02] text-black rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-white transition-colors duration-300"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={resetProcess}
      >
        <RefreshCw className="w-5 h-5" />
        New Design
      </motion.button>
    </div>
  );
}
