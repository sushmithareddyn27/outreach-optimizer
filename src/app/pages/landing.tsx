import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Sparkles, Target, Zap, Github } from "lucide-react";

export function Landing() {
  return (
  <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 oo-animate-fade-in">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center oo-animate-fade-up">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-xl">Outreach Optimizer</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="text-slate-600 hover:text-slate-900 transition-colors">How It Works</a>
            <Link to="/demo" className="text-slate-600 hover:text-slate-900 transition-colors">Demo</Link>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-2">
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm mb-6 oo-animate-fade-up">
              <Sparkles className="w-4 h-4" />
              AI-Powered Outreach
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight oo-animate-fade-up oo-delay-1">
              Turn Cold Outreach into Warm Opportunities
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 leading-relaxed oo-animate-fade-up oo-delay-2">
              AI-powered personalized LinkedIn messages that get replies. Perfect for students looking to connect with professionals.
            </p>
            
            <div className="flex flex-wrap gap-4 oo-animate-fade-up oo-delay-3">
              <Link to="/demo">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                  Try It Now
                  <Zap className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline">
                View Demo
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 shadow-xl oo-animate-slide-in-right oo-delay-1 oo-animate-gradient">
              <div className="bg-white rounded-lg p-6 shadow-lg mb-4 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 will-change-transform">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full" />
                  <div className="flex-1">
                    <div className="h-3 bg-slate-200 rounded w-2/3 mb-2" />
                    <div className="h-2 bg-slate-100 rounded w-1/2" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-slate-100 rounded" />
                  <div className="h-2 bg-slate-100 rounded w-5/6" />
                  <div className="h-2 bg-slate-100 rounded w-4/6" />
                </div>
              </div>
              
              <div className="flex gap-2 justify-end">
                <div className="px-4 py-2 bg-white rounded-lg shadow-md text-sm flex items-center gap-2 hover:-translate-y-0.5 transition-transform duration-300 will-change-transform">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  78% Reply Rate
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full blur-2xl opacity-50 oo-animate-float" />
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-2xl opacity-30 oo-animate-float" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Why Outreach Optimizer?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Leverage AI to craft personalized messages that resonate with professionals and increase your response rates.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 will-change-transform oo-animate-fade-up">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">AI-Powered Personalization</h3>
            <p className="text-slate-600">
              Our AI analyzes professional profiles and crafts personalized messages that stand out.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 will-change-transform oo-animate-fade-up oo-delay-1">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Higher Reply Rates</h3>
            <p className="text-slate-600">
              See predicted reply probability scores and optimize your outreach strategy.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 will-change-transform oo-animate-fade-up oo-delay-2">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Smart Follow-ups</h3>
            <p className="text-slate-600">
              Get automated follow-up message suggestions to keep conversations going.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600">
              Get started in three simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Share Your Details</h3>
              <p className="text-slate-600">
                Tell us about your skills, goals, and the professional you want to reach.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">AI Generates Message</h3>
              <p className="text-slate-600">
                Our AI crafts a personalized, professional message tailored to your outreach.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Copy & Send</h3>
              <p className="text-slate-600">
                Copy the message, review the reply probability, and send with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
  <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-12 md:p-16 text-center text-white shadow-2xl oo-animate-fade-up oo-animate-gradient">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Outreach?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join hundreds of students who are making meaningful connections with professionals.
          </p>
          <Link to="/demo">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 px-8">
              Get Started Free
              <Zap className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-600 text-sm">
              Built for Hackathon Demo • Outreach Optimizer 2026
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-600">
              <span>Team Credits: AI Innovators</span>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
