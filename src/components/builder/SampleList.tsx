import React from "react";
import { SampleInput } from "./SampleInput";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface SampleListProps {
  samples: string[];
  onChange: (index: number, value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}

export const SampleList: React.FC<SampleListProps> = ({
  samples,
  onChange,
  onAdd,
  onRemove,
}) => {
  return (
    <div className="space-y-4">
      {samples.map((sample, index) => (
        <SampleInput
          key={index}
          index={index}
          value={sample}
          onChange={(value) => onChange(index, value)}
          onRemove={() => onRemove(index)}
          canRemove={samples.length > 3}
        />
      ))}
      {samples.length < 15 && (
        <Button
          variant="outline"
          className="w-full border-dashed border-2 py-8 text-text-secondary hover:text-brand-primary hover:border-brand-primary"
          onClick={onAdd}
        >
          <Plus className="mr-2" size={20} />
          Add another sample
        </Button>
      )}
      <div className="text-center text-sm text-text-secondary">
        {samples.length} of 15 samples added. 10 recommended.
      </div>
    </div>
  );
};
