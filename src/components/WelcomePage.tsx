import { Button } from './ui/button';
import { ArrowRight, Shield, Leaf, Wind, Activity } from 'lucide-react';
import { Card } from './ui/card';

interface WelcomePageProps {
  onGetStarted: () => void;
}

export function WelcomePage({ onGetStarted }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-emerald-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-emerald-400 mb-8">
            <Shield className="h-8 w-8" />
            <h1 className="text-4xl font-bold tracking-tight">EcoSentinel</h1>
          </div>
          <h2 className="text-5xl font-bold text-slate-50">
            Your Personal Environmental Guardian
          </h2>
          <p className="text-xl text-slate-300">
            Monitor, analyze, and protect your environment in real-time with advanced sensor technology
            and intelligent alerts.
          </p>
          <Button 
            onClick={onGetStarted}
            size="lg" 
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-6 text-lg"
          >
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 bg-slate-800/50 border-emerald-500/30 backdrop-blur-sm">
            <Leaf className="h-12 w-12 text-emerald-400 mb-4" />
            <h3 className="text-xl font-semibold text-slate-50 mb-2">
              Environmental Monitoring
            </h3>
            <p className="text-slate-300">
              Track air quality, noise levels, and visual pollution in your surroundings with precision sensors.
            </p>
          </Card>

          <Card className="p-6 bg-slate-800/50 border-emerald-500/30 backdrop-blur-sm">
            <Activity className="h-12 w-12 text-emerald-400 mb-4" />
            <h3 className="text-xl font-semibold text-slate-50 mb-2">
              Real-time Analytics
            </h3>
            <p className="text-slate-300">
              Get instant insights and trends about your environmental conditions with advanced analytics.
            </p>
          </Card>

          <Card className="p-6 bg-slate-800/50 border-emerald-500/30 backdrop-blur-sm">
            <Wind className="h-12 w-12 text-emerald-400 mb-4" />
            <h3 className="text-xl font-semibold text-slate-50 mb-2">
              Smart Alerts
            </h3>
            <p className="text-slate-300">
              Receive intelligent notifications when environmental conditions need your attention.
            </p>
          </Card>
        </div>
      </div>

      {/* Call to Action */}
      <div className="container mx-auto px-4 py-16">
        <Card className="p-8 bg-emerald-500/10 border-emerald-500/30 backdrop-blur-sm">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl font-semibold text-emerald-400">
              Ready to Take Control?
            </h3>
            <p className="text-slate-300 mb-6">
              Join the growing community of environmental guardians and make a difference in your surroundings.
            </p>
            <Button
              onClick={onGetStarted}
              variant="outline"
              className="border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-400"
            >
              Launch Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}