export interface Resource {
  id: string;
  title: string;
  description: string;
  icon: string;
  link: string;
}

export const resources: Resource[] = [
  {
    id: "1",
    title: "Academic Calendar",
    description: "Important dates for the academic year including registration deadlines, exam periods, and holidays.",
    icon: "calendar",
    link: "/resources/calendar",
  },
  {
    id: "2",
    title: "Campus Map",
    description: "Interactive map of the campus with building locations, parking areas, and points of interest.",
    icon: "map",
    link: "/resources/map",
  },
  {
    id: "3",
    title: "Student Organizations",
    description: "Directory of all registered student clubs and organizations with contact information.",
    icon: "users",
    link: "/resources/organizations",
  },
  {
    id: "4",
    title: "Counseling Services",
    description: "Mental health resources and information about scheduling appointments with campus counselors.",
    icon: "heart",
    link: "/resources/counseling",
  },
  {
    id: "5",
    title: "Career Center",
    description: "Job listings, internship opportunities, resume help, and career counseling services.",
    icon: "briefcase",
    link: "/resources/career",
  },
  {
    id: "6",
    title: "Library Resources",
    description: "Access to online databases, study room reservations, and information about library hours.",
    icon: "book",
    link: "/resources/library",
  },
  {
    id: "7",
    title: "Health Services",
    description: "Information about medical services, insurance, and making appointments at the campus health center.",
    icon: "activity",
    link: "/resources/health",
  },
  {
    id: "8",
    title: "Financial Aid",
    description: "Scholarship opportunities, loan information, and financial assistance resources.",
    icon: "dollar-sign",
    link: "/resources/financial-aid",
  },
];