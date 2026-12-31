// Centralized JSON-LD Structured Data — schema.org specifications

import { education, jobs, profile, projects, SITE_URL, skills } from "./portfolio";

// ── 1. Person Schema ───────────────────────────────────────────────────────────
export const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: profile.name,
    alternateName: "Dao Quang Thiet",
    givenName: "Thiết",
    additionalName: "Quang",
    familyName: "Đào",
    jobTitle: profile.role,
    description: `${profile.role} with ${profile.years} years of experience building web applications with React.js, Next.js, and TypeScript.`,
    url: SITE_URL,
    address: {
        "@type": "PostalAddress",
        addressLocality: "Hà Nội",
        addressCountry: "VN",
    },
    sameAs: [profile.github, profile.linkedin, profile.website],
    knowsAbout: skills.flatMap((group) => group.items),
    worksFor: {
        "@type": "Organization",
        name: jobs[0].company,
    },
    alumniOf: {
        "@type": "CollegeOrUniversity",
        name: education[0].school,
    },
};

// ── 2. WebSite Schema ──────────────────────────────────────────────────────────
export const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: `${profile.name} — ${profile.role} Portfolio`,
    url: SITE_URL,
    description: `Professional portfolio of ${profile.name}, a ${profile.role} specializing in React.js, Next.js, and TypeScript.`,
    inLanguage: "en-US",
    author: {
        "@id": `${SITE_URL}/#person`,
    },
};

// ── 3. Projects — ItemList of CreativeWork ────────────────────────────────────
export const projectsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/#projects`,
    name: `${profile.name}'s Software Projects`,
    description: `A collection of web applications ${profile.name} has worked on.`,
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.desc,
            url: `${SITE_URL}/#projects`,
            contributor: { "@id": `${SITE_URL}/#person` },
            keywords: project.tags,
        },
    })),
};
