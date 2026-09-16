import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import { useState } from "react";
import { useRegister } from "./hooks/useRegister";
import { useLogin } from "./hooks/useLogin";
import { useForgotPassword } from "./hooks/useForgotPassword";
import { useResetPassword } from "./hooks/useResetPassword";
import MessageChannel from "./pages/MessageChannel";
import "./App.css";

function Logo() {
  return <div className="logo">H</div>;
}

function AuthLanding() {
  return (
    <main className="page landing-page">
      <div className="landing-content">
        <div className="brand">
          <Logo />
          <h1>Huddle</h1>

          <p>
            Team messaging built for momentum.
            <br />
            Fewer interruptions, more flow.
          </p>
        </div>

        <div className="features-card">
          <p>
            ⚡ <span>Real-time channels and direct messages</span>
          </p>
          <p>
            🔒 <span>End-to-end encrypted workspaces</span>
          </p>
          <p>
            🧩 <span>Integrates with your existing tools</span>
          </p>
        </div>

        <div className="auth-buttons">
          <Link to="/create-account" className="primary-button">
            Create account
          </Link>

          <Link to="/sign-in" className="secondary-button">
            Sign in
          </Link>
        </div>

        <p className="terms">
          By continuing you agree to Huddle's <a href="#">Terms</a> and{" "}
          <a href="#">Privacy Policy</a>
        </p>
      </div>
    </main>
  );
}

function CreateAccount() {
  const navigate = useNavigate();
  const registerMutation = useRegister();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");

    registerMutation.mutate(
      {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      },
      {
        onSuccess: (data) => {
          navigate("/signup-success", {
            state: {
              name: data.user.name,
              email: data.user.email,
            },
          });
        },
        onError: (error) => {
          setError(error.message || "Registration failed. Please try again.");
        },
      },
    );
  }

  return (
    <main className="page">
      <div className="form-page">
        <button className="back-button" onClick={() => navigate("/")}>
          ← Back
        </button>

        <section className="auth-card">
          <Logo />

          <h1>Create account</h1>
          <p className="subtitle">Join Huddle and start messaging your team</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="name">YOUR NAME</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Jordan Lee"
              value={formData.name}
              onChange={handleChange}
            />

            <label htmlFor="email">EMAIL ADDRESS</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange}
            />

            <label htmlFor="password">PASSWORD</label>
            <div className="password-input-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Min. 8 characters"
                value={formData.password}
                onChange={handleChange}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            <label htmlFor="confirmPassword">CONFIRM PASSWORD</label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              placeholder="Re-enter password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />

            {error && <p className="error-message">{error}</p>}

            <button type="submit" className="primary-button">
              Create account
            </button>
          </form>

          <p className="switch-page">
            Already have an account? <Link to="/sign-in">Sign in instead</Link>
          </p>
        </section>
      </div>
    </main>
  );
}

function SignIn() {
  const navigate = useNavigate();
  const loginMutation = useLogin();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    loginMutation.mutate(
      {
        email: formData.email,
        password: formData.password,
      },
      {
        onSuccess: (data) => {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.removeItem("newUser");
          window.location.href = "/channels";
        },
        onError: (error) => {
          alert(error.message || "Sign in failed. Please try again.");
        },
      },
    );
  }

  return (
    <main className="page">
      <div className="form-page">
        <button className="back-button" onClick={() => navigate("/")}>
          ← Back
        </button>

        <section className="auth-card sign-in-card">
          <Logo />

          <h1>Welcome back</h1>
          <p className="subtitle">Sign in to your Huddle workspace</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="login-email">EMAIL</label>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="login-password">PASSWORD</label>
            <div className="password-input-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Min. 8 characters"
                value={formData.password}
                onChange={handleChange}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            <Link to="/forgot-password" className="forgot-password">
              Forgot password?
            </Link>

            <button type="submit" className="primary-button">
              Sign in
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

function ForgotPassword() {
  const navigate = useNavigate();
  const forgotPasswordMutation = useForgotPassword();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    setError("");

    forgotPasswordMutation.mutate(
      { email },
      {
        onSuccess: () => setSubmitted(true),
        onError: (error) => {
          setError(error.message || "Something went wrong. Please try again.");
        },
      },
    );
  }

  return (
    <main className="page">
      <div className="form-page">
        <button className="back-button" onClick={() => navigate("/sign-in")}>
          ← Back
        </button>

        <section className="auth-card">
          <Logo />

          <h1>Reset your password</h1>
          <p className="subtitle">
            Enter your email and we&apos;ll send you a link to reset it
          </p>

          {submitted ? (
            <p className="success-message">
              If an account exists for {email}, a reset link is on its way.
              Check your inbox.
            </p>
          ) : (
            <form onSubmit={handleSubmit}>
              <label htmlFor="forgot-email">EMAIL ADDRESS</label>
              <input
                id="forgot-email"
                type="email"
                name="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />

              {error && <p className="error-message">{error}</p>}

              <button
                type="submit"
                className="primary-button"
                disabled={forgotPasswordMutation.isPending}
              >
                {forgotPasswordMutation.isPending ? "Sending..." : "Send reset link"}
              </button>
            </form>
          )}

          <p className="switch-page">
            Remembered it? <Link to="/sign-in">Sign in instead</Link>
          </p>
        </section>
      </div>
    </main>
  );
}

