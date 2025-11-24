"use client";

import Link from "next/link";
import { ArrowLeft, Download, Award, RefreshCw, AlertCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import { useState } from "react";

export default function ResultsPage() {
  const [showFix, setShowFix] = useState<number | null>(null);

  // Mock data
  const result = {
    contractName: "TokenSwap.move",
    scanTime: "2 hours ago",
    securityScore: 85,
    vulnerabilities: {
      critical: 0,
      high: 1,
      medium: 2,
      low: 3,
    },
    issues: [
      {
        id: 1,
        severity: "high",
        category: "access_control",
        title: "Missing Access Control",
        description: "Public function `withdraw` lacks signer verification. Any user can call this function.",
        lineStart: 45,
        lineEnd: 52,
        codeSnippet: `45 | public fun withdraw(amount: u64) {
46 |     let balance = borrow_global_mut(...);
47 |     balance.value = balance.value - amount;
48 | }`,
        fix: `45 | public fun withdraw(
46 |     account: &signer,
47 |     amount: u64
48 | ) {
49 |     let addr = signer::address_of(account);
50 |     assert!(addr == @owner, E_NOT_AUTHORIZED);
51 |     let balance = borrow_global_mut(...);
52 |     balance.value = balance.value - amount;
53 | }`,
        explanation: "Added `account: &signer` parameter to verify caller identity. Added assertion to check if caller is authorized owner before allowing withdrawal.",
      },
      {
        id: 2,
        severity: "medium",
        category: "arithmetic",
        title: "Integer Overflow Risk",
        description: "Addition operation without overflow check.",
        lineStart: 78,
        lineEnd: 78,
        codeSnippet: `78 | total = total + amount;`,
        fix: `78 | total = total + amount;
79 | assert!(total >= amount, E_OVERFLOW);`,
        explanation: "Added overflow check after addition.",
      },
      {
        id: 3,
        severity: "medium",
        category: "resource_safety",
        title: "Resource Not Properly Stored",
        description: "Resource moved but not properly handled.",
        lineStart: 92,
        lineEnd: 95,
        codeSnippet: `92 | let resource = move_from<Resource>(addr);
93 | // Missing storage`,
        fix: `92 | let resource = move_from<Resource>(addr);
93 | move_to(account, resource);`,
        explanation: "Ensure resource is stored after being moved.",
      },
    ],
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-severity-safe";
    if (score >= 80) return "text-severity-low";
    if (score >= 70) return "text-severity-medium";
    return "text-severity-high";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 80) return "Good";
    if (score >= 70) return "Fair";
    return "Poor";
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <AlertCircle className="w-5 h-5 text-severity-critical" />;
      case "high":
        return <AlertTriangle className="w-5 h-5 text-severity-high" />;
      case "medium":
        return <AlertTriangle className="w-5 h-5 text-severity-medium" />;
      case "low":
        return <CheckCircle2 className="w-5 h-5 text-severity-low" />;
      default:
        return null;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "text-severity-critical border-severity-critical/20 bg-severity-critical/5";
      case "high":
        return "text-severity-high border-severity-high/20 bg-severity-high/5";
      case "medium":
        return "text-severity-medium border-severity-medium/20 bg-severity-medium/5";
      case "low":
        return "text-severity-low border-severity-low/20 bg-severity-low/5";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/scan" className="inline-flex items-center gap-2 text-text-muted hover:text-text mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Scan
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">{result.contractName}</h1>
              <p className="text-text-muted">Scanned {result.scanTime}</p>
            </div>
          </div>
        </div>

        {/* Security Score */}
        <div className="bg-surface border border-border rounded-xl p-8 mb-8">
          <div className="text-center">
            <div className={`text-6xl font-bold mb-2 ${getScoreColor(result.securityScore)}`}>
              {result.securityScore}/100
            </div>
            <div className="text-xl text-text-muted mb-4">
              {getScoreLabel(result.securityScore)} security posture
            </div>
            <div className="max-w-md mx-auto bg-background rounded-full h-3 overflow-hidden">
              <div
                className={`h-full ${getScoreColor(result.securityScore)} bg-current transition-all`}
                style={{ width: `${result.securityScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Vulnerability Summary */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <VulnCard severity="critical" count={result.vulnerabilities.critical} />
          <VulnCard severity="high" count={result.vulnerabilities.high} />
          <VulnCard severity="medium" count={result.vulnerabilities.medium} />
          <VulnCard severity="low" count={result.vulnerabilities.low} />
        </div>

        {/* Actions */}
        <div className="flex gap-4 mb-8">
          <button className="flex items-center gap-2 px-6 py-3 bg-surface border border-border hover:border-primary/50 rounded-lg transition-colors">
            <Download className="w-5 h-5" />
            Export PDF
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors">
            <Award className="w-5 h-5" />
            Mint Attestation NFT
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-surface border border-border hover:border-primary/50 rounded-lg transition-colors">
            <RefreshCw className="w-5 h-5" />
            Re-scan
          </button>
        </div>

        {/* Vulnerabilities */}
        <div className="bg-surface border border-border rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6">
            Vulnerabilities ({result.issues.length})
          </h2>

          <div className="space-y-4">
            {result.issues.map((issue) => (
              <div
                key={issue.id}
                className={`border rounded-lg p-6 ${getSeverityColor(issue.severity)}`}
              >
                <div className="flex items-start gap-4 mb-4">
                  {getSeverityIcon(issue.severity)}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-semibold text-lg uppercase">
                        {issue.severity}
                      </span>
                      <span className="text-text-muted">•</span>
                      <span className="text-text-muted">{issue.title}</span>
                    </div>
                    <p className="text-sm mb-3">{issue.description}</p>
                    <div className="text-xs text-text-muted mb-4">
                      Line {issue.lineStart}-{issue.lineEnd} | {issue.category}
                    </div>

                    {/* Code Snippet */}
                    <div className="bg-background rounded-lg p-4 mb-4 font-mono text-sm overflow-x-auto">
                      <pre className="text-text-muted">{issue.codeSnippet}</pre>
                    </div>

                    {/* Fix Button */}
                    <button
                      onClick={() => setShowFix(showFix === issue.id ? null : issue.id)}
                      className="text-primary hover:text-primary-light text-sm font-medium"
                    >
                      {showFix === issue.id ? "Hide Fix" : "View Fix"}
                    </button>

                    {/* Fix Suggestion */}
                    {showFix === issue.id && (
                      <div className="mt-4 border-t border-border/50 pt-4">
                        <div className="text-sm font-medium mb-2 text-severity-safe">
                          ✓ Fixed Code
                        </div>
                        <div className="bg-background rounded-lg p-4 mb-3 font-mono text-sm overflow-x-auto">
                          <pre className="text-severity-safe">{issue.fix}</pre>
                        </div>
                        <div className="text-sm text-text-muted">
                          <strong>Explanation:</strong> {issue.explanation}
                        </div>
                        <div className="mt-3 flex gap-2">
                          <button className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded text-sm">
                            Copy Fixed Code
                          </button>
                          <button className="px-4 py-2 bg-surface border border-border hover:border-primary/50 rounded text-sm">
                            Download Patch
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function VulnCard({ severity, count }: { severity: string; count: number }) {
  const getColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "text-severity-critical border-severity-critical/20 bg-severity-critical/5";
      case "high":
        return "text-severity-high border-severity-high/20 bg-severity-high/5";
      case "medium":
        return "text-severity-medium border-severity-medium/20 bg-severity-medium/5";
      case "low":
        return "text-severity-low border-severity-low/20 bg-severity-low/5";
      default:
        return "";
    }
  };

  const getIcon = (severity: string) => {
    if (severity === "critical" || severity === "high") {
      return "🔴";
    } else if (severity === "medium") {
      return "🟡";
    } else {
      return "🟢";
    }
  };

  return (
    <div className={`border rounded-lg p-4 ${getColor(severity)}`}>
      <div className="text-3xl mb-1">{getIcon(severity)}</div>
      <div className="text-3xl font-bold mb-1">{count}</div>
      <div className="text-sm capitalize">{severity}</div>
    </div>
  );
}
