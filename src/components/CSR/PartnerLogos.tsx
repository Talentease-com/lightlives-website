'use client';

import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Marquee from 'react-fast-marquee';
import type { Partner } from '@/payload-types';

import { getMediaUrl } from '@/lib/utils/getMediaUrl';
import { splitIntoCarouselRows } from './carouselRows';

interface PartnerLogosProps {
  partners: Partner[];
}

interface DisplayPartner {
  id: string | number;
  name: string;
  industry: string;
  logoUrl: string;
}

const industryLabels: Record<string, string> = {
  'technology': 'Technology',
  'healthcare': 'Healthcare',
  'education': 'Education',
  'finance': 'Finance',
  'manufacturing': 'Manufacturing',
  'social-development': 'Social Development',
  'community-empowerment': 'Community Empowerment',
  'retail': 'Retail',
  'energy': 'Energy',
  'other': 'Other'
};

const toDisplayPartner = (partner: Partner): DisplayPartner => ({
  id: partner.id,
  name: partner.name,
  industry:
    typeof partner.industry === 'string'
      ? industryLabels[partner.industry] || partner.industry
      : 'Partner',
  logoUrl: getMediaUrl(partner.logo),
});

const PartnerCard: React.FC<{ partner: DisplayPartner }> = ({ partner }) => (
  <div className="mx-4 group relative">
    <div className="relative bg-white border-2 border-tertiary-200 rounded-none p-5 hover:border-primary hover:shadow-2xl transition-all duration-300 w-[260px] h-[160px] flex items-center justify-center overflow-hidden">
      {partner.logoUrl && (
        <Image
          src={partner.logoUrl}
          alt={partner.name}
          width={260}
          height={160}
          className="object-contain max-w-full max-h-full grayscale group-hover:grayscale-0 transition-all duration-300"
        />
      )}

      {/* Overlay with partner info */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-4">
        <h3 className="text-white font-bold text-lg mb-1">{partner.name}</h3>
        <p className="text-white/90 text-xs">{partner.industry}</p>
      </div>
    </div>
  </div>
);

const PartnerRow: React.FC<{ partners: DisplayPartner[]; direction: 'left' | 'right' }> = ({
  partners,
  direction,
}) => (
  <Marquee gradient={false} speed={40} pauseOnHover={false} autoFill direction={direction}>
    {partners.map((partner) => (
      <PartnerCard key={partner.id} partner={partner} />
    ))}
  </Marquee>
);

const PartnerLogos: React.FC<PartnerLogosProps> = ({ partners }) => {
  // Fallback placeholder data if no partners are available
  const placeholderFoundations: DisplayPartner[] = [
    {
      id: 1,
      name: "Foundation One",
      industry: "Social Development",
      logoUrl: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop"
    },
    {
      id: 2,
      name: "Foundation Two",
      industry: "Community Empowerment",
      logoUrl: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop"
    },
    {
      id: 3,
      name: "Foundation Three",
      industry: "Education & Skills",
      logoUrl: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop"
    }
  ];

  // Use actual partners if available, otherwise use placeholders
  const displayPartners: DisplayPartner[] =
    partners.length > 0 ? partners.map(toDisplayPartner) : placeholderFoundations;
  const { top: topRow, bottom: bottomRow } = splitIntoCarouselRows(displayPartners);

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-tertiary mb-4">
              Partnering with Corporate Organisations
            </h2>
            <p className="text-xl text-tertiary-600 max-w-3xl mx-auto mb-6">
              LightLives looks to partner with corporate organisations who are passionate about this vision. Join the movement.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { label: 'Sponsorships', icon: '🤝' },
                { label: 'Employee Volunteering Activities', icon: '👥' }
              ].map((way, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center space-x-2 bg-primary/10 text-tertiary px-5 py-3 rounded-none border border-primary/20 hover:bg-primary/20 transition-all"
                >
                  <span className="text-2xl">{way.icon}</span>
                  <span className="font-semibold">{way.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Two rows scrolling in opposite directions. Each row holds a different
          half of the logos, so the two rows never show the same logo. */}
      <div className="flex flex-col gap-4">
        <PartnerRow partners={topRow} direction="left" />
        {bottomRow.length > 0 && <PartnerRow partners={bottomRow} direction="right" />}
      </div>
    </section>
  );
};

export default PartnerLogos;
