export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  author: string;
}

export const news: NewsItem[] = [
  {
    id: "1",
    title: "Student Council Announces New Initiatives for Campus Improvement",
    date: "May 20, 2025",
    excerpt: "The Student Council has unveiled a comprehensive plan to enhance campus facilities and student services over the next academic year.",
    content: "In a recent meeting, the Student Council presented its strategic plan for the 2025-2026 academic year, focusing on several key areas for improvement. The initiatives include renovating study spaces in the library, expanding mental health services, implementing a new recycling program, and creating more inclusive campus events.\n\nAccording to Student Council President Maria Chen, \"Our goal is to address the most pressing needs of our student body while making our campus more sustainable and inclusive. We've conducted extensive surveys and focus groups to ensure these initiatives reflect what students actually want.\"\n\nThe council has already secured funding for several of these projects through university grants and partnerships with local businesses. Implementation is expected to begin this summer, with most initiatives completed by the end of the fall semester.",
    imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop",
    author: "Campus News Team",
  },
  {
    id: "2",
    title: "Record Turnout for Student Council Elections",
    date: "April 15, 2025",
    excerpt: "This year's student council elections saw unprecedented participation, with over 75% of the student body casting votes.",
    content: "The recent student council elections broke all previous records for voter turnout, with more than three-quarters of eligible students participating in the democratic process. This represents a 25% increase from last year's elections and signals growing student engagement in campus governance.\n\nElection Commissioner Jamal Washington attributes the high turnout to several factors: \"We implemented online voting for the first time, which made it much more convenient for students. We also ran an aggressive awareness campaign across social media platforms and held candidate debates in high-traffic areas of campus.\"\n\nThe newly elected council includes representatives from diverse backgrounds and academic disciplines, promising a more inclusive approach to student governance. The new officers will be sworn in next week during a special ceremony.",
    imageUrl: "https://images.unsplash.com/photo-1494172961521-33799ddd43a5?q=80&w=2071&auto=format&fit=crop",
    author: "Election Committee",
  },
  {
    id: "3",
    title: "Student Council Partners with Local Businesses for Internship Program",
    date: "March 10, 2025",
    excerpt: "A new initiative will provide valuable work experience for students through partnerships with businesses in the community.",
    content: "The Student Council has launched an innovative internship program in collaboration with over 30 local businesses, creating opportunities for students to gain real-world experience while still in school. The program, called \"Community Career Connections,\" will match students with internships based on their academic interests and career goals.\n\nParticipating businesses span various industries, including technology, healthcare, finance, retail, and non-profit organizations. Many of these internships will offer academic credit, and some will provide stipends or hourly wages.\n\n\"This program bridges the gap between classroom learning and professional application,\" explains Student Council Vice President Alex Rodriguez. \"Students often struggle to find relevant work experience before graduation, and local businesses are always looking for fresh talent and perspectives. This partnership benefits everyone involved.\"\n\nApplications for the first round of internships will open next month, with placements beginning in the fall semester.",
    imageUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop",
    author: "Career Development Office",
  },
  {
    id: "4",
    title: "Student Council Sustainability Initiative Receives National Recognition",
    date: "February 25, 2025",
    excerpt: "Our campus recycling and energy conservation programs have been honored with a prestigious environmental award.",
    content: "The university's Student Council has received the National Campus Sustainability Award for its innovative environmental initiatives implemented over the past year. The award recognizes outstanding efforts by student organizations to promote ecological responsibility and reduce their institution's carbon footprint.\n\nThe winning initiatives included a comprehensive recycling program that increased campus recycling rates by 40%, an energy conservation campaign that reduced electricity usage in dormitories by 15%, and a series of educational workshops on sustainable living practices.\n\n\"This recognition validates all the hard work our sustainability committee has put in,\" says Environmental Affairs Coordinator Sophia Patel. \"But more importantly, it shows that student-led initiatives can make a real difference in addressing climate change and environmental degradation.\"\n\nThe award comes with a $10,000 grant, which the Student Council plans to use for installing solar-powered charging stations around campus.",
    imageUrl: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?q=80&w=2028&auto=format&fit=crop",
    author: "Environmental Committee",
  },
  {
    id: "5",
    title: "Mental Health Awareness Week Organized by Student Council",
    date: "January 30, 2025",
    excerpt: "A week-long series of events aimed at reducing stigma and promoting wellness resources on campus.",
    content: "The Student Council's Health and Wellness Committee recently organized a successful Mental Health Awareness Week featuring daily events designed to reduce stigma around mental health issues and connect students with support resources.\n\nActivities included stress-relief workshops, panel discussions with mental health professionals, meditation sessions, and a resource fair highlighting campus and community services. The week concluded with a well-attended benefit concert that raised funds for expanding counseling services.\n\n\"College can be an incredibly stressful time, and many students struggle silently with anxiety, depression, and other mental health challenges,\" notes Health and Wellness Chair Taylor Kim. \"Our goal was to normalize conversations about mental health and make sure everyone knows that seeking help is a sign of strength, not weakness.\"\n\nBased on positive feedback from participants, the Student Council plans to make Mental Health Awareness Week a biannual event, with the next iteration scheduled for the fall semester.",
    imageUrl: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=2070&auto=format&fit=crop",
    author: "Health and Wellness Committee",
  },
];