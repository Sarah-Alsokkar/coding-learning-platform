"use client";

import { useEffect, useRef, useState } from "react";
import { Check, CircleHelp, Play, RotateCcw, Terminal, X } from "lucide-react";
import type { ChallengeTest } from "@/lib/curriculum";

type TestResult = { label: string; expected: string; actual: string; passed: boolean };

type CodeChallengeProps = {
  starterCode: string;
  functionName: string;
  tests: ChallengeTest[];
  onPassed: () => void;
};

function safeScriptValue(value: unknown) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function createSandboxDocument(code: string, functionName: string, tests: ChallengeTest[]) {
  const workerProgram = `
const source = ${safeScriptValue(code)};
const functionName = ${safeScriptValue(functionName)};
const testCases = ${safeScriptValue(tests)};
const results = [];
for (const test of testCases) {
  try {
    const args = JSON.parse("[" + test.input + "]");
    const run = new Function("args", source + "\\nreturn " + functionName + "(...args);");
    const actual = run(args);
    const actualText = String(actual);
    results.push({ label: test.label, expected: test.expected, actual: actualText, passed: actualText === test.expected });
  } catch (error) {
    results.push({ label: test.label, expected: test.expected, actual: error instanceof Error ? error.message : "حدث خطأ", passed: false });
  }
}
self.postMessage({ kind: "madar-challenge-result", results });`;

  return `<!doctype html>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; connect-src 'none'; img-src 'none'; style-src 'none'">
<script>
const workerCode = ${safeScriptValue(workerProgram)};
const workerUrl = URL.createObjectURL(new Blob([workerCode], { type: "text/javascript" }));
const worker = new Worker(workerUrl);
let finished = false;
function finish(result) {
  if (finished) return;
  finished = true;
  worker.terminate();
  URL.revokeObjectURL(workerUrl);
  parent.postMessage(result, "*");
}
worker.onmessage = (event) => finish(event.data);
worker.onerror = () => finish({ kind: "madar-challenge-result", results: [] });
setTimeout(() => finish({ kind: "madar-challenge-result", results: ${safeScriptValue(tests.map((test) => ({ label: test.label, expected: test.expected, actual: "انتهت مهلة التنفيذ", passed: false })))} }), 1500);
</script>`;
}

export function CodeChallenge({ starterCode, functionName, tests, onPassed }: CodeChallengeProps) {
  const [code, setCode] = useState(starterCode);
  const [source, setSource] = useState("");
  const [results, setResults] = useState<TestResult[] | null>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const awardedRef = useRef(false);

  useEffect(() => {
    function receiveResult(event: MessageEvent) {
      if (event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.kind !== "madar-challenge-result" || !Array.isArray(event.data.results)) return;
      const nextResults = event.data.results as TestResult[];
      setResults(nextResults);
      if (nextResults.length > 0 && nextResults.every((result) => result.passed) && !awardedRef.current) {
        awardedRef.current = true;
        onPassed();
      }
    }

    window.addEventListener("message", receiveResult);
    return () => window.removeEventListener("message", receiveResult);
  }, [onPassed]);

  function runTests() {
    setResults(null);
    setSource(createSandboxDocument(code, functionName, tests));
  }

  function resetCode() {
    setCode(starterCode);
    setResults(null);
    setSource("");
  }

  const passedCount = results?.filter((result) => result.passed).length ?? 0;

  return (
    <section className="challenge-panel" aria-labelledby="challenge-title">
      <div className="challenge-heading">
        <div><span className="challenge-kicker"><Terminal size={15} /> مساحة التمرين</span><h2 id="challenge-title">اكتب الحل واختبره</h2></div>
        <button className="icon-button" onClick={resetCode} type="button" aria-label="إعادة الشيفرة الابتدائية" title="إعادة الشيفرة الابتدائية"><RotateCcw /></button>
      </div>
      <div className="editor-toolbar"><span><i /> JavaScript</span><span>function {functionName}(...)</span></div>
      <label className="visually-hidden" htmlFor="challenge-code">محرر الشيفرة</label>
      <textarea id="challenge-code" className="code-editor" dir="ltr" spellCheck={false} value={code} onChange={(event) => { setCode(event.target.value); setResults(null); }} />
      <div className="challenge-actions"><span><CircleHelp size={14} /> تُشغّل الاختبارات داخل إطار معزول في المتصفح.</span><button className="button-primary run-button" type="button" onClick={runTests}><Play size={15} fill="currentColor" />تشغيل الاختبارات</button></div>
      <div className="test-console" aria-live="polite">
        <div className="console-heading"><Terminal size={15} /> حالات الاختبار {results && <span>{passedCount} / {results.length} ناجحة</span>}</div>
        {results ? results.map((result, index) => (
          <div className={`test-result${result.passed ? " passed" : " failed"}`} key={`${result.label}-${index}`}>
            {result.passed ? <Check size={15} /> : <X size={15} />}
            <span>{result.label}</span>
            <code dir="ltr">{result.actual}</code>
          </div>
        )) : <p className="console-empty">شغّل الاختبارات لترى النتيجة. كل الحالات مطلوبة لإكمال التحدي.</p>}
        {results && passedCount === results.length && <p className="challenge-success">أحسنت، جميع الحالات نجحت وأُضيفت نقاط هذا التحدي.</p>}
      </div>
      <iframe className="sandbox-runner" ref={frameRef} sandbox="allow-scripts" srcDoc={source} title="بيئة تشغيل الشيفرة المعزولة" />
    </section>
  );
}
