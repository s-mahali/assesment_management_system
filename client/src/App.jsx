import React, { useState, useEffect } from "react";
import {
  FileText,
  Loader2,
  User,
  Lock,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from "lucide-react";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";

const AppContainer = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-900 text-white font-sans antialiased">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-blue-900/60 to-gray-900" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiIgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwy5NSwwLjA1KSI+PHBhdGggZD0iTTAgLjUgMzIgLjVtMCAxNi0zMiAwTTIyIDAgMjIgMzJtLTE2IDAtMTYgMzIiLz48L3N2Zz4=')] opacity-50"></div>
      <div className="relative z-10">{children}</div>
    </div>
  );
};

const AuthPage = ({ onLoginSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Check for token on load to auto-login
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      onLoginSuccess();
    }
  }, [onLoginSuccess]);

  const handleAuthAction = async (e) => {
    e.preventDefault();

    try {
      let response;
      if (isLoginView) {
        response = await axios.post(
          "http://localhost:3000/api/login",
          {
            email,
            password,
          },
          {
            withCredentials: true,
          }
        );
      } else {
        response = await axios.post(
          "http://localhost:3000/api/signup",
          {
            email,
            password,
          },
          {
            withCredentials: true,
          }
        );
      }

      if (response.data.status) {
        onLoginSuccess();
        console.log("✅ Auth successful:", response.data);
        toast.success(isLoginView ? "Login successful!" : "Signup successful!");
      } else {
        console.log("⚠️ Auth failed:", response.data.message);
      }
    } catch (error) {
      console.log("Error in auth:", error.response?.data || error.message);
      toast.error(error?.response?.data?.message || "Authentication error");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md">
        <div className="bg-gray-900/60 backdrop-blur-xl p-8 rounded-2xl border border-blue-500/20 shadow-2xl shadow-blue-500/10">
          <div className="text-center mb-8">
            <FileText className="w-14 h-14 mx-auto text-blue-400" />
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
              Report Access Portal
            </h1>
            <p className="mt-2 text-md text-gray-400">
              {isLoginView ? "Sign in to continue" : "Create an account"}
            </p>
          </div>
          <form onSubmit={handleAuthAction} className="space-y-6">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 w-full p-3 bg-gray-800/50 border border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                placeholder="you@example.com"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 w-full p-3 bg-gray-800/50 border border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full group flex items-center justify-center p-3 border border-transparent rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 transition-all transform hover:scale-102 active:scale-98"
            >
              <span className="font-semibold">
                {isLoginView ? "Sign in" : "Create Account"}
              </span>
              <ArrowRight className="w-5 h-5 ml-2 transform transition-transform group-hover:translate-x-1" />
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-gray-400">
            {isLoginView ? "No account?" : "Have an account?"}
            <button
              onClick={() => setIsLoginView(!isLoginView)}
              className="ml-1 font-semibold text-blue-400 hover:text-blue-300 hover:underline"
            >
              {isLoginView ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Report Generation Component ---
const ReportDashboard = ({ onLogout }) => {
  const [sessionId, setSessionId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    if (!sessionId) {
      setResult({
        status: "error",
        message: "Please enter a valid Session ID.",
      });
      return;
    }
    setIsLoading(true);
    setResult(null);

    let response = await axios
      .get(`http://localhost:3000/api/generate-report/${sessionId}`, {
        withCredentials: true,
      })
      .catch((err) => {
        console.log(
          "Error generating report:",
          err.response?.data || err.message
        );
        setResult({
          status: "error",
          message: err.response?.data?.message || "Error generating report.",
        });
        setIsLoading(false);
      });

    if (response && response.data && response.data.status) {
      setResult({
        status: "success",
        message: `Report for ${sessionId} generated successfully!`,
      });
    } else if (response && response.data) {
      setResult({
        status: "error",
        message: response.data.message || "Error generating report.",
      });
    }

    setIsLoading(false);
  };

  return (
    <div>
      <nav className="p-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <FileText className="w-8 h-8 text-blue-400" />
            <span className="font-bold text-lg">Report Generator</span>
          </div>
          <button
            onClick={onLogout}
            className="font-medium text-gray-400 hover:text-white bg-gray-800/50 hover:bg-gray-700/50 px-3 py-1.5 rounded-md transition-colors text-sm"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="py-20 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-white">
            Instant Assessment Reports
          </h1>
          <p className="mt-4 max-w-lg mx-auto text-lg text-gray-400">
            Enter your Session ID to generate a detailed, professional PDF in
            seconds.
          </p>
        </div>

        <form
          onSubmit={handleGenerateReport}
          className="mt-10 max-w-md mx-auto space-y-4"
        >
          <input
            type="text"
            value={sessionId}
            onChange={(e) => setSessionId(e.target.value)}
            className="block w-full px-4 py-4 text-center text-lg bg-gray-800/50 border-2 border-gray-700 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            placeholder="e.g., session_001"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center p-4 text-base font-semibold rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all transform hover:scale-102 active:scale-98"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin mr-3 h-5 w-5" />
                Generating...
              </>
            ) : (
              "Generate Report"
            )}
          </button>
        </form>

        {result && (
          <div
            className={`mt-8 max-w-md mx-auto p-4 rounded-lg flex items-start space-x-3 text-sm font-medium border ${
              result.status === "success"
                ? "bg-green-900/20 text-green-300 border-green-500/30"
                : "bg-red-900/20 text-red-300 border-red-500/30"
            }`}
          >
            {result.status === "success" ? (
              <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
            ) : (
              <XCircle className="h-5 w-5 flex-shrink-0" />
            )}
            <p>{result.message}</p>
          </div>
        )}
      </main>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const handleLogin = () => setIsLoggedIn(true);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:3000/api/logout",
        {},
        { withCredentials: true }
      );
      setIsLoggedIn(false);
    } catch (error) {
      console.log(
        "Error during logout:",
        error.response?.data || error.message
      );
    }
  };

  async function checkAuth() {
    try {
      const response = await axios.get("http://localhost:3000/api/auth-check", {
        withCredentials: true,
      });
      if (response.data.status) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }

      console.log("Auth check response:", response.data);
    } catch (error) {
      console.log(
        "Error checking auth:",
        error.response?.data || error.message
      );
      setIsLoggedIn(false);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);
  return (
    <AppContainer>
      {isLoggedIn ? (
        <ReportDashboard onLogout={handleLogout} />
      ) : (
        <AuthPage onLoginSuccess={handleLogin} />
      )}

      <ToastContainer />
    </AppContainer>
  );
}
