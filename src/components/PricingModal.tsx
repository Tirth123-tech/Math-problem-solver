import { motion } from 'framer-motion';
import { X, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
}

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (planId: string) => void;
  worksheetTitle?: string;
}

const pricingTiers: PricingTier[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$9.99',
    period: '/month',
    features: [
      'Unlimited problem solving',
      'All premium worksheets',
      'Step-by-step explanations',
      'Export to PDF',
      'Priority support',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: '$79.99',
    period: '/year',
    isPopular: true,
    features: [
      'Everything in Monthly',
      'Save 33% annually',
      'Exclusive advanced worksheets',
      'Custom problem sets',
      'Video explanations',
      'Cancel anytime',
    ],
  },
];

export function PricingModal({ isOpen, onClose, onSelectPlan, worksheetTitle }: PricingModalProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative max-w-4xl w-full max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <Card className="bg-cream border-2 border-charcoal/10 rounded-3xl p-8 shadow-2xl">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 text-charcoal/50 hover:text-charcoal hover:bg-charcoal/5"
          >
            <X className="w-6 h-6" />
          </Button>

          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-orange/10 text-orange px-4 py-2 rounded-full font-body font-semibold text-sm mb-4">
              <Sparkles className="w-4 h-4" />
              Premium Access
            </div>
            <h2 className="font-display text-4xl font-bold text-charcoal mb-3">
              Unlock {worksheetTitle || 'All Premium Worksheets'}
            </h2>
            <p className="font-body text-lg text-charcoal/70 max-w-2xl mx-auto">
              Get unlimited access to our entire library of premium worksheets and advanced features
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.id}
                className={`relative p-6 border-2 rounded-2xl transition-all duration-300 ${
                  tier.isPopular
                    ? 'border-teal shadow-[0_8px_32px_rgba(13,115,119,0.2)] scale-105'
                    : 'border-charcoal/10 hover:border-teal/50 hover:shadow-[0_4px_24px_rgba(0,0,0,0.1)]'
                }`}
              >
                {tier.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="bg-teal text-white px-4 py-1 rounded-full font-body font-semibold text-xs">
                      MOST POPULAR
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="font-display text-2xl font-bold text-charcoal mb-2">
                    {tier.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="font-display text-5xl font-bold text-charcoal">
                      {tier.price}
                    </span>
                    <span className="font-body text-lg text-charcoal/60">
                      {tier.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-teal/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-teal" />
                      </div>
                      <span className="font-body text-sm text-charcoal/80">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => onSelectPlan(tier.id)}
                  className={`w-full font-body font-semibold shadow-lg transition-all duration-300 active:scale-95 ${
                    tier.isPopular
                      ? 'bg-teal hover:bg-teal/90 text-white'
                      : 'bg-white border-2 border-charcoal/20 hover:border-teal hover:bg-teal/5 text-charcoal'
                  }`}
                  size="lg"
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>

          <p className="text-center mt-6 font-body text-sm text-charcoal/50">
            No commitment. Cancel anytime. 30-day money-back guarantee.
          </p>
        </Card>
      </motion.div>
    </motion.div>
  );
}
