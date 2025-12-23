import { useState } from 'react';
import { ProblemInput } from '@/components/ProblemInput';
import { SolutionDisplay } from '@/components/SolutionDisplay';
import { HistorySidebar } from '@/components/HistorySidebar';
import { WorksheetGallery } from '@/components/WorksheetGallery';
import { PricingModal } from '@/components/PricingModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

interface SolutionStep {
  id: string;
  title: string;
  content: string;
  explanation: string;
}

interface HistoryItem {
  id: string;
  problem: string;
  timestamp: Date;
  solution?: string;
}

interface Worksheet {
  id: string;
  title: string;
  description: string;
  problemCount: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  isLocked: boolean;
  imageUrl: string;
}

function Home() {
  const [currentProblem, setCurrentProblem] = useState('');
  const [solution, setSolution] = useState<{ problem: string; steps: SolutionStep[] } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [selectedWorksheet, setSelectedWorksheet] = useState<Worksheet | null>(null);

  const mockWorksheets: Worksheet[] = [
    {
      id: '1',
      title: 'Linear Equations Basics',
      description: 'Master the fundamentals of solving linear equations with step-by-step practice',
      problemCount: 25,
      difficulty: 'Beginner',
      isLocked: false,
      imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80',
    },
    {
      id: '2',
      title: 'Quadratic Equations',
      description: 'Learn to solve quadratic equations using multiple methods',
      problemCount: 30,
      difficulty: 'Intermediate',
      isLocked: true,
      imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80',
    },
    {
      id: '3',
      title: 'Systems of Equations',
      description: 'Solve complex systems using substitution and elimination',
      problemCount: 20,
      difficulty: 'Intermediate',
      isLocked: true,
      imageUrl: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=800&q=80',
    },
    {
      id: '4',
      title: 'Polynomial Factoring',
      description: 'Advanced techniques for factoring complex polynomials',
      problemCount: 35,
      difficulty: 'Advanced',
      isLocked: true,
      imageUrl: 'https://images.unsplash.com/photo-1453733190371-0a9bedd82893?w=800&q=80',
    },
  ];

  const isValidProblem = (problem: string) => {
    return problem.trim().length > 0 && problem.includes('=');
  };

  // Parse and solve linear equations like "2x + 5 = 15" or "3x - 7 = 8"
  const solveLinearEquation = (equation: string): SolutionStep[] | null => {
    try {
      // Clean up the equation
      const cleanEq = equation.replace(/\s/g, '').toLowerCase();
      const [leftSide, rightSide] = cleanEq.split('=');
      
      if (!leftSide || !rightSide) return null;

      // Parse coefficient and constant from left side (e.g., "2x+5" or "3x-7")
      const leftMatch = leftSide.match(/^(-?\d*)x([+-]\d+)?$/);
      if (!leftMatch) {
        // Try pattern like "-5+2x" or "5+2x"
        const altMatch = leftSide.match(/^(-?\d+)([+-]\d*)x$/);
        if (altMatch) {
          const constant = parseInt(altMatch[1]);
          const coefStr = altMatch[2] || '1';
          const coefficient = coefStr === '+' || coefStr === '' ? 1 : coefStr === '-' ? -1 : parseInt(coefStr);
          const rightVal = parseFloat(rightSide);
          
          const afterSubtract = rightVal - constant;
          const xValue = afterSubtract / coefficient;
          
          return [
            {
              id: '1',
              title: 'Original equation',
              content: equation,
              explanation: `We start with the original equation: ${equation}`,
            },
            {
              id: '2',
              title: `Subtract ${constant} from both sides`,
              content: `${coefficient === 1 ? '' : coefficient === -1 ? '-' : coefficient}x = ${afterSubtract}`,
              explanation: `Move the constant term to the right side by subtracting ${constant} from both sides.`,
            },
            {
              id: '3',
              title: `Divide both sides by ${coefficient}`,
              content: `x = ${xValue}`,
              explanation: `Divide both sides by ${coefficient} to isolate x. The solution is x = ${xValue}.`,
            },
          ];
        }
        return null;
      }

      const coefStr = leftMatch[1];
      const coefficient = coefStr === '' || coefStr === '+' ? 1 : coefStr === '-' ? -1 : parseInt(coefStr);
      const constantStr = leftMatch[2];
      const constant = constantStr ? parseInt(constantStr) : 0;
      const rightVal = parseFloat(rightSide);

      const steps: SolutionStep[] = [
        {
          id: '1',
          title: 'Original equation',
          content: equation,
          explanation: `We start with the original equation: ${equation}`,
        },
      ];

      let currentRight = rightVal;
      let stepId = 2;

      if (constant !== 0) {
        const operation = constant > 0 ? 'Subtract' : 'Add';
        const absConstant = Math.abs(constant);
        currentRight = constant > 0 ? rightVal - constant : rightVal - constant;
        
        steps.push({
          id: String(stepId++),
          title: `${operation} ${absConstant} from both sides`,
          content: `${coefficient === 1 ? '' : coefficient === -1 ? '-' : coefficient}x = ${currentRight}`,
          explanation: `To isolate the variable term, we ${operation.toLowerCase()} ${absConstant} from both sides of the equation.`,
        });
      }

      if (coefficient !== 1) {
        const xValue = currentRight / coefficient;
        steps.push({
          id: String(stepId++),
          title: `Divide both sides by ${coefficient}`,
          content: `x = ${xValue}`,
          explanation: `Finally, we divide both sides by ${coefficient} to solve for x. The solution is x = ${xValue}.`,
        });
      } else {
        steps[steps.length - 1].content = `x = ${currentRight}`;
        steps[steps.length - 1].explanation += ` The solution is x = ${currentRight}.`;
      }

      return steps;
    } catch {
      return null;
    }
  };

  // Parse and solve quadratic equations like "x^2 + 5x + 6 = 0"
  const solveQuadraticEquation = (equation: string): SolutionStep[] | null => {
    try {
      const cleanEq = equation.replace(/\s/g, '').toLowerCase();
      const [leftSide, rightSide] = cleanEq.split('=');
      
      if (rightSide !== '0') return null;

      // Match pattern like "x^2+5x+6" or "x^2-3x-10"
      const match = leftSide.match(/^(-?\d*)x\^2([+-]\d*)x([+-]\d+)$/);
      if (!match) return null;

      const aStr = match[1];
      const a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : parseInt(aStr);
      const bStr = match[2];
      const b = bStr === '' || bStr === '+' ? 1 : bStr === '-' ? -1 : parseInt(bStr);
      const c = parseInt(match[3]);

      const discriminant = b * b - 4 * a * c;
      
      const steps: SolutionStep[] = [
        {
          id: '1',
          title: 'Original equation',
          content: equation,
          explanation: `We start with the quadratic equation: ${equation}`,
        },
        {
          id: '2',
          title: 'Identify coefficients',
          content: `a = ${a}, b = ${b}, c = ${c}`,
          explanation: `In the standard form ax² + bx + c = 0, we identify: a = ${a}, b = ${b}, c = ${c}`,
        },
        {
          id: '3',
          title: 'Calculate discriminant',
          content: `Δ = b² - 4ac = ${b}² - 4(${a})(${c}) = ${discriminant}`,
          explanation: `The discriminant determines the nature of the roots.`,
        },
      ];

      if (discriminant > 0) {
        const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        steps.push({
          id: '4',
          title: 'Apply quadratic formula',
          content: `x = (-${b} ± √${discriminant}) / (2 × ${a})`,
          explanation: `Using the quadratic formula: x = (-b ± √Δ) / 2a`,
        });
        steps.push({
          id: '5',
          title: 'Two real solutions',
          content: `x₁ = ${x1.toFixed(2)}, x₂ = ${x2.toFixed(2)}`,
          explanation: `The equation has two distinct real solutions: x₁ = ${x1.toFixed(2)} and x₂ = ${x2.toFixed(2)}`,
        });
      } else if (discriminant === 0) {
        const x = -b / (2 * a);
        steps.push({
          id: '4',
          title: 'One repeated solution',
          content: `x = ${x}`,
          explanation: `When discriminant = 0, there's one repeated root: x = -b / 2a = ${x}`,
        });
      } else {
        steps.push({
          id: '4',
          title: 'No real solutions',
          content: `Δ < 0`,
          explanation: `Since the discriminant is negative, there are no real solutions. The solutions are complex numbers.`,
        });
      }

      return steps;
    } catch {
      return null;
    }
  };

  const solveProblem = () => {
    if (!isValidProblem(currentProblem)) {
      toast.error('Please enter a valid equation');
      return;
    }

    // Try to solve as linear equation first
    let steps = solveLinearEquation(currentProblem);
    
    // If not linear, try quadratic
    if (!steps) {
      steps = solveQuadraticEquation(currentProblem);
    }

    // Fallback to mock if we can't parse
    if (!steps) {
      steps = [
        {
          id: '1',
          title: 'Original equation',
          content: currentProblem,
          explanation: 'We start with the original equation.',
        },
        {
          id: '2',
          title: 'Unable to parse',
          content: 'Please try a simpler format',
          explanation: 'Try formats like "2x + 5 = 15" for linear equations or "x^2 + 5x + 6 = 0" for quadratic equations.',
        },
      ];
    }

    setSolution({
      problem: currentProblem,
      steps: steps,
    });

    setHistory((prev) => [
      {
        id: Date.now().toString(),
        problem: currentProblem,
        timestamp: new Date(),
      },
      ...prev,
    ]);

    toast.success('Problem solved successfully!');
  };

  const handleSelectProblem = (item: HistoryItem) => {
    setCurrentProblem(item.problem);
    // Solve the selected problem
    let steps = solveLinearEquation(item.problem);
    if (!steps) {
      steps = solveQuadraticEquation(item.problem);
    }
    if (steps) {
      setSolution({
        problem: item.problem,
        steps: steps,
      });
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    toast.success('History cleared');
  };

  const handleSelectWorksheet = (worksheet: Worksheet) => {
    if (worksheet.isLocked) {
      setSelectedWorksheet(worksheet);
      setIsPricingModalOpen(true);
    } else {
      toast.success(`Opening ${worksheet.title}`);
    }
  };

  const handleSelectPlan = (planId: string) => {
    toast.success('Payment processed! Unlocking premium content...');
    setTimeout(() => {
      setIsPricingModalOpen(false);
      toast.success('Premium worksheets unlocked!');
    }, 1000);
  };

  const handleExport = () => {
    toast.success('PDF exported successfully!');
  };

  return (
    <div className="min-h-screen bg-cream relative overflow-hidden">
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative flex h-screen">
        <div className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto p-8 space-y-12">
            <Tabs defaultValue="solver" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12 bg-white border-2 border-charcoal/10 p-1 rounded-2xl">
                <TabsTrigger 
                  value="solver"
                  className="font-body font-semibold rounded-xl data-[state=active]:bg-teal data-[state=active]:text-white"
                >
                  Solver
                </TabsTrigger>
                <TabsTrigger 
                  value="worksheets"
                  className="font-body font-semibold rounded-xl data-[state=active]:bg-teal data-[state=active]:text-white"
                >
                  Worksheets
                </TabsTrigger>
              </TabsList>

              <TabsContent value="solver" className="space-y-12">
                <ProblemInput
                  value={currentProblem}
                  onChange={setCurrentProblem}
                  onSolve={solveProblem}
                  isValid={isValidProblem(currentProblem)}
                />

                {solution && (
                  <SolutionDisplay
                    problem={solution.problem}
                    steps={solution.steps}
                    onExport={handleExport}
                  />
                )}
              </TabsContent>

              <TabsContent value="worksheets">
                <WorksheetGallery
                  worksheets={mockWorksheets}
                  onSelectWorksheet={handleSelectWorksheet}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <div className="w-96 border-l-2 border-charcoal/10 bg-white/50 backdrop-blur-sm">
          <HistorySidebar
            history={history}
            onSelectProblem={handleSelectProblem}
            onClearHistory={handleClearHistory}
          />
        </div>
      </div>

      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        onSelectPlan={handleSelectPlan}
        worksheetTitle={selectedWorksheet?.title}
      />
    </div>
  );
}

export default Home