function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const resetPasswordMutation = useResetPassword();

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!token) {
      setError("This reset link is invalid. Request a new one.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");

    resetPasswordMutation.mutate(
      { token, password: formData.password },
      {
        onSuccess: () => setSuccess(true),
        onError: (error) => {
          setError(error.message || "Something went wrong. Please try again.");
        },
      },
    );
  }

  if (!token) {
    return (
      <main className="page">
        <div className="form-page">
          <section className="auth-card">
            <Logo />
            <h1>Invalid reset link</h1>
            <p className="subtitle">
              This password reset link is missing or malformed.
            </p>
            <p className="switch-page">
              <Link to="/forgot-password">Request a new link</Link>
            </p>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="form-page">
        <button className="back-button" onClick={() => navigate("/sign-in")}>
          ← Back
        </button>

        <section className="auth-card">
          <Logo />

          <h1>Choose a new password</h1>
          <p className="subtitle">Enter and confirm your new password</p>

          {success ? (
            <p className="success-message">
              Your password has been reset.{" "}
              <Link to="/sign-in">Sign in with your new password</Link>
            </p>
          ) : (
            <form onSubmit={handleSubmit}>
              <label htmlFor="new-password">NEW PASSWORD</label>
              <input
                id="new-password"
                type="password"
                name="password"
                placeholder="Min. 8 characters"
                value={formData.password}
                onChange={handleChange}
              />

              <label htmlFor="confirm-new-password">CONFIRM NEW PASSWORD</label>
              <input
                id="confirm-new-password"
                type="password"
                name="confirmPassword"
                placeholder="Re-enter password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />

              {error && <p className="error-message">{error}</p>}

              <button
                type="submit"
                className="primary-button"
                disabled={resetPasswordMutation.isPending}
              >
                {resetPasswordMutation.isPending ? "Resetting..." : "Reset password"}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}

function SignupSuccess() {
  const location = useLocation();

  localStorage.setItem("newUser", "true");

  const name = location.state?.name || "there";
  const email = location.state?.email || "";

  return (
    <main className="page">
      <div className="success-page">
        <section className="success-card">
          <div className="success-icon">✓</div>

          <h1>You&apos;re in, {name}</h1>

          <p className="success-subtitle">
            Account created for <strong>{email}</strong>. You can now access
            your Huddle workspace.
          </p>

          <div className="whats-next">
            <p>WHAT&apos;S NEXT</p>

            <div>
              <span>1</span>
              <p>Join or create your team workspace</p>
            </div>

            <div>
              <span>2</span>
              <p>Invite teammates via email</p>
            </div>

            <div>
              <span>3</span>
              <p>Set up your first channel</p>
            </div>
          </div>

          <button
            className="primary-button"
            onClick={() => (window.location.href = "/channels")}
          >
            Go to workspace
          </button>
        </section>
      </div>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthLanding />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/signup-success" element={<SignupSuccess />} />
        <Route
          path="/channels"
          element={
            localStorage.getItem("token") ? (
              <MessageChannel />
            ) : (
              <Navigate to="/sign-in" replace />
            )
          }
        />{" "}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
