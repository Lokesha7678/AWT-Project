import React, { useState } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('code'); // 'code' or 'github'
  const [code, setCode] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleScan = async () => {
    setError('');
    setLoading(true);
    setResult(null);

    const payload = activeTab === 'code' ? { code } : { repoUrl };

    if (activeTab === 'code' && !code.trim()) {
      setError('Please enter or paste some code to scan.');
      setLoading(false);
      return;
    }
    if (activeTab === 'github' && !repoUrl.trim()) {
      setError('Please enter a valid GitHub repository URL.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Scanning failed.');
      }
    } catch (err) {
      setError('Failed to connect to backend server. Make sure it is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2.5 rounded-xl text-white font-bold text-xl shadow-lg shadow-blue-500/20">🛡️</div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              SecurDev Suite <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/30">Enterprise Edition</span>
            </h1>
            <p className="text-xs text-slate-400">AI-Powered SAST, Secret Leak Prevention & Compliance Auditor</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs text-slate-300 font-medium">Backend Connected</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Panel (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Target Source</h2>
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
              <button 
                onClick={() => setActiveTab('code')}
                className={`text-xs px-3 py-1 rounded-md transition ${activeTab === 'code' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'}`}>
                Snippet
              </button>
              <button 
                onClick={() => setActiveTab('github')}
                className={`text-xs px-3 py-1 rounded-md transition ${activeTab === 'github' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'}`}>
                GitHub Repo
              </button>
            </div>
          </div>

          {activeTab === 'code' ? (
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-slate-400">Paste code snippet or config:</span>
                <button 
                  onClick={() => setCode('const apiKey = "AKIAIOSFODNN7EXAMPLE";\nconst token = "ghp_1234567890abcdefghijklmnopqrstuvwxyzAB";\neval("console.log(userInput)");\nconst query = "SELECT * FROM users WHERE name = \'" + req.body.user + "\';";')}
                  className="text-xs bg-slate-800 hover:bg-slate-700 text-blue-400 px-2.5 py-1 rounded-md transition border border-slate-700">
                  Load Vulnerable Sample
                </button>
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Type or paste your code here..."
                className="flex-1 w-full bg-slate-950 text-slate-200 p-4 rounded-xl font-mono text-xs border border-slate-800 focus:outline-none focus:border-blue-500 resize-none min-h-[320px]"
              />
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-center space-y-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <label className="text-xs font-semibold text-slate-300">Repository HTTPS URL</label>
                <input 
                  type="text"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/organization/repository"
                  className="w-full bg-slate-900 text-slate-200 px-3.5 py-2.5 rounded-lg text-xs border border-slate-700 focus:outline-none focus:border-blue-500 font-mono"
                />
                <p className="text-[11px] text-slate-500">SecurDev Suite will connect via webhook/API, clone target branches, and scan for uncommitted secret leaks.</p>
              </div>
            </div>
          )}

          {error && <p className="text-rose-400 text-xs mt-3 bg-rose-950/30 p-2.5 rounded-lg border border-rose-900/50">{error}</p>}
          
          <button
            onClick={handleScan}
            disabled={loading}
            className="mt-4 w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50 flex items-center justify-center space-x-2 shadow-lg shadow-blue-600/25">
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing AST & Consulting AI...
              </span>
            ) : (
              <span>Run Automated Security Audit</span>
            )}
          </button>
        </div>

        {/* Right Column: Scan Results & Analytics (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Security Audit & Compliance Report</h2>
          
          <div className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-y-auto flex flex-col min-h-[350px]">
            {!result && !loading && (
              <div className="m-auto text-center text-slate-500 space-y-2">
                <p className="text-3xl mb-1">🔍</p>
                <p className="text-sm font-medium">Awaiting security scan execution</p>
                <p className="text-xs text-slate-600">Provide code or a repository URL on the left and click run audit.</p>
              </div>
            )}

            {loading && (
              <div className="m-auto text-center text-slate-400 space-y-2">
                <div className="inline-block w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm">Running pattern matching & generating Gemini AI patches...</p>
              </div>
            )}

            {result && (
              <div className="space-y-4">
                {/* Scorecards */}
                <div className="grid grid-cols-3 gap-3 pb-3 border-b border-slate-800">
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-center">
                    <p className="text-[11px] text-slate-400 uppercase">Security Grade</p>
                    <p className={`text-2xl font-black mt-1 ${result.securityGrade === 'A+' || result.securityGrade === 'A' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {result.securityGrade}
                    </p>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-center">
                    <p className="text-[11px] text-slate-400 uppercase">Risk Score</p>
                    <p className="text-2xl font-bold text-slate-100 mt-1">{result.securityScore}<span className="text-xs text-slate-500">/100</span></p>
                  </div>
                  <div className={`p-3 rounded-xl border text-center ${result.issuesFound > 0 ? 'bg-rose-950/20 border-rose-900/40' : 'bg-emerald-950/20 border-emerald-900/40'}`}>
                    <p className="text-[11px] text-slate-400 uppercase">Issues Found</p>
                    <p className={`text-2xl font-bold mt-1 ${result.issuesFound > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {result.issuesFound}
                    </p>
                  </div>
                </div>

                {/* AI Code Patch Advisor */}
                {result.aiRecommendation && (
                  <div className="bg-blue-950/20 border border-blue-900/40 p-3.5 rounded-xl space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-400 uppercase tracking-wide flex items-center gap-1">
                        ✨ AI Automated Remediation Patch
                      </span>
                      <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30">Gemini 2.5 Flash</span>
                    </div>
                    <pre className="text-xs text-slate-300 font-mono bg-slate-950 p-3 rounded-lg border border-slate-800 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                      {result.aiRecommendation}
                    </pre>
                  </div>
                )}

                {result.issues.length === 0 ? (
                  <div className="text-center py-6 bg-emerald-950/20 border border-emerald-900/30 rounded-xl">
                    <p className="text-emerald-400 font-semibold mb-1">No vulnerabilities or secret leaks found!</p>
                    <p className="text-xs text-slate-400">Your code passed all security audits.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Detected Vulnerabilities ({result.issues.length})</h3>
                    {result.issues.map((issue, idx) => (
                      <div key={idx} className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className={`px-2 py-0.5 text-[11px] font-bold rounded ${
                            issue.severity === 'Critical' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          }`}>
                            {issue.severity} • {issue.type}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded border border-slate-700 font-mono">{issue.cwe}</span>
                            <span className="text-[10px] bg-purple-950/50 text-purple-300 px-1.5 py-0.5 rounded border border-purple-900/50 font-mono">{issue.owasp}</span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-200">{issue.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;