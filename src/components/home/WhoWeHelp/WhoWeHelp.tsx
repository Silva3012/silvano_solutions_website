import React from 'react';
import { SectionHeader } from '../../common/SectionHeader/SectionHeader';
import { audienceData } from '../../../data/audienceData';
import { User, Building2, TrendingUp, Landmark } from 'lucide-react';
import './WhoWeHelp.css';

const audienceIcons: Record<string, React.ReactNode> = {
  'solopreneurs': <User size={18} />,
  'smbs': <Building2 size={18} />,
  'growing-orgs': <TrendingUp size={18} />,
  'public-sector': <Landmark size={18} />,
};

export const WhoWeHelp: React.FC = () => {
  return (
    <section className="section audience-section" id="audience">
      <div className="container">
        <SectionHeader
          title="Built for organisations that are growing"
          description="Technology should scale appropriately to where your company is right now, solving today's bottlenecks without unnecessary overhead."
          align="left"
        />

        {/* A row of columns under one rule, not four boxed cards: smallest to largest.
            role="list" keeps list semantics in Safari, which drops them with list-style: none. */}
        <ul className="audience-grid" role="list">
          {audienceData.map((item) => (
            <li key={item.id} className="audience-item">
              <div className="audience-card-head">
                <span className="audience-icon" aria-hidden="true">
                  {audienceIcons[item.id]}
                </span>
                <h3 className="audience-title">{item.title}</h3>
              </div>
              <p className="audience-desc">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
