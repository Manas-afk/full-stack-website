import { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

const initialAuth = { name: "", email: "", password: "" };
const initialEvent = { title: "", description: "", date: "", location: "" };

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [events, setEvents] = useState([]);
  const [authMode, setAuthMode] = useState("login");
  const [authData, setAuthData] = useState(initialAuth);
  const [eventForm, setEventForm] = useState(initialEvent);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    if (token) {
      fetchEvents();
    } else {
      fetchEvents();
    }
  }, [token]);

  const persistAuth = (tokenValue, userData) => {
    localStorage.setItem("token", tokenValue);
    localStorage.setItem("user", JSON.stringify(userData));
    setToken(tokenValue);
    setUser(userData);
  };

  const handleAuthChange = (e) => {
    setAuthData({ ...authData, [e.target.name]: e.target.value });
  };

  const handleEventChange = (e) => {
    setEventForm({ ...eventForm, [e.target.name]: e.target.value });
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const endpoint = authMode === "login" ? "/auth/login" : "/auth/register";
      const response = await API.post(endpoint, authData);
      persistAuth(response.data.token, response.data.user);
      setAuthData(initialAuth);
      setMessage("Authentication successful.");
      await fetchEvents();
    } catch (error) {
      setMessage(error.response?.data?.msg || "Auth failed. Please try again.");
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await API.get("/events");
      setEvents(response.data || []);
    } catch (error) {
      console.error("Event fetch failed", error);
    }
  };

  const handleJoinEvent = async (eventId) => {
    if (!token) {
      setMessage("Please log in to join events.");
      return;
    }

    try {
      await API.post(
        `/events/${eventId}/join`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("You joined the event.");
      fetchEvents();
    } catch (error) {
      setMessage(error.response?.data?.msg || "Unable to join event.");
    }
  };

  const handleCreateEvent = async (event) => {
    event.preventDefault();
    if (!token) {
      setMessage("Login first to create events.");
      return;
    }

    try {
      await API.post("/events", eventForm, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEventForm(initialEvent);
      setMessage("Event created successfully.");
      fetchEvents();
    } catch (error) {
      setMessage(error.response?.data?.msg || "Failed to create event.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken("");
    setUser(null);
    setMessage("Logged out.");
  };

  const formatDate = (value) => {
    return value ? new Date(value).toLocaleString() : "";
  };

  return (
    <div className="app-shell">
      <header className="hero-banner">
        <div className="hero-copy">
          <span className="eyebrow">Create. Connect. Celebrate.</span>
          <h1>Discover events worth showing up for.</h1>
          <p>
            From curated workshops to local meetups, launch your own event and bring your community together with a bright, easy-to-use dashboard.
          </p>
          <div className="hero-actions">
            <button onClick={() => setAuthMode("register")}>Create your account</button>
            <button className="ghost" onClick={() => document.getElementById("events-section")?.scrollIntoView({ behavior: "smooth" })}>
              Browse events
            </button>
          </div>
          <div className="hero-pill">
            <strong>{events.length}</strong> live events · {user ? `Logged in as ${user.name}` : "Login to join faster"}
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-card-top">
            <span>Featured experience</span>
            <strong>Weekend Startup Mixer</strong>
          </div>
          <p>
            Pick your next favorite event or launch one instantly — great moments are waiting with a community of passionate hosts and attendees.
          </p>
          <div className="hero-card-meta">
            <div><strong>65+</strong> attendees</div>
            <div><strong>24</strong> organizers</div>
          </div>
        </div>

        {user ? (
          <button className="top-right-btn" onClick={handleLogout}>
            Logout
          </button>
        ) : null}
      </header>

      <main>
        {message ? <div className="toast">{message}</div> : null}

        {!user ? (
          <section className="auth-card">
            <h2>{authMode === "login" ? "Login" : "Register"}</h2>
            <form onSubmit={handleAuthSubmit}>
              {authMode === "register" ? (
                <label>
                  Name
                  <input
                    name="name"
                    value={authData.name}
                    onChange={handleAuthChange}
                    placeholder="Your name"
                  />
                </label>
              ) : null}
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={authData.email}
                  onChange={handleAuthChange}
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  name="password"
                  value={authData.password}
                  onChange={handleAuthChange}
                  placeholder="••••••••"
                />
              </label>
              <button type="submit">{authMode === "login" ? "Sign In" : "Create Account"}</button>
            </form>
            <button className="link-button" onClick={() => setAuthMode(authMode === "login" ? "register" : "login")}> 
              {authMode === "login" ? "Need an account? Register" : "Already registered? Login"}
            </button>
          </section>
        ) : (
          <section className="event-creator card">
            <h2>Create Event</h2>
            <form onSubmit={handleCreateEvent}>
              <label>
                Title
                <input name="title" value={eventForm.title} onChange={handleEventChange} placeholder="Event title" />
              </label>
              <label>
                Location
                <input name="location" value={eventForm.location} onChange={handleEventChange} placeholder="Location" />
              </label>
              <label>
                Date
                <input type="datetime-local" name="date" value={eventForm.date} onChange={handleEventChange} />
              </label>
              <label>
                Description
                <textarea
                  name="description"
                  value={eventForm.description}
                  onChange={handleEventChange}
                  placeholder="Event details"
                />
              </label>
              <button type="submit">Create Event</button>
            </form>
          </section>
        )}

        <section id="events-section" className="events-grid">
          <div className="events-header">
            <h2>Available Events</h2>
            <span>{events.length} events found</span>
          </div>
          {events.length === 0 ? (
            <div className="empty-state">No events are available yet.</div>
          ) : (
            events.map((eventItem) => (
              <article key={eventItem._id} className="event-card card">
                <div className="event-top">
                  <div>
                    <h3>{eventItem.title}</h3>
                    <p className="meta">{formatDate(eventItem.date)} · {eventItem.location}</p>
                  </div>
                  <span className="badge">{eventItem.attendees.length} attendees</span>
                </div>
                <p>{eventItem.description || "No description provided."}</p>
                <div className="event-footer">
                  <div>
                    <small>Created by {eventItem.createdBy?.name || "Unknown"}</small>
                  </div>
                  <button onClick={() => handleJoinEvent(eventItem._id)}>Join</button>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
