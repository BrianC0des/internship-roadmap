import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  FileText,
  FolderGit2,
  Layers,
  ListTree,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { REQUIREMENTS } from '../../data/requirements';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { NodeStatus, ProjectItem, RoadmapNodeData } from '../../types/roadmap';
import { STATUS_META, TargetBadges } from '../ui/StatusBadge';

interface NodeDetailPanelProps {
  node: RoadmapNodeData | null;
  status: NodeStatus;
  note: string;
  completedTaskIndices: number[];
  completedProjectIndices?: number[];
  portfolioProjects?: ProjectItem[];
  onStatusChange: (nodeId: string, status: NodeStatus) => void;
  onNoteChange: (nodeId: string, note: string) => void;
  onToggleTask: (nodeId: string, taskIndex: number) => void;
  onToggleProject?: (nodeId: string, projectIndex: number) => void;
  onClose: () => void;
}

const STATUS_OPTIONS: NodeStatus[] = ['not_started', 'learning', 'done', 'skipped'];

const PROJECT_STATUS_LABELS: Record<ProjectItem['status'], { label: string; style: string }> = {
  planned: {
    label: 'Planned',
    style: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
  in_progress: {
    label: 'In Progress',
    style: 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200',
  },
  completed: {
    label: 'Completed',
    style: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200',
  },
};

export function NodeDetailPanel({
  node,
  status,
  note,
  completedTaskIndices,
  completedProjectIndices = [],
  portfolioProjects = [],
  onStatusChange,
  onNoteChange,
  onToggleTask,
  onToggleProject,
  onClose,
}: NodeDetailPanelProps) {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [activeTab, setActiveTab] = useState<'topics' | 'projects' | 'resources'>('topics');

  useEffect(() => {
    if (!node) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [node, onClose]);

  if (!node) return null;

  const linkedReqs = REQUIREMENTS.filter((r) => node.requirementIds.includes(r.id));
  const nodeProjects = node.projects ?? [];
  const linkedPortfolioProjects = portfolioProjects.filter(
    (p) =>
      p.nodeIds.includes(node.id) ||
      p.requirementIds.some((r) => node.requirementIds.includes(r))
  );

  const containerClass = isMobile
    ? 'fixed inset-x-0 bottom-0 z-40 max-h-[85vh] rounded-t-2xl border-t border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900'
    : 'fixed top-0 right-0 z-40 h-full w-full max-w-lg border-l border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900';

  const totalTasks = node.tasks?.length ?? 0;
  const completedTasksCount = completedTaskIndices.length;
  const taskProgressPercent = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;

  const totalNodeProjects = nodeProjects.length;
  const completedProjectsCount = completedProjectIndices.length;

  return (
    <>
      {isMobile && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/40"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        aria-label={`Topic details for ${node.title}`}
        className={`${containerClass} flex flex-col overflow-hidden`}
      >
        {isMobile && (
          <div className="flex justify-center pt-2.5 pb-1">
            <div className="h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
        )}

        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {node.section}
              </span>
              {node.level && (
                <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-semibold capitalize text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                  {node.level}
                </span>
              )}
              <TargetBadges targets={node.targets} />
              {node.estimatedHours && (
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {node.estimatedHours}h
                </span>
              )}
            </div>
            <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
              {node.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail panel"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Status controls */}
        <div className="border-b border-slate-100 bg-slate-50/50 px-5 py-3 dark:border-slate-800/80 dark:bg-slate-950/30">
          <div className="grid grid-cols-4 gap-1.5">
            {STATUS_OPTIONS.map((option) => {
              const meta = STATUS_META[option];
              const Icon = meta.icon;
              const active = status === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onStatusChange(node.id, option)}
                  className={`flex flex-col items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition-all ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-800 ring-1 ring-blue-600 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 px-5 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('topics')}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${
              activeTab === 'topics'
                ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <ListTree className="h-3.5 w-3.5" />
            <span>Topics Breakdown</span>
            {totalTasks > 0 && (
              <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {completedTasksCount}/{totalTasks}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${
              activeTab === 'projects'
                ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Projects</span>
            {(totalNodeProjects > 0 || linkedPortfolioProjects.length > 0) && (
              <span className="rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                {totalNodeProjects > 0 ? `${completedProjectsCount}/${totalNodeProjects}` : linkedPortfolioProjects.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('resources')}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${
              activeTab === 'resources'
                ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Overview & Notes</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {/* TAB 1: TOPICS BREAKDOWN */}
          {activeTab === 'topics' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 dark:border-blue-950 dark:bg-blue-950/20">
                <div className="flex items-center justify-between text-xs font-semibold text-blue-950 dark:text-blue-200">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                    <span>Bite-Sized Concepts</span>
                  </div>
                  <span className="tabular-nums">
                    {completedTasksCount} of {totalTasks} mastered ({taskProgressPercent}%)
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-blue-800/80 dark:text-blue-300/80">
                  Learn one focused piece at a time so you don't feel overwhelmed.
                </p>
                {totalTasks > 0 && (
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-blue-200/60 dark:bg-blue-900/60">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-300 dark:bg-blue-400"
                      style={{ width: `${taskProgressPercent}%` }}
                    />
                  </div>
                )}
              </div>

              {node.tasks && node.tasks.length > 0 ? (
                <ul className="space-y-2.5">
                  {node.tasks.map((task, idx) => {
                    const checked = completedTaskIndices.includes(idx);
                    const title = typeof task === 'string' ? task : task.title;
                    const guide = typeof task === 'string' ? null : task.guide;
                    return (
                      <li
                        key={idx}
                        className={`rounded-xl border transition-all ${
                          checked
                            ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-950 dark:bg-emerald-950/20'
                            : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
                        } p-3`}
                      >
                        <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleTask(node.id, idx)}
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                Step {idx + 1}
                              </span>
                              {checked && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                                  <Check className="h-3 w-3" /> Mastered
                                </span>
                              )}
                            </div>
                            <div className={`mt-0.5 text-xs font-semibold ${checked ? 'line-through opacity-70' : ''}`}>
                              {title}
                            </div>
                            {guide && (
                              <p className={`mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400 ${checked ? 'opacity-70' : ''}`}>
                                {guide}
                              </p>
                            )}
                          </div>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <p>Check the Overview & Resources tab to review core concepts and documentation for this subtopic.</p>
                </div>
              )}

              {totalTasks > 0 && completedTasksCount === totalTasks && status !== 'done' && (
                <button
                  type="button"
                  onClick={() => onStatusChange(node.id, 'done')}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500 shadow-sm transition-all"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  All topics mastered — Mark Node Done (+Points)
                </button>
              )}
            </div>
          )}

          {/* TAB 2: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              {/* Hands-on Node Projects */}
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <Code2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                    <span>Hands-On Topic Projects</span>
                  </div>
                  {totalNodeProjects > 0 && (
                    <span className="text-xs font-bold tabular-nums text-slate-500 dark:text-slate-400">
                      {completedProjectsCount}/{totalNodeProjects} Done
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Build and ship code to cement your understanding into muscle memory.
                </p>

                {nodeProjects.length > 0 ? (
                  <ul className="mt-3 space-y-3">
                    {nodeProjects.map((proj, pIdx) => {
                      const checked = completedProjectIndices.includes(pIdx);
                      const title = typeof proj === 'string' ? proj : proj.title;
                      const guide = typeof proj === 'string' ? null : proj.guide;
                      return (
                        <li
                          key={pIdx}
                          className={`rounded-xl border transition-all ${
                            checked
                              ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-950 dark:bg-emerald-950/20'
                              : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
                          } p-3.5`}
                        >
                          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onToggleProject?.(node.id, pIdx)}
                              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                  Deliverable {pIdx + 1}
                                </span>
                                {checked && (
                                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                                    ✓ Shipped
                                  </span>
                                )}
                              </div>
                              <div className={`mt-1 font-semibold text-slate-900 dark:text-slate-100 ${checked ? 'line-through opacity-70' : ''}`}>
                                {title}
                              </div>
                              {guide && (
                                <p className={`mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400 ${checked ? 'opacity-70' : ''}`}>
                                  {guide}
                                </p>
                              )}
                            </div>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="mt-3 rounded-xl border border-dashed border-slate-200 p-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    No individual mini-projects for this node. Use the parent topic's project or link this skill to a flagship project below.
                  </div>
                )}
              </div>

              {/* Linked Flagship / Portfolio Projects */}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  <Layers className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Linked Flagship Projects</span>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Major portfolio systems proving this skill on your resume & interviews.
                </p>

                {linkedPortfolioProjects.length > 0 ? (
                  <div className="mt-3 space-y-3">
                    {linkedPortfolioProjects.map((proj) => {
                      const statusMeta = PROJECT_STATUS_LABELS[proj.status];
                      return (
                        <div
                          key={proj.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-950/40"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                              {proj.title}
                            </h4>
                            <span className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-bold ${statusMeta.style}`}>
                              {statusMeta.label}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                            {proj.summary}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1">
                            {proj.stack.map((s) => (
                              <span
                                key={s}
                                className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-600 border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                          {(proj.githubUrl || proj.deployedUrl) && (
                            <div className="mt-3 flex items-center gap-3 border-t border-slate-200/60 pt-2 text-[11px] dark:border-slate-800/60">
                              {proj.githubUrl && (
                                <a
                                  href={proj.githubUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline dark:text-blue-400"
                                >
                                  <span>Repository</span>
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                              {proj.deployedUrl && (
                                <a
                                  href={proj.deployedUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                                >
                                  <span>Live Demo</span>
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-3 rounded-xl border border-dashed border-slate-200 p-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    No flagship projects currently link to this node. Visit the Projects page to create or attach one.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: OVERVIEW & NOTES */}
          {activeTab === 'resources' && (
            <div className="space-y-5">
              {/* Description */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  What to Learn
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {node.description}
                </p>
              </div>

              {/* Why it matters + Requirements */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <Target className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>Why It Matters</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {node.whyItMatters}
                </p>
                {linkedReqs.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {linkedReqs.map((req) => (
                      <span
                        key={req.id}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        <span className="font-bold text-slate-900 dark:text-slate-100">
                          {req.company}:
                        </span>
                        <span>{req.title}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Free resources */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Free Resources
                </h3>
                {node.resources.length === 0 ? (
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    No links added yet.
                  </p>
                ) : (
                  <ul className="mt-2 space-y-2">
                    {node.resources.map((res) => (
                      <li key={res.url}>
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-800 dark:text-slate-200 dark:hover:border-blue-600 dark:hover:bg-blue-950/30"
                        >
                          <span className="truncate">{res.title}</span>
                          <span className="flex items-center gap-1.5 shrink-0 text-xs text-slate-500 dark:text-slate-400">
                            {res.type && <span className="capitalize">{res.type}</span>}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Personal Notes */}
              <div>
                <label
                  htmlFor={`note-${node.id}`}
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Personal Notes (Saved Locally)</span>
                </label>
                <textarea
                  id={`note-${node.id}`}
                  rows={4}
                  value={note}
                  onChange={(e) => onNoteChange(node.id, e.target.value)}
                  placeholder="Write commands, key takeaways, or links to your practice repo..."
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
