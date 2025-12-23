import { Clock, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface HistoryItem {
  id: string;
  problem: string;
  timestamp: Date;
  solution?: string;
}

interface HistorySidebarProps {
  history: HistoryItem[];
  onSelectProblem: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

export function HistorySidebar({ history, onSelectProblem, onClearHistory }: HistorySidebarProps) {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-charcoal/10">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-display text-xl font-bold text-charcoal">
            History
          </h2>
          {history.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearHistory}
              className="text-charcoal/50 hover:text-orange hover:bg-orange/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
        <p className="font-body text-sm text-charcoal/60">
          {history.length} problem{history.length !== 1 ? 's' : ''} solved
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          {history.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 mx-auto text-charcoal/20 mb-3" />
              <p className="font-body text-sm text-charcoal/50">
                No problems solved yet
              </p>
            </div>
          ) : (
            history.map((item) => (
              <Card
                key={item.id}
                className="p-4 border border-charcoal/10 rounded-xl bg-white hover:border-teal hover:shadow-[0_4px_16px_rgba(13,115,119,0.1)] transition-all duration-200 cursor-pointer group"
                onClick={() => onSelectProblem(item)}
              >
                <div className="font-mono text-sm text-charcoal line-clamp-2 mb-2 group-hover:text-teal transition-colors">
                  {item.problem}
                </div>
                <div className="flex items-center text-xs text-charcoal/50 font-body">
                  <Clock className="w-3 h-3 mr-1" />
                  {formatTime(item.timestamp)}
                </div>
              </Card>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
