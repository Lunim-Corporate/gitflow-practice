"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useTeamStore } from "@/lib/store/useTeamStore";
import { formatDistanceToNow } from "date-fns";
import {
  GitBranch,
  GitPullRequest,
  GitMerge,
  GitCommit,
  TrendingUp,
  Activity,
  Clock,
  CheckCircle2,
} from "lucide-react";

export default function DashboardPage() {
  const { gitMetrics, activities, projects, teamMembers } = useTeamStore();

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "commit":
        return <GitCommit className="h-4 w-4" />;
      case "pr":
        return <GitPullRequest className="h-4 w-4" />;
      case "merge":
        return <GitMerge className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "commit":
        return "text-sky-600 bg-sky-50";
      case "pr":
        return "text-violet-600 bg-violet-50";
      case "merge":
        return "text-emerald-600 bg-emerald-50";
      default:
        return "text-slate-600 bg-slate-50";
    }
  };

  return (
    <>
      <Header />
      <main className="flex-1 bg-slate-50">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-slate-600">
              Overview of team activity and Git Flow metrics
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Commits</CardTitle>
                <GitBranch className="h-4 w-4 text-sky-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{gitMetrics.totalCommits}</div>
                <p className="text-xs text-slate-500 mt-1">
                  +{teamMembers.reduce((acc, m) => acc + m.commitsThisWeek, 0)} this week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Open PRs</CardTitle>
                <GitPullRequest className="h-4 w-4 text-violet-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{gitMetrics.openPRs}</div>
                <p className="text-xs text-slate-500 mt-1">
                  {gitMetrics.mergedPRs} merged total
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Branches</CardTitle>
                <GitMerge className="h-4 w-4 text-amber-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{gitMetrics.activeBranches}</div>
                <p className="text-xs text-slate-500 mt-1">
                  Across {teamMembers.length} developers
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-emerald-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{gitMetrics.completionRate}%</div>
                <p className="text-xs text-slate-500 mt-1">Project completion</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Projects */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Active Projects</CardTitle>
                  <CardDescription>
                    Features currently in development
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {projects.map((project) => {
                      const assignedMembers = teamMembers.filter((m) =>
                        project.teamMembers.includes(m.id)
                      );
                      const statusIcon =
                        project.status === "active" ? (
                          <Clock className="h-4 w-4" />
                        ) : project.status === "completed" ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Activity className="h-4 w-4" />
                        );
                      const statusColor =
                        project.status === "active"
                          ? "bg-sky-100 text-sky-700"
                          : project.status === "completed"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-700";

                      return (
                        <div
                          key={project.id}
                          className="p-4 rounded-lg border bg-white hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold">{project.name}</h3>
                                <Badge className={statusColor}>
                                  <span className="flex items-center gap-1">
                                    {statusIcon}
                                    {project.status}
                                  </span>
                                </Badge>
                              </div>
                              <p className="text-sm text-slate-600">
                                {project.description}
                              </p>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between text-sm mb-2">
                                <span className="text-slate-600">Progress</span>
                                <span className="font-medium">
                                  {project.progress}%
                                </span>
                              </div>
                              <Progress value={project.progress} />
                            </div>
                            <div className="flex items-center justify-between pt-2 border-t">
                              <div className="flex -space-x-2">
                                {assignedMembers.map((member) => (
                                  <div
                                    key={member.id}
                                    className="h-8 w-8 rounded-full bg-sky-500 border-2 border-white flex items-center justify-center text-white text-xs font-medium"
                                    title={member.name}
                                  >
                                    {member.avatar}
                                  </div>
                                ))}
                              </div>
                              <span className="text-xs text-slate-500">
                                Due {new Date(project.dueDate).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* EXTENSION POINT: Team A will add analytics here */}
              <div className="mt-6 p-6 border-2 border-dashed border-slate-300 rounded-lg bg-white">
                <div className="text-center space-y-2">
                  <div className="h-12 w-12 rounded-full bg-sky-100 flex items-center justify-center mx-auto">
                    <TrendingUp className="h-6 w-6 text-sky-600" />
                  </div>
                  <h3 className="font-semibold text-lg">Advanced Analytics</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Team Member A will add interactive charts and export functionality
                    here. This includes commit frequency charts, branch lifetime
                    visualization, and PR review metrics.
                  </p>
                  <Badge className="bg-amber-100 text-amber-700">
                    Extension Point for Team A
                  </Badge>
                </div>
              </div>
            </div>

            {/* Activity Feed */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest team actions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activities.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex gap-3 pb-4 border-b last:border-0 last:pb-0"
                      >
                        <div
                          className={`h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0 ${getActivityColor(
                            activity.type
                          )}`}
                        >
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{activity.user}</p>
                          <p className="text-sm text-slate-600 truncate">
                            {activity.message}
                          </p>
                          {activity.branch && (
                            <Badge
                              variant="outline"
                              className="mt-1 text-xs font-mono"
                            >
                              {activity.branch}
                            </Badge>
                          )}
                          <p className="text-xs text-slate-500 mt-1">
                            {formatDistanceToNow(new Date(activity.timestamp), {
                              addSuffix: true,
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
