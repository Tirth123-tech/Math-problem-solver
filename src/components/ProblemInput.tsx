import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Calculator, Divide, Square, Radical } from 'lucide-react';

interface ProblemInputProps {
  value: string;
  onChange: (value: string) => void;
  onSolve: () => void;
  isValid: boolean;
}

export function ProblemInput({ value, onChange, onSolve, isValid }: ProblemInputProps) {
  const insertOperation = (op: string) => {
    onChange(value + op);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="font-display text-5xl font-bold text-charcoal">
          Solve Your Math Problem
        </h1>
        <p className="font-body text-lg text-charcoal/70">
          Enter your algebraic equation and get instant step-by-step solutions
        </p>
      </div>

      <div className="relative">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g., 2x + 5 = 15"
          className="font-mono text-2xl min-h-[120px] border-2 border-charcoal/10 focus:border-teal bg-white rounded-2xl p-6 resize-none transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_32px_rgba(0,0,0,0.08)] focus:shadow-[0_4px_32px_rgba(13,115,119,0.15)]"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex gap-2 flex-wrap">
          <Button
            variant="outline"
            size="lg"
            onClick={() => insertOperation('^')}
            className="font-mono border-2 border-charcoal/10 hover:border-teal hover:bg-teal/5 transition-all duration-200"
          >
            x^n
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => insertOperation('√')}
            className="font-mono border-2 border-charcoal/10 hover:border-teal hover:bg-teal/5 transition-all duration-200"
          >
            <Radical className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => insertOperation('/')}
            className="font-mono border-2 border-charcoal/10 hover:border-teal hover:bg-teal/5 transition-all duration-200"
          >
            <Divide className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => insertOperation('²')}
            className="font-mono border-2 border-charcoal/10 hover:border-teal hover:bg-teal/5 transition-all duration-200"
          >
            <Square className="w-4 h-4" />
          </Button>
        </div>

        <Button
          onClick={onSolve}
          disabled={!isValid}
          size="lg"
          className="ml-auto bg-teal hover:bg-teal/90 text-white font-body font-semibold px-8 shadow-[0_4px_24px_rgba(13,115,119,0.2)] hover:shadow-[0_4px_32px_rgba(13,115,119,0.3)] transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Calculator className="w-5 h-5 mr-2" />
          Solve Problem
        </Button>
      </div>
    </div>
  );
}
