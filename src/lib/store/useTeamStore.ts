import { create } from "zustand";
import type { TeamMember, GitMetrics, Activity, Project } from "../types";
import {
  mockTeamMembers,
  mockGitMetrics,
  mockActivities,
  mockProjects,
} from "../data";

interface User {
  name: string;
  email: string;
  avatar: string;
  role: string;
}

interface TeamStore {
  user: User | null;
  teamMembers: TeamMember[];
  gitMetrics: GitMetrics;
  activities: Activity[];
  projects: Project[];
  
  setUser: (user: User | null) => void;
  updateTeamMember: (id: string, updates: Partial<TeamMember>) => void;
  updateGitMetrics: (metrics: Partial<GitMetrics>) => void;
  addActivity: (activity: Activity) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
}

export const useTeamStore = create<TeamStore>((set) => ({
  user: {
    name: "Demo User",
    email: "demo@teamflow.dev",
    avatar: "DU",
    role: "Team Lead",
  },
  teamMembers: mockTeamMembers,
  gitMetrics: mockGitMetrics,
  activities: mockActivities,
  projects: mockProjects,

  setUser: (user) => set({ user }),

  updateTeamMember: (id, updates) =>
    set((state) => ({
      teamMembers: state.teamMembers.map((member) =>
        member.id === id ? { ...member, ...updates } : member
      ),
    })),

  updateGitMetrics: (metrics) =>
    set((state) => ({
      gitMetrics: { ...state.gitMetrics, ...metrics },
    })),

  addActivity: (activity) =>
    set((state) => ({
      activities: [activity, ...state.activities].slice(0, 20),
    })),

  updateProject: (id, updates) =>
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === id ? { ...project, ...updates } : project
      ),
    })),
}));
