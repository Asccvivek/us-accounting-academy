import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  FileText, 
  Edit3, 
  HelpCircle, 
  ChevronRight, 
  ChevronDown, 
  Shield,
  Briefcase
} from 'lucide-react';
import { SprintModule, SprintTask, SourceDocument } from '../engine/types.ts';

interface SprintViewerProps {
  sprints: SprintModule[];
  activeSprintNumber: number;
  setActiveSprintNumber: (num: number) => void;
  completedTaskIds: Set<string>;
  onSelectTaskForWorkbench: (task: SprintTask) => void;
  onViewSourceDoc: (doc: SourceDocument) => void;
}

export const SprintViewer: React.FC<SprintViewerProps> = ({
  sprints,
  activeSprintNumber,
  setActiveSprintNumber,
  completedTaskIds,
  onSelectTaskForWorkbench,
  onViewSourceDoc
}) => {
  const [expandedTaskHints, setExpandedTaskHints] = useState<Record<string, boolean>>({});

  const currentSprint = sprints.find((s) => s.number === activeSprintNumber) || sprints[0];

  const toggleHints = (taskId: string) => {
    setExpandedTaskHints((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  return (
    <div className="space-y-6">
      {/* Sprints Horizontal Carousel / Selector */}
      <div className="flex overflow-x-auto space-x-3 pb-2">
        {sprints.map((sprint) => {
          const isSelected = sprint.number === activeSprintNumber;
          const sprintCompletedCount = sprint.tasks.filter((t) => completedTaskIds.has(t.id)).length;
          const isSprintComplete = sprint.tasks.length > 0 && sprintCompletedCount === sprint.tasks.length;

          return (
            <button
              key={sprint.number}
              onClick={() => setActiveSprintNumber(sprint.number)}
              className={`flex-shrink-0 text-left p-4 rounded-xl border transition-all duration-200 min-w-[220px] cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 border-indigo-500 shadow-lg shadow-indigo-500/10'
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                  Sprint {sprint.number}
                </span>
                {isSprintComplete ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className="text-[10px] font-mono text-slate-500">
                    {sprintCompletedCount}/{sprint.tasks.length}
                  </span>
                )}
              </div>
              <div className="font-bold text-xs text-slate-200 line-clamp-1">{sprint.title}</div>
              <div className="text-[10px] text-slate-400 mt-1 line-clamp-1">{sprint.badge}</div>
            </button>
          );
        })}
      </div>

      {/* Active Sprint Overview Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Briefcase className="w-48 h-48 text-indigo-400" />
        </div>
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Sprint {currentSprint.number}: {currentSprint.badge}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-100 tracking-tight">
            {currentSprint.title}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {currentSprint.summary}
          </p>
          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-400 flex items-start space-x-2.5">
            <Shield className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-300">Why this matters in real corporate work: </strong>
              {currentSprint.realWorldImpact}
            </div>
          </div>
        </div>
      </div>

      {/* Sprint Tasks / User Stories List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
          Sprint User Stories & Real-World Tasks ({currentSprint.tasks.length})
        </h3>

        {currentSprint.tasks.map((task, idx) => {
          const isDone = completedTaskIds.has(task.id);
          const showHints = expandedTaskHints[task.id];

          return (
            <div
              key={task.id}
              className={`rounded-2xl border p-5 transition-all ${
                isDone
                  ? 'bg-emerald-950/10 border-emerald-800/40'
                  : 'bg-slate-900/80 border-slate-800'
              }`}
            >
              {/* Task Header */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start space-x-3">
                  <div className="mt-0.5">
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-600" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-400">Task {idx + 1}:</span>
                      <h4 className="text-base font-bold text-slate-100">{task.title}</h4>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-950/80 text-indigo-300 border border-indigo-800/50">
                        {task.gaapStandard}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{task.category}</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  {task.sourceDocument && (
                    <button
                      onClick={() => onViewSourceDoc(task.sourceDocument!)}
                      className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold border border-slate-700 transition cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Inspect Source Doc</span>
                    </button>
                  )}

                  <button
                    onClick={() => onSelectTaskForWorkbench(task)}
                    className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md shadow-indigo-600/20 transition cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Open in Workbench</span>
                  </button>
                </div>
              </div>

              {/* Real World Scenario Description */}
              <div className="mt-4 p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 space-y-2">
                <div>
                  <strong className="text-slate-200">Real-World Enterprise Scenario: </strong>
                  {task.realWorldContext}
                </div>
                <div className="pt-2 border-t border-slate-800/60 text-indigo-300 font-medium">
                  <strong>Accounting Objective: </strong>
                  {task.objective}
                </div>
              </div>

              {/* Hints Accordion */}
              {task.hints && task.hints.length > 0 && (
                <div className="mt-3">
                  <button
                    onClick={() => toggleHints(task.id)}
                    className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-slate-200 font-semibold transition cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{showHints ? 'Hide Accounting Hints' : 'Show GAAP Guidance & Hints'}</span>
                    {showHints ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>

                  {showHints && (
                    <div className="mt-2 p-3 bg-slate-950/90 border border-slate-800 rounded-lg text-xs space-y-1.5 animate-in fade-in">
                      {task.hints.map((hint, hIdx) => (
                        <div key={hIdx} className="flex items-start space-x-2 text-slate-300">
                          <span className="text-indigo-400 font-bold">•</span>
                          <span>{hint}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Completion Banner */}
              {isDone && (
                <div className="mt-3 p-3 bg-emerald-950/30 border border-emerald-800/50 rounded-lg text-xs text-emerald-300 flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold">Task Completed! </strong>
                    {task.explanationOnComplete}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
