import React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { VoiceFingerprint } from "@/types/fingerprint";

interface ContentInputProps {
  content: string;
  onChange: (value: string) => void;
  fingerprints: VoiceFingerprint[];
  selectedId: string | null;
  onSelectFingerprint: (id: string | null) => void;
}

export const ContentInput: React.FC<ContentInputProps> = ({
  content,
  onChange,
  fingerprints,
  selectedId,
  onSelectFingerprint,
}) => {
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const isTooLong = wordCount > 5000;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label className="text-sm font-bold uppercase tracking-wider text-text-secondary">
          1. Select Fingerprint
        </Label>
        <Select value={selectedId || ""} onValueChange={onSelectFingerprint}>
          <SelectTrigger className="w-full bg-surface">
            <SelectValue placeholder="Choose a voice to score against..." />
          </SelectTrigger>
          <SelectContent>
            {fingerprints.length === 0 ? (
              <SelectItem value="none" disabled>No fingerprints found</SelectItem>
            ) : (
              fingerprints.map((f) => (
                <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <Label className="text-sm font-bold uppercase tracking-wider text-text-secondary">
            2. Paste Content
          </Label>
          <span className={`text-xs font-medium ${isTooLong ? "text-score-offbrand" : "text-text-secondary"}`}>
            {wordCount} / 5,000 words
          </span>
        </div>
        <Textarea
          placeholder="Paste the content you want to score here..."
          className="min-h-[300px] resize-none border-border focus:ring-brand-primary bg-surface"
          value={content}
          onChange={(e) => onChange(e.target.value)}
        />
        {isTooLong && (
          <p className="text-xs text-score-offbrand mt-1">
            Content exceeds 5,000 word limit. Please shorten it.
          </p>
        )}
      </div>
    </div>
  );
};
