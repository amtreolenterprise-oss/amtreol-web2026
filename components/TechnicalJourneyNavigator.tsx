"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Premium technical journey navigator that highlights the current section during scroll */
export function TechnicalJourneyNavigator() {
  const pathname = usePathname();
  const [activeStage, setActiveStage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Hide on mobile for cleaner experience
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Technical journey stages
  const stages = [
    { id: 'brand', label: '00 Brand' },
    { id: 'products', label: '01 Products' },
    { id: 'material', label: '02 Material' },
    { id: 'protection', label: '03 Protection' },
    { id: 'documentation', label: '04 Documentation' },
    { id: 'inquiry', label: '05 Inquiry' }
  ];

  // Don't show on mobile or on non-homepage pages
  if (isMobile || pathname !== '/') {
    return null;
  }

  return (
    <div className="technical-journey-navigator">
      <div className="journey-stages">
        {stages.map((stage, index) => (
          <div
            key={stage.id}
            className={`journey-stage ${index === activeStage ? 'active' : ''}`}
            onClick={() => scrollToStage(stage.id)}
          >
            <span className="stage-label">{stage.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function scrollToStage(stageId: string) {
  const sectionIds = {
    'brand': 'hero',
    'products': 'what-we-manufacture',
    'material': 'made-for-your-material',
    'protection': 'protection-system',
    'documentation': 'quality-documentation',
    'inquiry': 'final-cta'
  };

  const element = document.getElementById(sectionIds[stageId as keyof typeof sectionIds]);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}