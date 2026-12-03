import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { domains } from '../data/curriculum';
import type { Domain, Tool } from '../data/curriculum';

const countDomainLessons = (domain: Domain): number =>
  domain.tools.reduce(
    (total, tool) =>
      total +
      tool.modules.reduce(
        (moduleTotal, module) => moduleTotal + module.lessons.length,
        0,
      ),
    0,
  );

const DomainsBrowser: React.FC = () => {
  const navigate = useNavigate();

  const openDomain = (tools: Tool[]) => {
    if (tools[0]) {
      navigate(`/tools/${tools[0].id}`);
      return;
    }
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <Link
              to="/"
              className="text-sm text-primary hover:underline"
            >
              ← Back to Dashboard
            </Link>
            <h2 className="text-2xl font-bold mt-2">Learning Domains</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {domains.map(domain => {
            const lessonCount = countDomainLessons(domain);

            return (
              <div
                key={domain.id}
                role="button"
                tabIndex={0}
                className="group rounded-lg border border-border hover:border-primary transition-colors cursor-pointer min-h-64 flex flex-col bg-muted/10"
                onClick={() => openDomain(domain.tools)}
                onKeyDown={event => {
                  if (event.target !== event.currentTarget) return;
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openDomain(domain.tools);
                  }
                }}
              >
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-border"
                      style={{ backgroundColor: domain.color }}
                    />
                    <div className="text-xl font-bold text-foreground">
                      {domain.title}
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {domain.description}
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-2">
                    <div>
                      <div className="text-xs font-medium text-muted-foreground">
                        Tools:
                      </div>
                      <div className="text-lg font-bold">
                        {domain.tools.length}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-medium text-muted-foreground">
                        Lessons:
                      </div>
                      <div className="text-lg font-bold">{lessonCount}</div>
                    </div>
                  </div>
                  {lessonCount === 0 && (
                    <p className="mt-2 text-xs text-warning">
                      Curriculum not authored yet.
                    </p>
                  )}
                  {domain.tools.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {domain.tools.slice(0, 4).map(tool => (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={event => {
                            event.stopPropagation();
                            navigate(`/tools/${tool.id}`);
                          }}
                          className="rounded bg-muted/50 px-2 py-1 text-xs text-muted-foreground hover:bg-primary/20 hover:text-primary"
                        >
                          {tool.name}
                        </button>
                      ))}
                      {domain.tools.length > 4 && (
                        <span className="px-1 py-1 text-xs text-muted-foreground">
                          +{domain.tools.length - 4} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DomainsBrowser;
