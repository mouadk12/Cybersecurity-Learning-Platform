import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getToolById, Tool } from '../data/curriculum';
import { useProgress } from '../hooks/useProgress';

interface AssessmentPageProps {
  toolId: string;
}

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  lessonTitle: string;
}

interface PracticalTask {
  id: string;
  lessonTitle: string;
  task: string;
}

interface OutputSample {
  id: string;
  lessonTitle: string;
  observation: string;
}

interface TroubleshootingItem {
  id: string;
  lessonTitle: string;
  mistake: string;
}

interface AssessmentContent {
  practicalTasks: PracticalTask[];
  outputSamples: OutputSample[];
  troubleshootingItems: TroubleshootingItem[];
}

const selectEvenly = <T,>(items: T[], count: number): T[] => {
  if (items.length <= count) return items;

  const step = items.length / count;
  return Array.from({ length: count }, (_, index) => items[Math.floor(index * step)]);
};

const buildAssessmentContent = (tool: Tool | undefined): AssessmentContent => {
  if (!tool) {
    return { practicalTasks: [], outputSamples: [], troubleshootingItems: [] };
  }

  const lessons = tool.modules.flatMap(module => module.lessons);

  const practicalTasks = selectEvenly(lessons, 3).map(lesson => ({
    id: `practice-${lesson.id}`,
    lessonTitle: lesson.title,
    task: lesson.independentPractice.task,
  }));

  const outputSamples = selectEvenly(lessons, 3)
    .flatMap(lesson =>
      lesson.practicalDemonstration.expectedObservations
        .slice(0, 2)
        .map((observation, index) => ({
          id: `output-${lesson.id}-${index}`,
          lessonTitle: lesson.title,
          observation,
        })),
    )
    .slice(0, 3);

  const troubleshootingItems: TroubleshootingItem[] = [];
  selectEvenly(lessons, 3).forEach(lesson => {
    const mistake = lesson.commonMistakes[0];
    if (!mistake) return;
    troubleshootingItems.push({
      id: `troubleshoot-${lesson.id}`,
      lessonTitle: lesson.title,
      mistake: mistake.mistake,
    });
  });

  return { practicalTasks, outputSamples, troubleshootingItems };
};

const documentationTask = {
  id: 'd1',
  objective: 'Document the tool usage session',
  environment: 'Local test environment',
  methodology: 'Steps performed',
  observations: 'Key findings',
  evidence: 'Sample output captured',
  findings: 'Security observations',
  conclusion: 'Final assessment',
  recommendedImprovements: 'Suggested next steps',
};

const documentationFields: Array<keyof typeof documentationTask> = [
  'objective',
  'environment',
  'methodology',
  'observations',
  'evidence',
  'findings',
  'conclusion',
  'recommendedImprovements',
];

const buildKnowledgeQuestions = (tool: Tool | undefined): QuizQuestion[] => {
  if (!tool) return [];

  const lessons = tool.modules.flatMap(module => module.lessons);
  const answerPool: string[] = [];

  lessons.forEach(lesson => {
    lesson.knowledgeReview.answers.forEach(answer => {
      const trimmed = answer.trim();
      if (trimmed !== '') answerPool.push(trimmed);
    });
  });

  const questions: QuizQuestion[] = [];

  lessons.forEach(lesson => {
    lesson.knowledgeReview.questions.forEach((question, index) => {
      const correctAnswer = lesson.knowledgeReview.answers[index]?.trim();
      if (!correctAnswer) return;

      const candidates = [
        ...lesson.knowledgeReview.answers
          .filter((_, answerIndex) => answerIndex !== index)
          .map(answer => answer.trim()),
        ...answerPool,
      ];

      const seen = new Set<string>([correctAnswer.toLowerCase()]);
      const distractors: string[] = [];

      candidates.forEach(candidate => {
        if (candidate === '' || seen.has(candidate.toLowerCase())) return;
        seen.add(candidate.toLowerCase());
        distractors.push(candidate);
      });

      const options = [correctAnswer, ...distractors.slice(0, 3)].sort((a, b) =>
        a.localeCompare(b),
      );

      questions.push({
        id: `${lesson.id}-q${index}`,
        question,
        options,
        correctAnswer,
        lessonTitle: lesson.title,
      });
    });
  });

  if (questions.length <= 10) return questions;

  // Sample evenly across the whole tool so the assessment covers the curriculum.
  const step = questions.length / 10;
  return Array.from({ length: 10 }, (_, index) => questions[Math.floor(index * step)]);
};

