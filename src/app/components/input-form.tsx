import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { X, Sparkles } from "lucide-react";
import { OutreachData } from "../pages/demo";

interface InputFormProps {
  onGenerate: (data: OutreachData) => void;
  isGenerating: boolean;
}

const SKILL_SUGGESTIONS = [
  "React", "Python", "Machine Learning", "Data Analysis", 
  "UI/UX Design", "Marketing", "Sales", "JavaScript",
  "Product Management", "Business Strategy"
];

export function InputForm({ onGenerate, isGenerating }: InputFormProps) {
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [careerGoal, setCareerGoal] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [targetBio, setTargetBio] = useState("");
  const [intent, setIntent] = useState("networking");
  const [tone, setTone] = useState("balanced");

  const addSkill = (skill: string) => {
    const trimmedSkill = skill.trim();
    if (trimmedSkill && !skills.includes(trimmedSkill)) {
      setSkills([...skills, trimmedSkill]);
      setSkillInput("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({
      skills,
      careerGoal,
      targetRole,
      targetBio,
      intent,
      tone,
    });
  };

  return (
    <Card className="p-8 shadow-lg border-slate-200">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-blue-600" />
          Tell us about your outreach
        </h2>
        <p className="text-slate-600 mt-2">Fill in the details to generate your personalized message</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Skills */}
        <div className="space-y-3">
          <Label htmlFor="skills">Student Skills</Label>
          <div className="space-y-2">
            <Input
              id="skills"
              placeholder="Type a skill and press Enter"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkill(skillInput);
                }
              }}
            />
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="gap-1 pr-1">
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="ml-1 hover:bg-slate-300 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {SKILL_SUGGESTIONS.filter(s => !skills.includes(s)).slice(0, 5).map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => addSkill(suggestion)}
                  className="text-xs px-2 py-1 border border-slate-300 rounded-full hover:bg-slate-100 transition-colors text-slate-600"
                >
                  + {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Career Goal */}
        <div className="space-y-2">
          <Label htmlFor="career-goal">Career Goal</Label>
          <Input
            id="career-goal"
            placeholder="e.g., Software Engineering, Product Management"
            value={careerGoal}
            onChange={(e) => setCareerGoal(e.target.value)}
          />
        </div>

        {/* Target Role */}
        <div className="space-y-2">
          <Label htmlFor="target-role">Target Professional's Role</Label>
          <Input
            id="target-role"
            placeholder="e.g., Senior Product Manager at Google"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
          />
        </div>

        {/* Target Bio */}
        <div className="space-y-2">
          <Label htmlFor="target-bio">Target Professional Bio</Label>
          <Textarea
            id="target-bio"
            placeholder="Paste their LinkedIn bio or a brief description of their background..."
            value={targetBio}
            onChange={(e) => setTargetBio(e.target.value)}
            rows={4}
            className="resize-none"
          />
        </div>

        {/* Outreach Intent */}
        <div className="space-y-2">
          <Label htmlFor="intent">Outreach Intent</Label>
          <Select value={intent} onValueChange={setIntent}>
            <SelectTrigger id="intent">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mentorship">Mentorship</SelectItem>
              <SelectItem value="internship">Internship</SelectItem>
              <SelectItem value="networking">Networking</SelectItem>
              <SelectItem value="career-advice">Career Advice</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tone Selector */}
        <div className="space-y-3">
          <Label>Tone</Label>
          <div className="grid grid-cols-3 gap-2">
            {["formal", "balanced", "confident"].map((toneOption) => (
              <button
                key={toneOption}
                type="button"
                onClick={() => setTone(toneOption)}
                className={`px-4 py-2 rounded-lg border-2 transition-all ${
                  tone === toneOption
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                {toneOption.charAt(0).toUpperCase() + toneOption.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <Button 
          type="submit" 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
          disabled={isGenerating}
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Generate Smart Message
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
