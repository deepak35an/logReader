// services/aiEngine.js
// Advanced heuristic-based analyzer — detects 15+ error categories.

const analyze = async (parsed = {}) => {
  const raw = parsed.raw || "";
  const text = raw.toLowerCase();

  const match = (pattern) => pattern.test(text);

  // 1. Null / Undefined
  if (match(/cannot read property|undefined|nullpointer|is not defined/)) {
    return {
      errorCategory: "Null/Undefined Runtime Error",
      confidence: 0.95,
      possibleCauses: [
        "Accessing a property of null or undefined",
        "Async call returned empty data",
      ],
      suggestions: [
        "Add null checks and fallback values",
        "Validate API responses",
        "Ensure variables are initialized",
      ],
    };
  }

  // 2. Syntax Errors
  if (match(/syntaxerror|unexpected token|unexpected end|parse error/)) {
    return {
      errorCategory: "Syntax Error",
      confidence: 0.97,
      possibleCauses: [
        "Broken JSON",
        "Missing comma, bracket, or quote",
      ],
      suggestions: [
        "Use a code formatter or linter",
        "Validate JSON using an online validator",
        "Check the line above the error",
      ],
    };
  }

  // 3. Module Import Errors
  if (match(/module not found|cannot find module|import error/)) {
    return {
      errorCategory: "Module/Dependency Error",
      confidence: 0.9,
      possibleCauses: [
        "Missing dependency",
        "Wrong import path",
      ],
      suggestions: [
        "Run npm install",
        "Check module file path",
        "Verify tsconfig and Babel aliases",
      ],
    };
  }

  // 4. Database Errors
  if (match(/mongo|mongoose|econnrefused|database|connection failed/)) {
    return {
      errorCategory: "Database Error",
      confidence: 0.92,
      possibleCauses: [
        "DB server offline",
        "Invalid connection URI",
        "Authentication failure",
      ],
      suggestions: [
        "Restart MongoDB/Postgres",
        "Verify credentials",
        "Check network or firewall rules",
      ],
    };
  }

  // 5. Timeout Errors
  if (match(/timeout|timed out|request took too long/)) {
    return {
      errorCategory: "Timeout Error",
      confidence: 0.88,
      possibleCauses: [
        "Long-running query",
        "Slow network",
        "External API failure",
      ],
      suggestions: [
        "Increase timeout duration",
        "Optimize slow queries",
        "Add retry logic",
      ],
    };
  }

  // 6. JSON Parsing Issues
  if (match(/json\.parse|unexpected token.*json/)) {
    return {
      errorCategory: "JSON Parse Error",
      confidence: 0.93,
      possibleCauses: [
        "Invalid JSON structure",
      ],
      suggestions: [
        "Fix JSON input",
        "Check missing commas or invalid characters",
      ],
    };
  }

  // 7. Circular JSON
  if (match(/circular structure|circular json/)) {
    return {
      errorCategory: "Circular JSON Error",
      confidence: 0.9,
      possibleCauses: [
        "Object references itself",
      ],
      suggestions: [
        "Break recursive references",
        "Use `flatted` or `circular-json` libraries",
      ],
    };
  }

  // 8. Maximum Call Stack
  if (match(/maximum call stack|stack overflow/)) {
    return {
      errorCategory: "Stack Overflow (Infinite Recursion)",
      confidence: 0.96,
      possibleCauses: [
        "Recursive function without base condition",
      ],
      suggestions: [
        "Add termination condition",
        "Check deepMerge() or recursive loops",
      ],
    };
  }

  // 9. Worker/Thread Crash
  if (match(/worker.*exit code|thread/)) {
    return {
      errorCategory: "Worker Thread Crash",
      confidence: 0.9,
      possibleCauses: [
        "Heavy CPU tasks",
        "Unhandled error inside worker",
      ],
      suggestions: [
        "Add try/catch inside worker",
        "Use message-based error handling",
      ],
    };
  }

  // 10. FS Errors
  if (match(/enoent|fs\.|no such file or directory/)) {
    return {
      errorCategory: "File System Error",
      confidence: 0.89,
      possibleCauses: [
        "Missing file path",
        "Permission denied",
      ],
      suggestions: [
        "Verify file exists",
        "Check read/write permissions",
      ],
    };
  }

  // 11. ReferenceError
  if (match(/referenceerror/)) {
    return {
      errorCategory: "Reference Error",
      confidence: 0.85,
      possibleCauses: [
        "Variable used before declaration",
      ],
      suggestions: [
        "Check variable scope",
        "Initialize variables properly",
      ],
    };
  }

  // 12. TypeError
  if (match(/typeerror/)) {
    return {
      errorCategory: "Type Error",
      confidence: 0.85,
      possibleCauses: [
        "Incorrect data type passed to a function",
      ],
      suggestions: [
        "Validate input types",
        "Check API or function input",
      ],
    };
  }

  // 13. Promise/Async Errors
  if (match(/unhandled rejection|promise rejection/)) {
    return {
      errorCategory: "Promise/Async Error",
      confidence: 0.84,
      possibleCauses: [
        "Missing await",
        "Unhandled async exception",
      ],
      suggestions: [
        "Wrap async code in try/catch",
        "Use Promise.allSettled for bulk promises",
      ],
    };
  }

  // 14. Auth Errors
  if (match(/jwt|token|unauthorized|forbidden/)) {
    return {
      errorCategory: "Authentication/Authorization Error",
      confidence: 0.82,
      possibleCauses: [
        "Invalid token",
        "Expired JWT",
        "Missing auth header",
      ],
      suggestions: [
        "Regenerate token",
        "Check Authorization header",
      ],
    };
  }

  // 15. Unknown (fallback)
  return {
    errorCategory: "Unclassified Error",
    confidence: 0.5,
    possibleCauses: ["No matching pattern found"],
    suggestions: ["Read error carefully for context"],
  };
};

export default { analyze };
