import type { Exhibition } from '@prisma/client';
import EmptyState from '@/components/EmptyState';
import FadeImage from '@/components/FadeImage';

interface ClientProps {
  initialProjects: Exhibition[];
}

export default function ExhibitionsClient({ initialProjects }: ClientProps) {
  if (initialProjects.length === 0) {
    return <EmptyState>目前尚無展覽資料</EmptyState>;
  }

  return (
    <div className="items flex flex-col gap-12">
      {initialProjects.map((project, projectIndex) => (
        <article key={project.id} className="item">
          <h1 className="page-title">{project.title}</h1>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 pb-4">
            <p className="text-primary/80 text-sm">{project.place}</p>
            <span className="text-primary/70 text-xs font-mono">{project.period}</span>
          </div>
          <h2 className="page-subtitle">{project.subtitle}</h2>
          <p className="text-primary/80 text-sm leading-relaxed mb-6">{project.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {project.imgSrc.map((image, imageIndex) => (
              <FadeImage
                key={image}
                src={image}
                alt={`${project.title} - Image ${imageIndex + 1}`}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) calc(50vw - 15rem), calc(33vw - 10rem)"
                preload={projectIndex === 0 && imageIndex === 0}
                frameClassName="w-full aspect-4/3"
              />
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
