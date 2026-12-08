export const groups = [
  { label: "Overview", items: [{ label: "Home", href: "/" }] },
  { label: "Profile", items: [{ label: "About", href: "/about" }] },
  {
    label: "Academic",
    items: [
      { label: "Research & publications", href: "/research" },
      { label: "Education & awards", href: "/education" },
      { label: "Teaching & mentorship", href: "/teaching" },
    ],
  },
  {
    label: "Professional",
    items: [
      { label: "Professional experience", href: "/experience" },
      { label: "Technical projects", href: "/projects" },
      { label: "Technical expertise", href: "/skills" },
      { label: "Certifications", href: "/certifications" },
    ],
  },
  {
    label: "Personal",
    items: [
      { label: "Extracurricular activities", href: "/activities" },
      { label: "Contact & CV", href: "/contact" },
    ],
  },
] as const;
