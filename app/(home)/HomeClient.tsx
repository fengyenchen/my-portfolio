"use client";

import TextType from '@/components/TextType';
import FuzzyText from '@/components/FuzzyText';
import { useMemo } from 'react';
import type { TypingText } from '@prisma/client';

interface ClientProps {
  initialTypingTexts: TypingText[];
}

export default function HomeClient({ initialTypingTexts }: ClientProps) {
  const textList = useMemo(() => initialTypingTexts.map((item) => item.text), [initialTypingTexts]);
  const longestText = textList.reduce((a, b) => (b.length > a.length ? b : a), '');

  return (
    <div className="page-enter flex-1 flex flex-col justify-center items-center gap-8 py-8 text-primary">
      <h1>
        <span className="sr-only">Yen Chen, Feng</span>
        <FuzzyText
          baseIntensity={0.2}
          hoverIntensity={0.4}
          enableHover
          fps={30}
          color="currentColor"
          fontSize="clamp(2.2rem, 8vw, 4.5rem)"
        >
          Yen Chen, Feng
        </FuzzyText>
      </h1>

      <p className="text-xs md:text-base lg:text-lg font-bold text-primary/70 font-mono">
        {'\\\\ Welcome to my portfolio! //'}
      </p>

      {textList.length > 0 && (
        <div className="grid w-full max-w-2xl font-medium leading-relaxed text-center">
          {/* 用最長的句子先佔好高度，打字換行時版面才不會跳動 */}
          <p className="invisible col-start-1 row-start-1" aria-hidden="true">{longestText}__</p>
          <TextType
            className="col-start-1 row-start-1"
            text={textList}
            typingSpeed={75}
            pauseDuration={1500}
            deletingSpeed={50}
            showCursor={true}
            cursorCharacter="_"
            cursorBlinkDuration={0.5}
          />
        </div>
      )}
    </div>
  );
}