const AssessmentPage: React.FC<AssessmentPageProps> = ({ toolId }) => {
  const progress = useProgress();
  const tool = useMemo(() => getToolById(toolId), [toolId]);
  const knowledgeQuestions = useMemo(
    () => buildKnowledgeQuestions(tool),
    [tool],
  );
  const assessmentContent = useMemo(
    () => buildAssessmentContent(tool),
    [tool],
  );

  const [currentPart, setCurrentPart] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number | null>(null);
  const [knowledgeCorrect, setKnowledgeCorrect] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleAnswerChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setAnswers(previous => ({ ...previous, [name]: value }));
  };

  const allKnowledgeAnswered =
    knowledgeQuestions.length === 0 ||
    knowledgeQuestions.every(question => answers[question.id]);

  const documentationComplete = documentationFields.every(field =>
    Boolean(answers[field]?.trim()),
  );

  const reviewQuestions = knowledgeQuestions.filter(
    question => answers[question.id] !== question.correctAnswer,
  );

  const submitAssessment = () => {
    if (!tool) return;

    const correct = knowledgeQuestions.filter(
      question => answers[question.id] === question.correctAnswer,
    ).length;

    const practicalParts = [
      answers.practical,
      answers.output,
      answers.troubleshooting,
    ].filter(answer => Boolean(answer?.trim())).length;

    const documentationPoints = documentationComplete ? 1 : 0;
    const earned = correct + practicalParts + documentationPoints;
    const total = knowledgeQuestions.length + 4;
    const percentage = total > 0 ? Math.round((earned / total) * 100) : 0;

    setKnowledgeCorrect(correct);
    setScore(percentage);
    setShowResults(true);
    setCurrentPart(1);
    progress.recordAssessment(tool.id, percentage, percentage >= 80);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const retakeAssessment = () => {
    setAnswers({});
    setScore(null);
    setKnowledgeCorrect(0);
    setShowResults(false);
    setCurrentPart(1);
  };

  if (!tool) {
    return (
      <div className="min-h-screen bg-background text-foreground p-8">
        <h1 className="text-2xl font-bold mb-3">Tool not found</h1>
        <p className="text-muted-foreground mb-4">
          The requested tool does not exist in the curriculum.
        </p>
        <Link to="/" className="text-primary hover:underline">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  if (knowledgeQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-3xl mx-auto p-8">
          <Link
            to={`/tools/${tool.id}`}
            className="text-sm text-primary hover:underline"
          >
            ← Back to {tool.name}
          </Link>
          <h2 className="text-2xl font-bold mt-2 mb-3">
            {tool.name} — Comprehensive Assessment
          </h2>
          <div className="rounded-lg border border-border bg-muted/20 p-4">
            <p className="text-muted-foreground">
              This tool's curriculum does not contain any lessons yet, so the
              comprehensive assessment cannot be completed. The assessment
              becomes available once lesson content and knowledge review
              questions are authored.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const assessment = progress.getAssessment(tool.id);
  const passed = (score ?? 0) >= 80;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <Link
              to={`/tools/${tool.id}`}
              className="text-sm text-primary hover:underline"
            >
              ← Back to {tool.name}
            </Link>
            <h2 className="text-2xl font-bold mt-1">
              {tool.name} — Comprehensive Assessment
            </h2>
            <p className="text-muted-foreground">
              {currentPart}/5 parts • Passing score: 80%
            </p>
          </div>
          <div className="text-sm text-muted-foreground text-right">
            {assessment ? (
              <>
                <div>
                  Last score: <strong>{assessment.score}%</strong>
                </div>
                <div>
                  Attempts: {assessment.attempts} •{' '}
                  {assessment.passed ? 'Passed' : 'Not passed'}
                </div>
              </>
            ) : (
              <div>No previous attempts</div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2 mb-6">
          {Array.from({ length: 5 }, (_, index) => ({
            part: index + 1,
            name: [
              'Knowledge',
              'Practical',
              'Output Interpretation',
              'Troubleshooting',
              'Documentation',
            ][index],
          })).map(part => (
            <div
              key={part.part}
              className={`rounded-md border px-2 py-2 text-center text-xs ${
                currentPart === part.part
                  ? 'border-primary bg-primary/10 text-primary'
                  : currentPart > part.part
                    ? 'border-success/40 bg-success/10 text-success'
                    : 'border-border bg-muted/20 text-muted-foreground'
              }`}
            >
              <div className="font-bold">{part.part}</div>
              <div className="hidden sm:block truncate">{part.name}</div>
            </div>
          ))}
        </div>

        {showResults && score !== null && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              passed ? 'bg-success/20' : 'bg-error/20'
            }`}
          >
            <h3 className="font-medium mb-2">
              {passed ? 'Congratulations!' : 'Keep Trying'}
            </h3>
            <p className="text-lg font-bold">{score}%</p>
            <p className="text-muted-foreground">
              Knowledge questions correct: {knowledgeCorrect}/
              {knowledgeQuestions.length}. Practical parts completed:{' '}
              {
                [answers.practical, answers.output, answers.troubleshooting].filter(
                  answer => Boolean(answer?.trim()),
                ).length
              }
              /3. Documentation:{' '}
              {documentationComplete ? 'completed' : 'incomplete'}.
            </p>
            <p className="text-muted-foreground mt-1">
              {passed
                ? 'You passed! Tool mastery requires passing this assessment.'
                : 'Review your answers and try again. A score of 80% or higher is required to pass.'}
            </p>
            {reviewQuestions.length > 0 && (
              <div className="mt-4">
                <h4 className="font-medium mb-2">Review these questions</h4>
                <div className="space-y-2">
                  {reviewQuestions.map(question => (
                    <div
                      key={question.id}
                      className="rounded-md bg-background/60 p-3 text-sm"
                    >
                      <p className="font-medium">{question.question}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Your answer: {answers[question.id] || 'No answer selected'}
                      </p>
                      <p className="text-xs text-success mt-1">
                        Correct answer: {question.correctAnswer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <button
              onClick={retakeAssessment}
              className="mt-3 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Retake Assessment
            </button>
          </div>
        )}

        {currentPart === 1 && (
          <section className="mb-8">
            <h3 className="font-medium mb-3">Part 1: Knowledge Assessment</h3>
            {knowledgeQuestions.length === 0 ? (
              <p className="text-sm text-muted-foreground mb-4">
                No knowledge review questions are available for this tool yet.
                The practical sections will be scored on completion.
              </p>
            ) : (
              <p className="text-sm text-muted-foreground mb-4">
                Answer the knowledge review questions drawn from this tool's
                lessons.
              </p>
            )}

            {knowledgeQuestions.map((question, index) => (
              <div
                key={question.id}
                className="mb-4 p-3 rounded-md bg-muted/50"
              >
                <p className="font-medium mb-1">
                  {index + 1}. {question.question}
                </p>
                <p className="text-xs text-muted-foreground mb-2">
                  From lesson: {question.lessonTitle}
                </p>
                {question.options.map(option => (
                  <label
                    key={option}
                    className="flex items-start gap-2 mb-2 text-sm text-muted-foreground"
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option}
                      checked={answers[question.id] === option}
                      onChange={handleAnswerChange}
                      className="mt-1 accent-primary"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            ))}

            <button
              onClick={() => setCurrentPart(2)}
              className="mt-3 rounded-md bg-primary w-full px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              disabled={!allKnowledgeAnswered}
            >
              {allKnowledgeAnswered
                ? 'Next: Practical Assessment'
                : 'Please answer all questions first'}
            </button>
          </section>
        )}

        {currentPart === 2 && (
          <section>
            <h3 className="font-medium mb-3">Part 2: Practical Assessment</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Apply {tool.name} to the following tasks drawn from this tool's
              lessons. Record the commands or steps you would run and the result
              you expect.
            </p>
            {assessmentContent.practicalTasks.map(task => (
              <div key={task.id} className="mb-3 p-3 rounded-md bg-muted/50">
                <p className="text-sm text-muted-foreground">
                  <strong>{task.lessonTitle}:</strong> {task.task}
                </p>
              </div>
            ))}
            <textarea
              name="practical"
              value={answers.practical || ''}
              onChange={handleAnswerChange}
              className="w-full p-2 rounded-md border border-border bg-background mt-2 min-h-32"
              placeholder="Describe the steps you would take and the expected result..."
            />
            <button
              onClick={() => setCurrentPart(3)}
              className="mt-3 rounded-md bg-primary w-full px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              disabled={!answers.practical?.trim()}
            >
              Next: Output Interpretation
            </button>
          </section>
        )}

        {currentPart === 3 && (
          <section>
            <h3 className="font-medium mb-3">Part 3: Output Interpretation</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Interpret the following expected observations from this tool's
              practical demonstrations. Explain what each one indicates and why
              it matters.
            </p>
            <div className="space-y-2 mb-3">
              {assessmentContent.outputSamples.map(sample => (
                <div
                  key={sample.id}
                  className="p-3 rounded-md bg-muted/50 text-sm text-muted-foreground"
                >
                  <strong>{sample.lessonTitle}:</strong> {sample.observation}
                </div>
              ))}
            </div>
            <textarea
              name="output"
              value={answers.output || ''}
              onChange={handleAnswerChange}
              className="w-full p-2 rounded-md border border-border bg-background mt-2 min-h-32"
              placeholder="Explain what each observation indicates..."
            />
            <button
              onClick={() => setCurrentPart(4)}
              className="mt-3 rounded-md bg-primary w-full px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              disabled={!answers.output?.trim()}
            >
              Next: Troubleshooting
            </button>
          </section>
        )}

        {currentPart === 4 && (
          <section>
            <h3 className="font-medium mb-3">Part 4: Troubleshooting</h3>
            <p className="text-sm text-muted-foreground mb-3">
              For each common problem below, identify the likely cause and the
              steps you would take to resolve or avoid it.
            </p>
            <div className="space-y-2 mb-3">
              {assessmentContent.troubleshootingItems.map(item => (
                <div
                  key={item.id}
                  className="p-3 rounded-md bg-muted/50 text-sm text-muted-foreground"
                >
                  <strong>{item.lessonTitle}:</strong> {item.mistake}
                </div>
              ))}
            </div>
            <textarea
              name="troubleshooting"
              value={answers.troubleshooting || ''}
              onChange={handleAnswerChange}
              className="w-full p-2 rounded-md border border-border bg-background mt-2 min-h-32"
              placeholder="Describe the causes and solutions..."
            />
            <button
              onClick={() => setCurrentPart(5)}
              className="mt-3 rounded-md bg-primary w-full px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              disabled={!answers.troubleshooting?.trim()}
            >
              Next: Documentation
            </button>
          </section>
        )}

        {currentPart === 5 && (
          <section>
            <h3 className="font-medium mb-3">Part 5: Documentation</h3>
            <p className="text-muted-foreground mb-4">
              <strong>Objective:</strong> {documentationTask.objective}
            </p>
            <div className="space-y-3">
              {documentationFields.map(field => (
                <textarea
                  key={field}
                  name={field}
                  value={answers[field] || ''}
                  onChange={handleAnswerChange}
                  className="w-full p-2 rounded-md border border-border bg-background h-24"
                  placeholder={documentationTask[field]}
                />
              ))}
            </div>
            <button
              onClick={submitAssessment}
              className="mt-4 rounded-md bg-primary w-full px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              disabled={!documentationComplete}
            >
              {documentationComplete
                ? 'Submit Assessment'
                : 'Please complete all documentation fields'}
            </button>
          </section>
        )}
      </div>
    </div>
  );
};

export default AssessmentPage;
