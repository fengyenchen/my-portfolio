import type { DesignProject } from '@prisma/client';
import EmptyState from '@/components/EmptyState';
import FadeImage from '@/components/FadeImage';

interface ClientProps {
    initialProjects: DesignProject[];
}

export default function DesignProjectsClient({ initialProjects }: ClientProps) {
    if (initialProjects.length === 0) {
        return <EmptyState>目前尚無設計作品</EmptyState>;
    }

    return (
        <>
            <h1 className="page-title">Design Projects</h1>
            <div className="cards grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                {initialProjects.map((project, index) => (
                    <article key={project.id} className="card">
                        <FadeImage
                            src={project.imgSrc}
                            alt={project.title}
                            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, calc(50vw - 15rem)"
                            preload={index === 0}
                            frameClassName="w-full aspect-video mb-4"
                            className="card-image"
                        />

                        <h2 className="font-bold text-lg mb-1">{project.title}</h2>
                        <p className="text-primary/80 text-sm leading-relaxed mb-3">{project.description}</p>

                        {project.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="tag">{tag}</span>
                                ))}
                            </div>
                        )}

                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`查看作品：${project.title}`}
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
