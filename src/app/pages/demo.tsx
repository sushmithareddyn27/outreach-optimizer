import { useState } from "react";
import { Link } from "react-router";
import { Sparkles, ArrowLeft } from "lucide-react";
import { InputForm } from "../components/input-form";
import { OutputPanel } from "../components/output-panel";
import { Button } from "../components/ui/button";

export interface OutreachData {
  skills: string[];
  careerGoal: string;
  targetRole: string;
  targetBio: string;
  intent: string;
  tone: string;
}

export interface GeneratedOutput {
  message: string;
  replyProbability: number;
  followUpMessage: string;
}

export function Demo() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState<GeneratedOutput | null>(null);

  const handleGenerate = async (data: OutreachData) => {
    setIsGenerating(true);
    
    // Simulate API call with delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock AI-generated output
    const mockOutput: GeneratedOutput = {
      message: generateMockMessage(data),
      replyProbability: Math.floor(Math.random() * 20) + 70, // 70-90%
      followUpMessage: generateMockFollowUp(data),
    };
    
    setOutput(mockOutput);
    setIsGenerating(false);
  };

  return (
  <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white oo-animate-fade-in">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          
          <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center oo-animate-fade-up">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-xl">Outreach Optimizer</span>
          </div>
          
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
  <div className="text-center mb-12 oo-animate-fade-up">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Generate Your Perfect Outreach Message
          </h1>
          <p className="text-lg text-slate-600">
            Fill in your details and let AI craft a personalized message
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <InputForm onGenerate={handleGenerate} isGenerating={isGenerating} />
          <OutputPanel output={output} isGenerating={isGenerating} />
        </div>
      </main>
    </div>
  );
}

// Helper functions to generate mock content
function generateMockMessage(data: OutreachData): string {
  const greetings = ["Hi", "Hello", "Hey"];
  const greeting = greetings[Math.floor(Math.random() * greetings.length)];
  
  let toneStyle = "";
  if (data.tone === "formal") {
    toneStyle = "I hope this message finds you well. ";
  } else if (data.tone === "confident") {
    toneStyle = "I've been following your work and I'm impressed. ";
  } else {
    toneStyle = "I hope you're doing well! ";
  }
  
  const skillsText = data.skills.length > 0 
    ? `I'm currently developing my skills in ${data.skills.slice(0, 2).join(" and ")}.`
    : "I'm actively building my professional skill set.";
  
  return `${greeting},

${toneStyle}I'm a student passionate about ${data.careerGoal || "technology and innovation"}, and I noticed your background in ${data.targetRole || "your field"}.

${skillsText} I'm particularly interested in ${data.intent.toLowerCase()} opportunities, and I believe your experience would provide valuable insights for my journey.

Would you be open to a brief conversation? I'd love to learn about your path and get your perspective on breaking into ${data.targetRole || "the industry"}.

Thank you for considering my request!

Best regards`;
}

function generateMockFollowUp(data: OutreachData): string {
  return `Hi again,

I wanted to follow up on my previous message about ${data.intent.toLowerCase()}. I understand you're likely very busy, but I'm genuinely interested in learning from your experience in ${data.targetRole || "your field"}.

I've recently been working on projects involving ${data.skills[0] || "relevant skills"}, and I think a brief conversation would be incredibly valuable for my growth.

Would you have 15 minutes in the coming weeks for a quick chat?

Thanks again for your consideration!`;
}
