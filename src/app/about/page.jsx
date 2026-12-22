import AuthorHeader from '@/components/AuthorHeader';
import IntroParagraphs from '@/components/IntroParagraphs';
import Layout from '@/components/Layout';
import PageArticle from '@/components/PageArticle';
import PageSection from '@/components/PageSection';
import PublicationCard from '@/components/PublicationCard';
import siteConfig from '@/config/siteConfig';

// Skill category keys whose Title Case derivation needs a hand
const SKILL_LABELS = {
    frameworksAndInfrastructure: 'Frameworks & Infrastructure',
    mlFrameworksAndTools: 'ML Frameworks & Tools',
};

// "subjectAreas" -> "Subject Areas"
const skillLabel = (key) =>
    SKILL_LABELS[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());

// A category is either a string or a list of strings
const skillValue = (value) => (Array.isArray(value) ? value.join(', ') : value);
const hasSkillValue = (value) => (Array.isArray(value) ? value.length > 0 : Boolean(value));

export default function About() {
    const { biography, cv } = siteConfig;
    const compact = cv?.compactBullets;
    const headingGap = compact ? 'mb-2' : 'mb-4';
    const bulletList = compact
        ? 'list-disc list-outside ml-5 space-y-0.5 text-[0.95rem] leading-normal text-foreground/80'
        : 'list-disc list-outside ml-5 space-y-2 text-[0.95rem] leading-relaxed text-foreground/80';
    const publications = [...(cv?.publications || [])]
        .sort((a, b) => (b.sortYear || b.year || 0) - (a.sortYear || a.year || 0));
    const otherParagraphs = biography.paragraphs.slice(2);
    const skillEntries = Object.entries(cv?.skills || {}).filter(([, value]) => hasSkillValue(value));

    return (
        <Layout>
            <PageArticle compact={compact}>
                <AuthorHeader />

                <IntroParagraphs paragraphs={biography.paragraphs} count={2} />

                {cv?.education?.length > 0 && (
                    <PageSection title="Education" headingClassName={headingGap}>
                        <div className={compact ? 'space-y-4' : 'space-y-6'}>
                            {cv.education.map((edu) => (
                                <article key={edu.institution}>
                                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                                        <h3 className="font-bold">{edu.institution}</h3>
                                        {edu.years && <span className="text-sm text-muted-foreground">{edu.years}</span>}
                                    </div>
                                    <div className={compact ? 'mt-1 space-y-2' : 'mt-3 space-y-4'}>
                                        {edu.degrees.map((degree) => (
                                            <div key={degree.title}>
                                                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                                                    <p className="font-bold text-foreground/85">{degree.title}</p>
                                                    {degree.years && <span className="text-sm text-muted-foreground">{degree.years}</span>}
                                                </div>
                                                {degree.gpa && <p className="text-sm text-foreground/80">GPA: {degree.gpa}</p>}
                                                {degree.classification && <p className="text-sm text-foreground/80">Degree Classification: {degree.classification}</p>}
                                                {degree.thesis && (
                                                    <p className="text-sm text-foreground/80">
                                                        Thesis: {degree.thesisUrl ? (
                                                            <a className="underline hover:text-primary" href={degree.thesisUrl}>
                                                                {degree.thesis}
                                                            </a>
                                                        ) : degree.thesis}
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </PageSection>
                )}

                {cv?.experience?.length > 0 && (
                    <PageSection title="Experience" headingClassName={headingGap}>
                        <div className={compact ? 'space-y-5' : 'space-y-7'}>
                            {cv.experience.map((exp) => (
                                <article key={`${exp.company}-${exp.years}`}>
                                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                                        <h3 className="font-bold">{exp.company}</h3>
                                        <span className="text-sm text-muted-foreground">{exp.years}</span>
                                    </div>
                                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                                        <p className="text-sm font-bold text-foreground/80">{exp.title}</p>
                                        <span className="text-sm text-muted-foreground">{exp.location}</span>
                                    </div>
                                    <ul className={`${compact ? 'mt-1' : 'mt-3'} ${bulletList}`}>
                                        {exp.bullets.map((bullet) => (
                                            <li key={bullet}>{bullet}</li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>
                    </PageSection>
                )}

                {skillEntries.length > 0 && (
                    <PageSection title="Skills" headingClassName={headingGap}>
                        <div className={`text-[0.95rem] text-foreground/80 ${compact ? 'space-y-1 leading-normal' : 'space-y-2 leading-relaxed'}`}>
                            {skillEntries.map(([key, value]) => (
                                <p key={key}><strong>{skillLabel(key)}:</strong> {skillValue(value)}</p>
                            ))}
                        </div>
                    </PageSection>
                )}

                {cv?.awards?.length > 0 && (
                    <PageSection title="Awards" headingClassName={headingGap}>
                        <ul className={bulletList}>
                            {cv.awards.map((award) => (
                                <li key={award}>{award}</li>
                            ))}
                        </ul>
                    </PageSection>
                )}

                {publications.length > 0 && (
                    <PageSection id="publications" title="Publications" headingClassName={compact ? 'mb-2' : 'mb-5'}>
                        <div className={compact ? 'space-y-4' : 'space-y-6'}>
                            {publications.map((pub) => (
                                <PublicationCard key={`${pub.title}-${pub.year}`} pub={pub} />
                            ))}
                        </div>
                    </PageSection>
                )}

                {otherParagraphs.length > 0 && (
                    <PageSection title="Other Projects" headingClassName={headingGap}>
                        <div className="space-y-4 text-[0.95rem] leading-relaxed text-foreground/80">
                            {otherParagraphs.map((paragraph, i) => (
                                <p key={i} dangerouslySetInnerHTML={{ __html: paragraph }} />
                            ))}
                        </div>
                    </PageSection>
                )}
            </PageArticle>
        </Layout>
    );
}
