export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  imageUrl: string;
  registrationLink?: string; // Added registration link field
}

export const events: Event[] = [
  {
    id: "1",
    title: "Annual Student Council Conference",
    date: "June 15, 2025",
    time: "10:00 AM - 4:00 PM",
    location: "Main Auditorium",
    description: "Join us for the annual student council conference where we'll discuss plans for the upcoming academic year, elect new officers, and recognize outstanding achievements from the past year. All students are welcome to attend and participate in shaping the future of our campus community.",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
    registrationLink: "https://forms.example.com/conference-registration",
  },
  {
    id: "2",
    title: "Spring Festival",
    date: "May 5, 2025",
    time: "12:00 PM - 8:00 PM",
    location: "Campus Quad",
    description: "Celebrate the arrival of spring with food, music, games, and performances by student groups. This annual tradition brings together the entire campus community for a day of fun and relaxation before final exams.",
    imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
    registrationLink: "https://forms.example.com/spring-festival",
  },
  {
    id: "3",
    title: "Leadership Workshop Series",
    date: "April 10-12, 2025",
    time: "Various Times",
    location: "Student Center, Room 202",
    description: "Develop your leadership skills through this intensive three-day workshop series. Sessions will cover communication, conflict resolution, project management, and more. Registration is required and space is limited.",
    imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop",
    registrationLink: "https://forms.example.com/leadership-workshop",
  },
  {
    id: "4",
    title: "Charity Fundraising Gala",
    date: "March 20, 2025",
    time: "7:00 PM - 10:00 PM",
    location: "Grand Ballroom",
    description: "Join us for an elegant evening to raise funds for local charities. The event includes dinner, live entertainment, and a silent auction. Formal attire is requested. All proceeds will benefit the Community Support Foundation.",
    imageUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
    registrationLink: "https://forms.example.com/charity-gala",
  },
  {
    id: "5",
    title: "International Cultural Festival",
    date: "February 15, 2025",
    time: "11:00 AM - 6:00 PM",
    location: "Student Union",
    description: "Experience cultures from around the world through food, performances, art, and interactive displays. Student organizations representing different countries and cultures will showcase their traditions and heritage.",
    imageUrl: "https://images.unsplash.com/photo-1523580494863-6f31031224c94?q=80&w=2070&auto=format&fit=crop",
    registrationLink: "https://forms.example.com/cultural-festival",
  },
];