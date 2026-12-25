import { prisma } from '@/lib/db';
import AboutClient from './AboutClient';

// 每次請求都重新生成頁面，確保獲取最新的資料
export const revalidate = 0;

export default async function AboutPage() {
  // 四個查詢同時進行，不必一個等一個
  const [profile, educationList, experienceList, skills] = await Promise.all([
    prisma.profile.findFirst(),
    prisma.education.findMany({ orderBy: { sortOrder: 'asc' } }),
    prisma.experience.findMany({ orderBy: { sortOrder: 'asc' } }),
    prisma.skill.findMany({ orderBy: { sortOrder: 'asc' } }),
  ])

  return (
    <div className="about page-enter flex-1 flex flex-col">

      <AboutClient initialProfile={profile} initialEducations={educationList} initialExperiences={experienceList} initialSkills={skills} />

    </div>
  );
}
