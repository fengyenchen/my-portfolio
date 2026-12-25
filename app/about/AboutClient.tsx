import type { Profile, Education, Experience, Skill } from '@prisma/client';
import EmptyState from '@/components/EmptyState';

interface ClientProps {
    initialProfile: Profile | null;
    initialEducations: Education[];
    initialExperiences: Experience[];
    initialSkills: Skill[];
}

const skillCategories = ["Frontend", "Backend", "Tools", "Database", "Design"];

interface TimelineItem {
    id: string;
    title: string;
    detail: string;
    period: string;
}

function Timeline({ heading, items }: { heading: string; items: TimelineItem[] }) {
    if (items.length === 0) return null;

    return (
        <section>
            <h2 className="page-subtitle">{heading}</h2>
            <ul className="ml-1 border-l border-primary/20 flex flex-col gap-5">
                {items.map((item) => (
                    <li
                        key={item.id}
                        className="relative pl-5 before:absolute before:-left-1 before:top-2 before:size-[7px] before:rounded-full before:bg-primary/60"
                    >
                        <h3 className="font-bold">{item.title}</h3>
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-x-4">
                            <p className="text-primary/80 text-sm">{item.detail}</p>
                            <span className="text-primary/70 text-xs font-mono shrink-0">{item.period}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function AboutClient({ initialProfile, initialEducations, initialExperiences, initialSkills }: ClientProps) {
    const isEmpty = !initialProfile && initialEducations.length === 0 && initialExperiences.length === 0 && initialSkills.length === 0

    if (isEmpty) {
        return <EmptyState>目前尚無簡介</EmptyState>;
    }

    return (
        <div className="flex flex-col gap-10 text-primary">
            {initialProfile && (
                <section>
                    <h1 className="page-title">{initialProfile.name}</h1>
                    <div className="bio-content max-w-3xl leading-relaxed" dangerouslySetInnerHTML={{ __html: initialProfile.bio }} />
                </section>
            )}

            <Timeline
                heading="Education"
                items={initialEducations.map((edu) => ({ id: edu.id, title: edu.institution, detail: edu.department, period: edu.period }))}
            />

            <Timeline
                heading="Experience"
                items={initialExperiences.map((exp) => ({ id: exp.id, title: exp.institution, detail: exp.role, period: exp.period }))}
            />

            {initialSkills.length > 0 && (
                <section>
                    <h2 className="page-subtitle">Skills</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                        {skillCategories.map((category) => {
                            const skills = initialSkills.filter((skill) => skill.category === category);
                            if (skills.length === 0) return null;

                            return (
                                <div key={category}>
                                    <h3 className="font-bold mb-2">{category}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {skills.map((skill) => (
                                            <span key={skill.id} className="tag font-mono">{skill.name}</span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}
        </div>
    );
}
