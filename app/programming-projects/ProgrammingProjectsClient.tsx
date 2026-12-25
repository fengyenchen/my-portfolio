import type { ProgrammingProject } from '@prisma/client';
import EmptyState from '@/components/EmptyState';
import FadeImage from '@/components/FadeImage';

interface ClientProps {
    initialProjects: ProgrammingProject[];
}

export default function ProgrammingProjectsClient({ initialProjects }: ClientProps) {
    if (initialProjects.length === 0) {
        return <EmptyState>目前尚無程式設計作品</EmptyState>;
    }

    return (
        <>
            <h1 className="page-title">Programming Projects</h1>
            <div className="cards flex flex-col gap-4 lg:gap-6">
                {initialProjects.map((project, index) => (
                    <article key={project.id} className="card xl:flex-row gap-4 xl:gap-6">
                        <FadeImage
                            src={project.imgSrc}
                            alt={project.title}
                            sizes="(max-width: 1023px) 100vw, (max-width: 1279px) calc(100vw - 30rem), calc(55vw - 17rem)"
                            preload={index === 0}
                            frameClassName="w-full xl:w-[55%] shrink-0 aspect-1200/630"
                            className="card-image"
                        />

                        <div className="flex flex-col grow">
                            <h2 className="font-bold text-lg xl:text-xl">{project.title}</h2>
                            <span className="text-primary/70 text-xs font-mono mb-3">{project.year}</span>
                            <p className="text-primary/80 text-sm leading-relaxed mb-4">{project.description}</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`查看網站：${project.title}`}
                                    className="btn btn-primary"
                                >
                                    查看網站
                                </a>
                                <a
                                    href={project.link2}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${project.link2Desc}：${project.title}`}
                                    className="btn btn-outline"
                                >
                                    {project.link2Desc}
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </>
    );
}
