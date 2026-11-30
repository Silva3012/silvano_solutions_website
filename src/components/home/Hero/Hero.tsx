import React from 'react';
import { Button } from '../../common/Button/Button';
import { Badge } from '../../common/Badge/Badge';
import { ArrowRight } from 'lucide-react';
import { company } from '../../../data/companyData';
import { heroProject } from '../../../data/projectsData';
import { PrincipalLink } from '../../common/PrincipalLink/PrincipalLink';
import './Hero.css';

/** The hero visual is real work, not decoration: the hero project's live screenshot. */
const HeroVisual: React.FC = () => {
  const project = heroProject;
  if (!project?.image) return null;
  const { image, link } = project;

  // Built once so both wrappers load it the same way (it is the page's largest image).
  // sizes: about 600px in the desktop split (≥961px), full container width when stacked.
  const img = (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? '(min-width: 961px) 600px, calc(100vw - 48px)' : undefined}
      alt={image.alt}
      width={image.width}
      height={image.height}
      fetchPriority="high"
      decoding="async"
    />
  );

  return (
    <figure className="hero-visual">
      {link ? (
        // No aria-label: the image's alt text names the link, so screen readers hear what it shows.
        <a className="hero-visual-frame" href={link.href} target="_blank" rel="noopener noreferrer">
          {img}
          <span className="sr-only"> ({link.label}, opens in a new tab)</span>
        </a>
      ) : (
        <div className="hero-visual-frame">{img}</div>
      )}
      <figcaption className="hero-visual-caption">
        <Badge variant={project.badgeType} size="sm">
          {project.badge}
        </Badge>
        <span>
          {project.title}
          {project.heroCaption ? `, ${project.heroCaption}` : ''}
        </span>
      </figcaption>
    </figure>
  );
};

export const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-headline">Software, automation and AI for South African businesses</h1>

          <p className="hero-copy">
            We design and build software, AI solutions and digital systems that help businesses
            automate operations and solve real problems.
          </p>

          <div className="hero-actions">
            <Button to="/contact" variant="primary" size="lg">
              <span>Start a conversation</span>
              <ArrowRight size={18} />
            </Button>
            <Button to="/work" variant="secondary" size="lg">
              See our work
            </Button>
          </div>

          {/* Credibility line: confirmed company facts only (see src/data/companyData.ts).
              role="list" keeps list semantics in Safari, which drops them with list-style: none. */}
          <ul className="hero-credentials" role="list" aria-label="Company details">
            <li>{company.legalName}</li>
            <li>{company.city}</li>
            <li>
              Led by <PrincipalLink />, {company.principal.role}
            </li>
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
};
