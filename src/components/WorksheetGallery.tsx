import { Lock, CheckCircle, BookOpen } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Worksheet {
  id: string;
  title: string;
  description: string;
  problemCount: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  isLocked: boolean;
  imageUrl: string;
}

interface WorksheetGalleryProps {
  worksheets: Worksheet[];
  onSelectWorksheet: (worksheet: Worksheet) => void;
}

export function WorksheetGallery({ worksheets, onSelectWorksheet }: WorksheetGalleryProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-teal/10 text-teal border-teal/20';
      case 'Intermediate':
        return 'bg-orange/10 text-orange border-orange/20';
      case 'Advanced':
        return 'bg-charcoal/10 text-charcoal border-charcoal/20';
      default:
        return 'bg-charcoal/10 text-charcoal border-charcoal/20';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-bold text-charcoal mb-2">
          Practice Worksheets
        </h2>
        <p className="font-body text-lg text-charcoal/70">
          Master algebra with curated problem sets
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {worksheets.map((worksheet) => (
          <Card
            key={worksheet.id}
            className="group relative overflow-hidden border-2 border-charcoal/10 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_32px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            onClick={() => onSelectWorksheet(worksheet)}
          >
            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-teal/5 to-teal/20">
              <img
                src={worksheet.imageUrl}
                alt={worksheet.title}
                className={`w-full h-full object-cover ${
                  worksheet.isLocked ? 'blur-sm opacity-60' : ''
                }`}
              />
              {worksheet.isLocked && (
                <div className="absolute inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-orange shadow-lg flex items-center justify-center">
                    <Lock className="w-8 h-8 text-white" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-display text-xl font-bold text-charcoal group-hover:text-teal transition-colors">
                  {worksheet.title}
                </h3>
                {!worksheet.isLocked && (
                  <CheckCircle className="w-5 h-5 text-teal flex-shrink-0" />
                )}
              </div>

              <p className="font-body text-sm text-charcoal/70 mb-4 line-clamp-2">
                {worksheet.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Badge
                    variant="outline"
                    className={`font-body text-xs ${getDifficultyColor(worksheet.difficulty)}`}
                  >
                    {worksheet.difficulty}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-sm text-charcoal/60 font-body">
                  <BookOpen className="w-4 h-4" />
                  {worksheet.problemCount} problems
                </div>
              </div>

              {worksheet.isLocked && (
                <Button
                  className="w-full mt-4 bg-orange hover:bg-orange/90 text-white font-body font-semibold shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectWorksheet(worksheet);
                  }}
                >
                  <Lock className="w-4 h-4 mr-2" />
                  Unlock Premium
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
