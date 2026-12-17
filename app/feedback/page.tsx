"use client";

import React, { useState, useEffect } from "react";
import {
  IconBulb,
  IconBug,
  IconChevronUp,
  IconPlus,
  IconFilter,
  IconArrowUpRight,
  IconUser,
  IconCalendar,
  IconSparkles,
  IconCheck,
  IconClock,
  IconProgress,
  IconMessageReport,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Feedback, FeedbackType, FeedbackStatus } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function FeedbackPage() {
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | "feature" | "bug">("all");
  const [activeSort, setActiveSort] = useState<"top" | "latest">("top");

  // Dialog State
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formType, setFormType] = useState<FeedbackType>("feature");
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");

  // Upvoted IDs stored in localStorage
  const [upvotedIds, setUpvotedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Load upvoted IDs from localStorage
    try {
      const stored = localStorage.getItem("foxinal_upvoted_ids");
      if (stored) {
        setUpvotedIds(new Set(JSON.parse(stored)));
      }
    } catch {
      // Ignore
    }
  }, []);

  const fetchFeedback = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/feedback?type=${activeTab}&sort=${activeSort}`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setFeedbackList(json.data);
      }
    } catch (e) {
      toast.error("Failed to load feedback");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, [activeTab, activeSort]);

  // Client fingerprint helper
  const getClientHash = () => {
    let hash = localStorage.getItem("foxinal_client_hash");
    if (!hash) {
      hash = `client-${Math.random().toString(36).substring(2, 12)}-${Date.now()}`;
      localStorage.setItem("foxinal_client_hash", hash);
    }
    return hash;
  };

  // Upvote action
  const handleUpvote = async (id: string) => {
    const isCurrentlyUpvoted = upvotedIds.has(id);
    const clientHash = getClientHash();

    // Optimistic UI update
    const updatedSet = new Set(upvotedIds);
    if (isCurrentlyUpvoted) {
      updatedSet.delete(id);
    } else {
      updatedSet.add(id);
    }
    setUpvotedIds(updatedSet);
    localStorage.setItem("foxinal_upvoted_ids", JSON.stringify(Array.from(updatedSet)));

    setFeedbackList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            upvotes: isCurrentlyUpvoted
              ? Math.max(1, item.upvotes - 1)
              : item.upvotes + 1,
            has_upvoted: !isCurrentlyUpvoted,
          };
        }
        return item;
      })
    );

    try {
      const res = await fetch(`/api/feedback/${id}/upvote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ client_hash: clientHash }),
      });
      const data = await res.json();
      if (!data.success) {
        // Rollback if failed
        fetchFeedback();
      }
    } catch {
      fetchFeedback();
    }
  };

  // Submit Feedback
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      toast.error("Please enter a title");
      return;
    }
    if (!formDescription.trim()) {
      toast.error("Please provide a description");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: formType,
          title: formTitle,
          description: formDescription,
          author_name: formName || "Anonymous",
          author_email: formEmail || undefined,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        toast.success("Feedback submitted successfully! Thank you for shaping Foxinal.");
        setFormTitle("");
        setFormDescription("");
        setDialogOpen(false);
        // Add to local state & mark upvoted
        const newItem = json.data as Feedback;
        setFeedbackList((prev) => [newItem, ...prev]);
        const updated = new Set(upvotedIds);
        updated.add(newItem.id);
        setUpvotedIds(updated);
        localStorage.setItem("foxinal_upvoted_ids", JSON.stringify(Array.from(updated)));
      } else {
        toast.error(json.error || "Failed to submit");
      }
    } catch (e) {
      toast.error("Failed to submit feedback");
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (status: FeedbackStatus) => {
    switch (status) {
      case "in_progress":
        return (
          <Badge variant="indigo" className="text-[11px] gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            In Progress
          </Badge>
        );
      case "planned":
        return (
          <Badge variant="fox" className="text-[11px] gap-1">
            <IconClock size={12} />
            Planned
          </Badge>
        );
      case "completed":
        return (
          <Badge variant="success" className="text-[11px] gap-1">
            <IconCheck size={12} />
            Shipped
          </Badge>
        );
      case "declined":
        return (
          <Badge variant="destructive" className="text-[11px]">
            Declined
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" className="text-[11px]">
            Under Review
          </Badge>
        );
    }
  };

  return (
    <div className="py-10 sm:py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="space-y-3">
            <Badge variant="fox" className="px-3 py-1 text-xs">
              Community
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans text-balance">
              Feedback & requests
            </h1>
            <p className="text-neutral-400 text-sm sm:text-base max-w-xl leading-relaxed">
              Vote on ideas or report bugs. The team reviews submissions regularly.
            </p>
          </div>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="btn-fox-primary h-11 w-full sm:w-auto px-5 gap-2 shrink-0">
                <IconPlus size={18} stroke={2} />
                <span>Submit feedback</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <form onSubmit={handleSubmit} className="space-y-4">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <IconMessageReport size={20} className="text-orange-400" />
                    <span>Submit Community Feedback</span>
                  </DialogTitle>
                  <DialogDescription>
                    Share an idea, request a feature, or report an issue. We review all feedback weekly.
                  </DialogDescription>
                </DialogHeader>

                {/* Feedback Type Selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-300">
                    Feedback Category
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFormType("feature")}
                      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                        formType === "feature"
                          ? "bg-orange-500/20 border-orange-500/50 text-orange-300 shadow-sm"
                          : "bg-white/5 border-white/10 text-neutral-400 hover:bg-white/10"
                      }`}
                    >
                      <IconBulb size={16} stroke={1.75} />
                      <span>Feature Request</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormType("bug")}
                      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                        formType === "bug"
                          ? "bg-rose-500/20 border-rose-500/50 text-rose-300 shadow-sm"
                          : "bg-white/5 border-white/10 text-neutral-400 hover:bg-white/10"
                      }`}
                    >
                      <IconBug size={16} stroke={1.75} />
                      <span>Bug Report</span>
                    </button>
                  </div>
                </div>

                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-300">
                    Title
                  </label>
                  <Input
                    placeholder="Short, descriptive summary..."
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    maxLength={120}
                    required
                  />
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-300">
                    Description & Use Case
                  </label>
                  <Textarea
                    placeholder="Provide details, reproduction steps, or why this feature would be valuable..."
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    rows={4}
                    maxLength={2000}
                    required
                  />
                </div>

                {/* Author Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs text-neutral-400">Your Name (optional)</label>
                    <Input
                      placeholder="e.g. Alex"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      maxLength={50}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-neutral-400">Email (for updates, optional)</label>
                    <Input
                      type="email"
                      placeholder="alex@example.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      maxLength={100}
                    />
                  </div>
                </div>

                <DialogFooter className="pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setDialogOpen(false)}
                    disabled={submitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="btn-fox-primary"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Post Feedback"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="sticky top-16 z-30 -mx-4 sm:mx-0 px-4 sm:px-0 py-3 mb-6 sm:mb-8 border-b border-white/10 bg-[#0B0B10]/90 backdrop-blur-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-neutral-900/60 border border-white/10 overflow-x-auto">
              <button
                onClick={() => setActiveTab("all")}
                className={`shrink-0 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
                  activeTab === "all"
                    ? "bg-white/10 text-white shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab("feature")}
                className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
                  activeTab === "feature"
                    ? "bg-orange-500/20 text-orange-300 border border-orange-500/30"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <IconBulb size={14} />
                <span>Features</span>
              </button>
              <button
                onClick={() => setActiveTab("bug")}
                className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
                  activeTab === "bug"
                    ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <IconBug size={14} />
                <span>Bugs</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-neutral-500 shrink-0">Sort</span>
              <div className="flex items-center rounded-lg border border-white/10 bg-white/5 p-0.5">
                <button
                  onClick={() => setActiveSort("top")}
                  className={`px-2.5 py-1.5 rounded-md transition-all font-medium ${
                    activeSort === "top"
                      ? "bg-white/15 text-white"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  Top
                </button>
                <button
                  onClick={() => setActiveSort("latest")}
                  className={`px-2.5 py-1.5 rounded-md transition-all font-medium ${
                    activeSort === "latest"
                      ? "bg-white/15 text-white"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  Latest
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Feedback List */}
        {loading ? (
          <div className="py-20 text-center text-neutral-500 space-y-2">
            <div className="h-6 w-6 rounded-full border-2 border-orange-500 border-t-transparent animate-spin mx-auto" />
            <p className="text-xs">Loading community feedback...</p>
          </div>
        ) : feedbackList.length === 0 ? (
          <div className="glass-panel rounded-2xl p-12 text-center space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 mx-auto text-neutral-400">
              <IconSparkles size={24} />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-white">No feedback in this category yet</h3>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                Be the first to submit a feature idea or report an issue to help us improve Foxinal.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {feedbackList.map((item) => {
              const isUpvoted = upvotedIds.has(item.id) || !!item.has_upvoted;

              return (
                <div
                  key={item.id}
                  className="glass-panel glass-panel-hover rounded-2xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4 transition-all"
                >
                  <button
                    onClick={() => handleUpvote(item.id)}
                    aria-pressed={isUpvoted}
                    aria-label={isUpvoted ? "Remove upvote" : "Upvote"}
                    className={`flex flex-col items-center justify-center min-w-[48px] sm:min-w-[52px] min-h-[52px] py-2 px-2 rounded-xl border transition-all ${
                      isUpvoted
                        ? "bg-orange-500/20 border-orange-500/50 text-orange-400 shadow-md shadow-orange-500/20"
                        : "bg-white/5 border-white/10 text-neutral-400 hover:bg-white/10 hover:text-white hover:border-white/20"
                    }`}
                  >
                    <IconChevronUp
                      size={20}
                      stroke={2.5}
                      className={isUpvoted ? "text-orange-400" : ""}
                    />
                    <span className="text-xs font-bold font-mono">
                      {item.upvotes}
                    </span>
                  </button>

                  {/* Body Content */}
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.type === "feature" ? (
                        <Badge variant="fox" className="text-[10px] gap-1">
                          <IconBulb size={12} />
                          Feature
                        </Badge>
                      ) : (
                        <Badge variant="destructive" className="text-[10px] gap-1">
                          <IconBug size={12} />
                          Bug
                        </Badge>
                      )}

                      {getStatusBadge(item.status)}

                      <span className="text-xs text-neutral-400 flex items-center gap-1 font-mono">
                        <IconCalendar size={12} />
                        {formatDate(item.created_at)}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white font-sans">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-1 flex items-center gap-2 text-xs text-neutral-400">
                      <IconUser size={14} className="text-neutral-400" />
                      <span>{item.author_name}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
