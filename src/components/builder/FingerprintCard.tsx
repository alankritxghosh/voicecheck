import React from "react";
import type { VoiceFingerprint } from "@/types/fingerprint";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, CheckCircle2 } from "lucide-react";

interface FingerprintCardProps {
  fingerprint: VoiceFingerprint;
}

export const FingerprintCard: React.FC<FingerprintCardProps> = ({ fingerprint }) => {
  const exportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fingerprint, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${fingerprint.name.replace(/\s+/g, '_')}_fingerprint.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <Card className="border-2 border-brand-primary shadow-lg overflow-hidden">
      <CardHeader className="bg-brand-primary/5 pb-4">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl font-bold text-brand-primary flex items-center gap-2">
              <CheckCircle2 className="text-brand-primary" size={20} />
              {fingerprint.name}
            </CardTitle>
            <p className="text-xs text-text-secondary mt-1">
              Generated {new Date(fingerprint.created_at).toLocaleDateString()} • {fingerprint.sample_count} samples
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={exportJson} className="text-brand-primary hover:bg-brand-primary/10">
            <Download size={16} className="mr-2" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">Summary</h4>
          <p className="text-sm leading-relaxed">{fingerprint.summary}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <DimensionBadge label="Tone" value={fingerprint.dimensions.tone.primary} />
          <DimensionBadge label="Emotional" value={fingerprint.dimensions.emotional_register.primary} />
          <DimensionBadge label="POV" value={`${Math.round(fingerprint.dimensions.person_pov.second_person_pct * 100)}% 2nd person`} />
          <DimensionBadge label="Grade" value={`Level ${fingerprint.dimensions.vocabulary_tier.flesch_kincaid_grade}`} />
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">Lexicon Preview</h4>
          <div className="flex flex-wrap gap-2">
            {fingerprint.dimensions.brand_lexicon.preferred_terms.slice(0, 5).map((term, i) => (
              <Badge key={i} variant="secondary" className="bg-score-good/10 text-score-good border-score-good/20">
                {term}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const DimensionBadge = ({ label, value }: { label: string; value: string }) => (
  <div className="bg-surface border p-2 rounded flex flex-col gap-1">
    <span className="text-[10px] font-bold uppercase text-text-secondary leading-none">{label}</span>
    <span className="text-xs font-medium truncate capitalize">{value}</span>
  </div>
);
