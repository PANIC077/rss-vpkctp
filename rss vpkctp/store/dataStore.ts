import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { events as initialEvents, Event } from '@/mocks/events';
import { news as initialNews, NewsItem } from '@/mocks/news';
import { members as initialMembers, Member } from '@/mocks/members';
import { resources as initialResources, Resource } from '@/mocks/resources';
import { projects as initialProjects, Project } from '@/mocks/projects';

interface DataState {
  events: Event[];
  news: NewsItem[];
  members: Member[];
  resources: Resource[];
  projects: Project[];
  
  // Events actions
  addEvent: (event: Event) => void;
  updateEvent: (event: Event) => void;
  deleteEvent: (id: string) => void;
  
  // News actions
  addNews: (newsItem: NewsItem) => void;
  updateNews: (newsItem: NewsItem) => void;
  deleteNews: (id: string) => void;
  
  // Members actions
  addMember: (member: Member) => void;
  updateMember: (member: Member) => void;
  deleteMember: (id: string) => void;
  
  // Resources actions
  addResource: (resource: Resource) => void;
  updateResource: (resource: Resource) => void;
  deleteResource: (id: string) => void;
  
  // Projects actions
  addProject: (project: Project) => void;
  updateProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  
  // Reset data (for testing)
  resetData: () => void;
}

export const useDataStore = create<DataState>()(
  persist(
    (set) => ({
      events: initialEvents,
      news: initialNews,
      members: initialMembers,
      resources: initialResources,
      projects: initialProjects,
      
      // Events actions
      addEvent: (event) => set((state) => ({ 
        events: [...state.events, event] 
      })),
      updateEvent: (event) => set((state) => ({ 
        events: state.events.map(e => e.id === event.id ? event : e) 
      })),
      deleteEvent: (id) => set((state) => ({ 
        events: state.events.filter(e => e.id !== id) 
      })),
      
      // News actions
      addNews: (newsItem) => set((state) => ({ 
        news: [...state.news, newsItem] 
      })),
      updateNews: (newsItem) => set((state) => ({ 
        news: state.news.map(n => n.id === newsItem.id ? newsItem : n) 
      })),
      deleteNews: (id) => set((state) => ({ 
        news: state.news.filter(n => n.id !== id) 
      })),
      
      // Members actions
      addMember: (member) => set((state) => ({ 
        members: [...state.members, member] 
      })),
      updateMember: (member) => set((state) => ({ 
        members: state.members.map(m => m.id === member.id ? member : m) 
      })),
      deleteMember: (id) => set((state) => ({ 
        members: state.members.filter(m => m.id !== id) 
      })),
      
      // Resources actions
      addResource: (resource) => set((state) => ({ 
        resources: [...state.resources, resource] 
      })),
      updateResource: (resource) => set((state) => ({ 
        resources: state.resources.map(r => r.id === resource.id ? resource : r) 
      })),
      deleteResource: (id) => set((state) => ({ 
        resources: state.resources.filter(r => r.id !== id) 
      })),
      
      // Projects actions
      addProject: (project) => set((state) => ({ 
        projects: [...state.projects, project] 
      })),
      updateProject: (project) => set((state) => ({ 
        projects: state.projects.map(p => p.id === project.id ? project : p) 
      })),
      deleteProject: (id) => set((state) => ({ 
        projects: state.projects.filter(p => p.id !== id) 
      })),
      
      // Reset data
      resetData: () => set({
        events: initialEvents,
        news: initialNews,
        members: initialMembers,
        resources: initialResources,
        projects: initialProjects,
      }),
    }),
    {
      name: 'student-council-data',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);