import React from "react";
import type { Annotation } from "@/types/score";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface AnnotatedContentProps {
  content: string;
  annotations: Annotation[];
}

export const AnnotatedContent: React.FC<AnnotatedContentProps> = ({ content, annotations }) => {
  // Sort annotations by start_char just in case
  const sortedAnnotations = [...annotations].sort((a, b) => a.start_char - b.start_char);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "minor": return "bg-annotation-minor";
      case "moderate": return "bg-annotation-moderate";
      case "major": return "bg-annotation-major";
      default: return "bg-yellow-200";
    }
  };

  const renderContent = () => {
    const elements: React.ReactNode[] = [];
    let lastIndex = 0;

    sortedAnnotations.forEach((annotation, i) => {
      // Add text before annotation
      if (annotation.start_char > lastIndex) {
        elements.push(
          <span key={`text-${i}`}>
            {content.substring(lastIndex, annotation.start_char)}
          </span>
        );
      }

      // Add annotated text
      const annotatedText = content.substring(annotation.start_char, annotation.end_char);
      elements.push(
        <Tooltip key={`anno-${i}`}>
          <TooltipTrigger>
            <span className="inline-block">
              <mark 
                className={`${getSeverityColor(annotation.severity)} cursor-help px-0.5 rounded transition-colors hover:brightness-95`}
              >
                {annotatedText}
              </mark>
            </span>
          </TooltipTrigger>
          <TooltipContent className="max-w-[250px] p-3 space-y-1 z-50">
            <p className="text-[10px] font-bold uppercase text-text-secondary">
              {annotation.dimension.replace('_', ' ')}
            </p>
            <p className="text-xs font-medium leading-relaxed text-white">
              {annotation.explanation}
            </p>
          </TooltipContent>
        </Tooltip>
      );

      lastIndex = annotation.end_char;
    });

    // Add remaining text
    if (lastIndex < content.length) {
      elements.push(
        <span key="text-last">
          {content.substring(lastIndex)}
        </span>
      );
    }

    return elements;
  };

  return (
    <div className="bg-surface border p-6 rounded-lg shadow-sm whitespace-pre-wrap leading-relaxed text-sm">
      {annotations.length === 0 ? content : renderContent()}
    </div>
  );
};
