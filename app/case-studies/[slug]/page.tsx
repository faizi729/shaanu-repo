import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getVimeoId,
  getVimeoThumbnail,
  profile,
  projects,
} from "@/app/data/projects";

type CaseStudyProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Case Study | Shahanawaz Khan",
    };
  }

  return {
    title: `${project.title} | Shahanawaz Khan`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Technical Art Case Study`,
      description: project.summary,
      images: [
        {
          url: getVimeoThumbnail(project) || "/og.png",
          width: 1200,
          height: 630,
          alt: `${project.title} case study preview`,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const vimeoId = getVimeoId(project.vimeoUrl);
  const videoLink = project.vimeoUrl || profile.vimeoProfile;

  return (
    <main className="casePage">
      <nav className="caseNav" aria-label="Case study navigation">
        <Link href="/#work">Back to work</Link>
        <a href={profile.vimeoProfile} target="_blank" rel="noreferrer">
          Vimeo portfolio
        </a>
      </nav>

      <header className="caseHero">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
        </div>
        <div className="caseStats" aria-label="Project metadata">
          <span>{project.engine}</span>
          <span>{project.platform}</span>
          <span>{project.categories.slice(0, 4).join(" / ")}</span>
        </div>
      </header>

      <section className="caseVideo" aria-label="Project video">
        {vimeoId ? (
          <iframe
            title={`${project.title} Vimeo video`}
            src={`https://player.vimeo.com/video/${vimeoId}`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <div className="videoFallback largeFallback">
            <span>Video slot ready</span>
            <p>
              Connect an individual Vimeo video URL to this project entry to show
              the embedded player here.
            </p>
            <a href={videoLink} target="_blank" rel="noreferrer">
              Open Vimeo Portfolio
            </a>
          </div>
        )}
      </section>

      <section className="caseGrid">
        <CaseBlock title="1. Project Overview" content={[project.summary]} />
        <CaseBlock title="2. Objective" content={[project.objective]} />
        <CaseBlock
          title="3. My Responsibilities"
          content={project.responsibilities}
        />
        <CaseBlock title="4. Technical Challenges" content={project.challenges} />
        <CaseBlock
          title="5. Artistic Challenges"
          content={project.artisticChallenges}
        />
        <CaseBlock title="6. Tools and Technologies" content={project.tools} />
        <CaseBlock
          title="7. Development Process"
          content={project.developmentProcess}
        />
        <CaseBlock title="8. Optimization Work" content={project.optimizationWork} />
        <CaseBlock title="9. Final Result" content={[project.finalResult]} />
      </section>
    </main>
  );
}

function CaseBlock({ title, content }: { title: string; content: string[] }) {
  return (
    <article className="caseBlock">
      <h2>{title}</h2>
      <ul>
        {content.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
