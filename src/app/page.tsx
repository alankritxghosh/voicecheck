"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SampleList } from "@/components/builder/SampleList";
import { FingerprintCard } from "@/components/builder/FingerprintCard";
import { ContentInput } from "@/components/scorer/ContentInput";
import { ScoreDial } from "@/components/scorer/ScoreDial";
import { DimensionalBreakdown } from "@/components/scorer/DimensionalBreakdown";
import { AnnotatedContent } from "@/components/scorer/AnnotatedContent";
import { LoadingState } from "@/components/ui/LoadingState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/store/app";
import { GitBranch, Fingerprint, Activity, AlertCircle } from "lucide-react";
import type { ScoreResult } from "@/types/score";

export default function Home() {
  // Store
  const { 
    fingerprints, 
    addFingerprint, 
    selectedFingerprintId, 
    selectFingerprint 
  } = useAppStore();

  // Local State - Builder
  const [samples, setSamples] = useState<string[]>(["", "", ""]);
  const [fingerprintName, setFingerprintName] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);
  const [lastGenerated, setLastGenerated] = useState<string | null>(null);

  // Local State - Scorer
  const [contentToScore, setContentToScore] = useState("");
  const [isScoring, setIsScoring] = useState(false);
  const [scoreResult, setScoreResult] = useState<ScoreResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Handlers - Builder
  const handleSampleChange = (index: number, value: string) => {
    const newSamples = [...samples];
    newSamples[index] = value;
    setSamples(newSamples);
  };

  const handleAddSample = () => setSamples([...samples, ""]);
  const handleRemoveSample = (index: number) => setSamples(samples.filter((_, i) => i !== index));

  const handleBuildFingerprint = async () => {
    setIsBuilding(true);
    setError(null);
    try {
      const validSamples = samples.filter(s => s.trim().split(/\s+/).length >= 100);
      const res = await fetch("/api/fingerprint", {
        method: "POST",
        body: JSON.stringify({ name: fingerprintName, samples: validSamples }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to build fingerprint");
      addFingerprint(data);
      setLastGenerated(data.id);
      // Reset
      setFingerprintName("");
      setSamples(["", "", ""]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setIsBuilding(false);
    }
  };

  // Handlers - Scorer
  const handleScoreContent = async () => {
    setIsScoring(true);
    setError(null);
    try {
      const selected = fingerprints.find(f => f.id === selectedFingerprintId);
      if (!selected) throw new Error("Please select a fingerprint first");
      
      const res = await fetch("/api/score", {
        method: "POST",
        body: JSON.stringify({ fingerprint: selected, content: contentToScore }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to score content");
      setScoreResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Scoring failed");
    } finally {
      setIsScoring(false);
    }
  };

  const selectedFingerprint = fingerprints.find(f => f.id === (lastGenerated || selectedFingerprintId));
  const canBuild = fingerprintName.length > 0 && samples.filter(s => s.trim().split(/\s+/).length >= 100).length >= 3;

  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="border-b bg-surface/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="text-brand-primary" size={24} strokeWidth={3} />
            <h1 className="text-xl font-bold tracking-tight text-text-primary">VoiceCheck</h1>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com" className="text-text-secondary hover:text-text-primary transition-colors">
              <GitBranch size={20} />
            </a>
            <Button variant="outline" size="sm" className="hidden sm:flex">
              Dark Mode
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 pt-12">
        <Tabs defaultValue="build" className="space-y-12">
          <div className="flex justify-center">
            <TabsList className="grid w-full max-w-md grid-cols-2 bg-surface border">
              <TabsTrigger value="build" className="gap-2">
                <Fingerprint size={16} />
                1. Build Fingerprint
              </TabsTrigger>
              <TabsTrigger value="score" className="gap-2">
                <Activity size={16} />
                2. Score Content
              </TabsTrigger>
            </TabsList>
          </div>

          {error && (
            <div className="bg-score-offbrand/10 border border-score-offbrand/20 p-4 rounded-lg flex items-center gap-3 text-score-offbrand max-w-2xl mx-auto">
              <AlertCircle size={20} />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <TabsContent value="build" className="m-0 focus-visible:ring-0">
            <div className="grid lg:grid-cols-[1fr,380px] gap-12 items-start">
              {/* Left Column: Input */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <h2 className="text-3xl font-extrabold tracking-tight">Define your brand voice</h2>
                  <p className="text-text-secondary leading-relaxed max-w-2xl">
                    Paste 10 pieces of content that represent your brand at its best. 
                    Blog posts, emails, social copy — anything your best writer produced.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-text-secondary">Fingerprint Name</label>
                    <Input 
                      placeholder="e.g. Product Blog Voice" 
                      className="bg-surface border-border h-12 text-lg"
                      value={fingerprintName}
                      onChange={(e) => setFingerprintName(e.target.value)}
                    />
                  </div>
                  
                  <SampleList 
                    samples={samples} 
                    onChange={handleSampleChange}
                    onAdd={handleAddSample}
                    onRemove={handleRemoveSample}
                  />

                  <Button 
                    className="w-full h-14 text-lg font-bold bg-brand-primary hover:bg-brand-primary/90 shadow-lg shadow-brand-primary/20"
                    disabled={!canBuild || isBuilding}
                    onClick={handleBuildFingerprint}
                  >
                    {isBuilding ? "Building..." : "Build Voice Fingerprint"}
                  </Button>
                </div>
              </div>

              {/* Right Column: Preview / Status */}
              <aside className="sticky top-28 space-y-6">
                {isBuilding ? (
                  <div className="bg-surface border rounded-xl p-6 shadow-sm">
                    <LoadingState messages={[
                      "Reading your samples...",
                      "Identifying tone patterns...",
                      "Mapping vocabulary tier...",
                      "Building fingerprint..."
                    ]} />
                  </div>
                ) : selectedFingerprint ? (
                  <FingerprintCard fingerprint={selectedFingerprint} />
                ) : (
                  <div className="bg-surface border-2 border-dashed rounded-xl p-12 text-center space-y-4">
                    <div className="w-12 h-12 bg-text-secondary/5 rounded-full flex items-center justify-center mx-auto">
                      <Fingerprint className="text-text-secondary/40" size={24} />
                    </div>
                    <p className="text-sm text-text-secondary font-medium px-4">
                      Your fingerprint will appear here once generated.
                    </p>
                  </div>
                )}
              </aside>
            </div>
          </TabsContent>

          <TabsContent value="score" className="m-0 focus-visible:ring-0">
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="space-y-8">
                <ContentInput 
                  content={contentToScore}
                  onChange={setContentToScore}
                  fingerprints={fingerprints}
                  selectedId={selectedFingerprintId}
                  onSelectFingerprint={selectFingerprint}
                />
                
                <Button 
                  className="w-full h-14 text-lg font-bold bg-brand-primary hover:bg-brand-primary/90 shadow-lg shadow-brand-primary/20"
                  disabled={!selectedFingerprintId || contentToScore.length < 50 || isScoring}
                  onClick={handleScoreContent}
                >
                  {isScoring ? "Scoring..." : "Score This Content"}
                </Button>
              </div>

              {isScoring ? (
                <div className="bg-surface border rounded-xl p-12 shadow-sm">
                  <LoadingState messages={[
                    "Analyzing rhythm...",
                    "Comparing lexicon...",
                    "Detecting tone drift...",
                    "Calculating final score..."
                  ]} />
                </div>
              ) : scoreResult ? (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid md:grid-cols-[200px,1fr] gap-12 items-center bg-surface border rounded-2xl p-8 shadow-sm">
                    <ScoreDial score={scoreResult.score} />
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary">Verdict</h4>
                        <p className="text-lg font-medium leading-relaxed">{scoreResult.verdict}</p>
                      </div>
                      <DimensionalBreakdown scores={scoreResult.dimensional_scores} />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-text-secondary">Annotated Content</h4>
                    <AnnotatedContent 
                      content={contentToScore} 
                      annotations={scoreResult.annotations} 
                    />
                  </div>

                  <div className="flex justify-center gap-4">
                    <Button variant="outline" onClick={() => setScoreResult(null)}>
                      Score Different Content
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => {
                        if (!scoreResult) return;
                        const report = `
# VoiceCheck Brand Voice Report
**Generated:** ${new Date(scoreResult.scored_at).toLocaleString()}
**Fingerprint ID:** ${scoreResult.fingerprint_id}

## Summary Score: ${scoreResult.score}/100 (${scoreResult.label.toUpperCase()})
**Verdict:** ${scoreResult.verdict}

## Dimensional Breakdown
${Object.entries(scoreResult.dimensional_scores).map(([k, v]) => `- **${k.replace('_', ' ').toUpperCase()}:** ${v}/100`).join('\n')}

## Line-Level Annotations
${scoreResult.annotations.length === 0 ? "_No voice deviations detected._" : scoreResult.annotations.map((a, i) => `
### Annotation ${i + 1} [${a.dimension.toUpperCase()}]
- **Severity:** ${a.severity}
- **Passage:** "${contentToScore.substring(a.start_char, a.end_char)}"
- **Explanation:** ${a.explanation}
`).join('\n')}

---
_Generated by VoiceCheck AI_
`.trim();
                        const blob = new Blob([report], { type: "text/markdown" });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = `voicecheck_report_${new Date().getTime()}.md`;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                      }}
                    >
                      Export Report
                    </Button>
                  </div>
                </div>
              ) : fingerprints.length === 0 ? (
                <div className="bg-surface border-2 border-dashed rounded-2xl p-16 text-center space-y-6">
                  <div className="w-16 h-16 bg-brand-primary/5 rounded-full flex items-center justify-center mx-auto">
                    <Activity className="text-brand-primary/40" size={32} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">No fingerprints yet</h3>
                    <p className="text-text-secondary max-w-sm mx-auto">
                      You need to build a voice fingerprint before you can score any content.
                    </p>
                  </div>
                  <Button variant="default" className="bg-brand-primary" onClick={() => {}}>
                    Go to Builder
                  </Button>
                </div>
              ) : null}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
