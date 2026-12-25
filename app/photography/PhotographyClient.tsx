import type { Photography } from '@prisma/client';
import EmptyState from '@/components/EmptyState';
import FadeImage from '@/components/FadeImage';

interface ClientProps {
  initialPhotographs: Photography[];
}

export default function PhotographyClient({ initialPhotographs }: ClientProps) {
  if (initialPhotographs.length === 0) {
    return <EmptyState>目前尚無攝影作品</EmptyState>;
  }

  return (
    <>
      <h1 className="page-title">Photography</h1>
      <div className="cards grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        {initialPhotographs.map((photo, index) => (
          <article key={photo.id} className="card">
            <FadeImage
              src={photo.imgSrc}
              alt={photo.title}
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, calc(50vw - 15rem)"
              preload={index === 0}
              frameClassName="w-full aspect-3/2 mb-4"
              className="card-image"
            />

            <h2 className="font-bold text-lg mb-1">{photo.title}</h2>
            <p className="text-primary/80 text-sm leading-relaxed mb-4">{photo.description}</p>

            <a
              href={photo.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`查看作品：${photo.title}`}
              className="btn btn-primary mt-auto"
            >
              查看作品
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
