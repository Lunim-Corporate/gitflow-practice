export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  email: string;
  gitUsername: string;
  commitsThisWeek: number;
  prsOpen: number;
  prsMerged: number;
  status: "online" | "offline" | "busy";
  joinedDate: string;
}

export interface GitMetrics {
  totalCommits: number;
  totalPRs: number;
  openPRs: number;
  mergedPRs: number;
  activeBranches: number;
  completionRate: number;
}

export interface Activity {
  id: string;
  type: "commit" | "pr" | "merge" | "comment";
  user: string;
  message: string;
  timestamp: string;
  branch?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "completed" | "planning";
  progress: number;
  teamMembers: string[];
  dueDate: string;
}
