"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useTeamStore } from "@/lib/store/useTeamStore";
import { formatDistanceToNow } from "date-fns";
import {
  Mail,
  Github,
  GitBranch,
  GitPullRequest,
  MessageSquare,
  Users,
} from "lucide-react";

export default function TeamPage() {
  const { teamMembers } = useTeamStore();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-emerald-500";
      case "busy":
        return "bg-amber-500";
      default:
        return "bg-slate-300";
    }
  };

  const onlineMembers = teamMembers.filter((m) => m.status === "online").length;
  const totalCommits = teamMembers.reduce((acc, m) => acc + m.commitsThisWeek, 0);
  const totalPRs = teamMembers.reduce((acc, m) => acc + m.prsOpen, 0);

  return (
    <>
      <Header />
      <main className="flex-1 bg-slate-50">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Team</h1>
            <p className="text-slate-600">
              Meet the developers working on TeamFlow
            </p>
          </div>

          {/* Team Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Team Members</CardTitle>
                <Users className="h-4 w-4 text-sky-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{teamMembers.length}</div>
                <p className="text-xs text-slate-500 mt-1">
                  {onlineMembers} currently online
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Weekly Commits</CardTitle>
                <GitBranch className="h-4 w-4 text-emerald-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalCommits}</div>
                <p className="text-xs text-slate-500 mt-1">
                  Avg {Math.round(totalCommits / teamMembers.length)} per member
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Open PRs</CardTitle>
                <GitPullRequest className="h-4 w-4 text-violet-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalPRs}</div>
                <p className="text-xs text-slate-500 mt-1">
                  Active pull requests
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Team Members Grid */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>
                All developers working on the project
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="p-6 rounded-lg border bg-white hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <Avatar className="h-16 w-16">
                          <AvatarFallback className="bg-sky-500 text-white text-lg font-semibold">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div
                          className={`absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-white ${getStatusColor(
                            member.status
                          )}`}
                          title={member.status}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <div>
                            <h3 className="font-semibold text-lg">{member.name}</h3>
                            <p className="text-sm text-slate-600">{member.role}</p>
                          </div>
                          <Badge
                            className={
                              member.status === "online"
                                ? "bg-emerald-100 text-emerald-700"
                                : member.status === "busy"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-slate-100 text-slate-700"
                            }
                          >
                            {member.status}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-4 mt-3 text-sm text-slate-600">
                          <div className="flex items-center gap-1">
                            <Mail className="h-4 w-4" />
                            <span className="truncate">{member.email}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 mt-2 text-sm text-slate-600">
                          <Github className="h-4 w-4" />
                          <span className="font-mono">@{member.gitUsername}</span>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t">
                          <div>
                            <p className="text-xs text-slate-500">Commits</p>
                            <p className="text-lg font-semibold">
                              {member.commitsThisWeek}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500">Open PRs</p>
                            <p className="text-lg font-semibold">{member.prsOpen}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500">Merged</p>
                            <p className="text-lg font-semibold">{member.prsMerged}</p>
                          </div>
                        </div>

                        <div className="mt-4">
                          <p className="text-xs text-slate-500">
                            Joined{" "}
                            {formatDistanceToNow(new Date(member.joinedDate), {
                              addSuffix: true,
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* EXTENSION POINT: Team B will add collaboration tools here */}
          <div className="p-6 border-2 border-dashed border-slate-300 rounded-lg bg-white">
            <div className="text-center space-y-2">
              <div className="h-12 w-12 rounded-full bg-violet-100 flex items-center justify-center mx-auto">
                <MessageSquare className="h-6 w-6 text-violet-600" />
              </div>
              <h3 className="font-semibold text-lg">Team Collaboration Tools</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Team Member B will add collaboration features here. This includes team
                chat, task assignment system, activity feed, and @mentions functionality.
              </p>
              <Badge className="bg-amber-100 text-amber-700">
                Extension Point for Team B
              </Badge>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
