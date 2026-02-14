import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Copy, Check, Sparkles } from "lucide-react";
import { GeneratedOutput } from "../pages/demo";

interface OutputPanelProps {
  output: GeneratedOutput | null;
  isGenerating: boolean;
}

export function OutputPanel({ output, isGenerating }: OutputPanelProps) {
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedFollowUp, setCopiedFollowUp] = useState(false);

  const copyToClipboard = async (text: string, type: 'message' | 'followup') => {
    await navigator.clipboard.writeText(text);
    if (type === 'message') {
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } else {
      setCopiedFollowUp(true);
      setTimeout(() => setCopiedFollowUp(false), 2000);
    }
  };

  if (isGenerating) {
    return (
      <div className="space-y-6">
        <Card className="p-8 shadow-lg border-slate-200 oo-animate-fade-up">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-6" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Crafting Your Message...</h3>
            <p className="text-slate-600">Our AI is analyzing your inputs and generating a personalized outreach</p>
          </div>
        </Card>

        <Card className="p-8 shadow-lg border-slate-200">
          <div className="space-y-3">
            <div className="h-5 w-1/3 rounded oo-shimmer" />
            <div className="h-3 w-2/3 rounded oo-shimmer" />
            <div className="h-3 w-5/6 rounded oo-shimmer" />
            <div className="h-3 w-4/6 rounded oo-shimmer" />
            <div className="h-3 w-3/6 rounded oo-shimmer" />
          </div>
        </Card>
      </div>
    );
  }

  if (!output) {
    return (
      <div className="space-y-6">
        <Card className="p-8 shadow-lg border-slate-200 border-dashed oo-animate-fade-up">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Ready to Generate</h3>
            <p className="text-slate-600">Fill out the form and click "Generate Smart Message" to see your results</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Generated Message */}
      <Card className="p-8 shadow-lg border-slate-200 oo-animate-fade-up">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-slate-900">Your Optimized Message</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard(output.message, 'message')}
            className="gap-2"
          >
            {copiedMessage ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </Button>
        </div>
        <div className={`bg-slate-50 rounded-lg p-6 whitespace-pre-wrap text-slate-700 leading-relaxed transition-colors ${
          copiedMessage ? 'ring-2 ring-green-300 bg-green-50/40' : ''
        }`}>
          {output.message}
        </div>
      </Card>

      {/* Reply Probability */}
      <Card className="p-8 shadow-lg border-slate-200 bg-gradient-to-br from-blue-50 to-purple-50 oo-animate-fade-up oo-delay-1">
        <h3 className="text-xl font-semibold text-slate-900 mb-6 text-center">Reply Probability Score</h3>
        <div className="flex flex-col items-center">
          <div className="relative w-40 h-40 mb-6">
            <svg className="transform -rotate-90 w-40 h-40">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-slate-200"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={`${2 * Math.PI * 70}`}
                strokeDashoffset={`${2 * Math.PI * 70 * (1 - output.replyProbability / 100)}`}
                className="text-blue-600 transition-all duration-1000"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-slate-900">{output.replyProbability}%</div>
              </div>
            </div>
          </div>
          <div className="text-center">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
              output.replyProbability >= 80 
                ? 'bg-green-100 text-green-700'
                : output.replyProbability >= 60
                ? 'bg-blue-100 text-blue-700'
                : 'bg-yellow-100 text-yellow-700'
            }`}>
              <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
              {output.replyProbability >= 80 ? 'Very High' : output.replyProbability >= 60 ? 'High' : 'Good'} Reply Chance
            </div>
          </div>
        </div>
      </Card>

      {/* Follow-up Message */}
  <Card className="p-8 shadow-lg border-slate-200 oo-animate-fade-up oo-delay-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">1-Week Follow-Up</h3>
            <p className="text-sm text-slate-600 mt-1">Use this if you don't hear back</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard(output.followUpMessage, 'followup')}
            className="gap-2"
          >
            {copiedFollowUp ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </Button>
        </div>
        <div className={`bg-slate-50 rounded-lg p-6 whitespace-pre-wrap text-slate-700 leading-relaxed transition-colors ${
          copiedFollowUp ? 'ring-2 ring-green-300 bg-green-50/40' : ''
        }`}>
          {output.followUpMessage}
        </div>
      </Card>
    </div>
  );
}
