import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface SolutionStep {
  id: string;
  title: string;
  content: string;
  explanation: string;
}

interface SolutionDisplayProps {
  problem: string;
  steps: SolutionStep[];
  onExport?: () => void;
}

export function SolutionDisplay({ problem, steps, onExport }: SolutionDisplayProps) {
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());

  const toggleStep = (stepId: string) => {
    setExpandedSteps((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(stepId)) {
        newSet.delete(stepId);
      } else {
        newSet.add(stepId);
      }
      return newSet;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl font-bold text-charcoal">
          Solution
        </h2>
        <Button
          onClick={onExport}
          variant="outline"
          className="font-body border-2 border-charcoal/10 hover:border-teal hover:bg-teal/5 transition-all duration-200"
        >
          <Download className="w-4 h-4 mr-2" />
          Export PDF
        </Button>
      </div>

      <Card className="p-6 border-2 border-charcoal/10 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
        <div className="font-mono text-xl text-charcoal/60 mb-2">Problem:</div>
        <div className="font-mono text-3xl text-charcoal font-semibold">
          {problem}
        </div>
      </Card>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.3 }}
            >
              <Card
                className="border-2 border-charcoal/10 rounded-2xl overflow-hidden bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_32px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                onClick={() => toggleStep(step.id)}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-teal text-white font-body font-semibold flex items-center justify-center text-sm">
                        {index + 1}
                      </div>
                      <h3 className="font-body font-semibold text-lg text-charcoal">
                        {step.title}
                      </h3>
                    </div>
                    {expandedSteps.has(step.id) ? (
                      <ChevronUp className="w-5 h-5 text-teal" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-charcoal/40" />
                    )}
                  </div>

                  <div className="font-mono text-xl text-charcoal">
                    {step.content}
                  </div>

                  <AnimatePresence>
                    {expandedSteps.has(step.id) && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-4 pt-4 border-t border-charcoal/10"
                      >
                        <p className="font-body text-base text-charcoal/70 leading-relaxed">
                          {step.explanation}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
