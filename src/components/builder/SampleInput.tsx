import React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface SampleInputProps {
  index: number;
  value: string;
  onChange: (value: string) => void;
  onRemove: () => void;
  canRemove: boolean;
}

export const SampleInput: React.FC<SampleInputProps> = ({
  index,
  value,
  onChange,
  onRemove,
  canRemove,
}) => {
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const isValid = wordCount >= 100;

  return (
    <div className="space-y-2 p-4 border rounded-lg bg-surface relative group">
      <div className="flex justify-between items-center">
        <Label className="text-sm font-medium">Sample {index + 1}</Label>
        {canRemove && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onRemove}
            className="text-text-secondary hover:text-score-offbrand p-1 h-auto"
          >
            <Trash2 size={16} />
          </Button>
        )}
      </div>
      <Textarea
        placeholder="Paste your on-brand sample here (min 100 words)..."
        className="min-h-[150px] resize-none border-border focus:ring-brand-primary"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="flex justify-end">
        <span className={`text-xs font-medium ${isValid ? "text-score-good" : "text-text-secondary"}`}>
          {wordCount} words {isValid ? "✓" : "(min 100)"}
        </span>
      </div>
    </div>
  );
};
