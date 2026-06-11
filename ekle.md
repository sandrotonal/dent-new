kanka ekıp uyelerını bu tasarım promptunu uygula 

repsonsıve olmasın özen goster kayma falan yapmasın 
You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
```tsx
photo-stack.tsx
"use client";

import * as React from "react";
import { cn } from "@/lib/utils"; // Assuming a cn utility from shadcn/ui

// Define the props for the component
export interface PhotoStackItem {
  src: string;
  name: string;
}

export interface InteractivePhotoStackProps {
  items: PhotoStackItem[];
  title: React.ReactNode;
  className?: string;
}

// Helper function to generate a random number in a range
const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// Helper function to generate a set of non-overlapping positions
const generateNonOverlappingTransforms = (items: PhotoStackItem[], isMobile: boolean) => {
  const positions: { x: number; y: number; r: number }[] = [];
  const displayedItems = items.slice(0, 5);

  // Responsive sizes and boundaries to prevent mobile overflow and ensure cards are visible
  const cardWidthVW = isMobile ? 34 : 28;
  const cardHeightVH = isMobile ? 32 : 48;
  const maxRetries = 100;

  // Restrict spread ranges on mobile to keep cards within view boundaries
  const xMinMax = isMobile ? 20 : 42; // max translation in vw
  const yMinMax = isMobile ? 12 : 20; // max translation in vh

  displayedItems.forEach(() => {
    let newPos;
    let collision;
    let retries = 0;

    do {
      collision = false;
      const x = random(-xMinMax, xMinMax); // vw
      const y = random(-yMinMax, yMinMax); // vh
      const r = random(-6, 6); // Reduced rotation (from -12/12) for cleaner look and better readability
      newPos = { x, y, r };

      for (const pos of positions) {
        const dx = Math.abs(newPos.x - pos.x);
        const dy = Math.abs(newPos.y - pos.y);
        if (dx < cardWidthVW && dy < cardHeightVH) {
          collision = true;
          break;
        }
      }
      retries++;
    } while (collision && retries < maxRetries);
    
    positions.push(newPos);
  });

  return positions.map(pos => `translate(${pos.x}vw, ${pos.y}vh) rotate(${pos.r}deg)`);
};


const InteractivePhotoStack = React.forwardRef<
  HTMLDivElement,
  InteractivePhotoStackProps
>(({ items, title, className, ...props }, ref) => {
  const [topCardIndex, setTopCardIndex] = React.useState(0);
  const [isGroupHovered, setIsGroupHovered] = React.useState(false);
  const [clickedIndex, setClickedIndex] = React.useState<number | null>(null);
  const [spreadTransforms, setSpreadTransforms] = React.useState<string[]>([]);
  const [isMobile, setIsMobile] = React.useState(false);

  const displayedItems = items.slice(0, 5);
  const baseRotations = ["rotate-2", "-rotate-2", "rotate-4", "-rotate-4", "rotate-6"];

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleMouseEnter = () => {
    // Generate new random positions relative to device size
    const newTransforms = generateNonOverlappingTransforms(items, isMobile);
    setSpreadTransforms(newTransforms);
    setIsGroupHovered(true);
  };

  const handleCardClick = (index: number) => {
    if (isGroupHovered) {
      setClickedIndex(index);
      setTimeout(() => {
        setIsGroupHovered(false);
        setTopCardIndex(index);
        setClickedIndex(null);
      }, 700);
    } else {
      // On mobile/touch, first tap can spread and select, or we can toggle spread
      if (isMobile) {
        const newTransforms = generateNonOverlappingTransforms(items, isMobile);
        setSpreadTransforms(newTransforms);
        setIsGroupHovered(true);
      }
      setTopCardIndex(index);
    }
  };

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col items-center justify-center gap-8 md:gap-12 w-full overflow-hidden",
        className,
      )}
      {...props}
    >
      <div
        className="relative h-72 w-full md:h-96"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => !clickedIndex && setIsGroupHovered(false)}
        onTouchStart={() => {
          if (!isGroupHovered) {
            const newTransforms = generateNonOverlappingTransforms(items, isMobile);
            setSpreadTransforms(newTransforms);
            setIsGroupHovered(true);
          }
        }}
      >
        <div className="relative left-1/2 top-1/2 h-56 w-40 -translate-x-1/2 -translate-y-1/2 md:h-80 md:w-64">
          {displayedItems.map((item, index) => {
            const isTopCard = index === topCardIndex;
            const numItems = displayedItems.length;
            let stackPosition = index - topCardIndex;
            if (stackPosition < 0) stackPosition += numItems;
            const isClicked = index === clickedIndex;
            
            const transform = isGroupHovered
              ? spreadTransforms[index]
              : `translateY(${stackPosition * 0.4}rem) scale(${1 - stackPosition * 0.04})`;

            return (
              <div
                key={item.name}
                onClick={() => handleCardClick(index)}
                className={cn(
                  "absolute inset-0 h-56 w-40 md:h-80 md:w-64 cursor-pointer rounded-xl bg-background p-2 shadow-lg transition-all duration-500 ease-in-out select-none",
                  {
                    "rotate-0": isGroupHovered,
                    [baseRotations[stackPosition]]: !isGroupHovered && !isTopCard,
                    "hover:scale-105": isGroupHovered && !isClicked && !isMobile,
                    "animate-spin-y": isClicked,
                  }
                )}
                style={{
                  transform: transform,
                  zIndex: isClicked ? 200 : isGroupHovered ? 100 : isTopCard ? numItems : numItems - stackPosition,
                }}
              >
                <div className="flex h-full w-full flex-col items-center justify-start">
                  <div className="h-40 w-full md:h-64">
                    <img
                      src={item.src}
                      alt={item.name}
                      className="h-full w-full rounded-md object-cover pointer-events-none"
                    />
                  </div>
                  <div className="flex h-10 md:h-12 flex-grow items-center justify-center">
                    <p className="font-serif text-sm md:text-xl italic text-foreground">
                      {item.name}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <h3 className="text-center text-lg md:text-2xl font-bold text-foreground px-4">
        {title}
      </h3>
    </div>
  );
});

InteractivePhotoStack.displayName = "InteractivePhotoStack";

export { InteractivePhotoStack };


demo.tsx
import {
  InteractivePhotoStack,
  PhotoStackItem,
} from "@/components/ui/photo-stack";

// Sample data for the demo, matching the new PhotoStackItem interface
const showcaseItems: PhotoStackItem[] = [
  {
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop",
    name: "Alexandre",
  },
  {
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1887&auto=format&fit=crop",
    name: "Isabella",
  },
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
    name: "Sophia",
  },
  {
    src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
    name: "Mia",
  },
  {
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop",
    name: "Charlotte",
  },
];

// Demo component to showcase the photo stack
export default function InteractivePhotoStackDemo() {
  return (
    <div className="flex h-full min-h-[35rem] md:min-h-[45rem] w-full items-center justify-center bg-background p-4 md:p-8 overflow-hidden">
      <InteractivePhotoStack
        items={showcaseItems}
        title={
          <>
            Our Creative Team
          </>
        }
      />
    </div>
  );
}
```}

```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them
