import ChatWidget from "../components/ChatWidget";
import LeadForm from "../components/LeadForm";

export default function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">BusinessGPT</div>

        <div className="nav-links">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>AI Customer Support Agent</h1>

          <p>
            Automate customer support, answer FAQs,
            generate leads, and grow your business
            24/7 with AI.
          </p>

          <button className="hero-btn">
            Get Started
          </button>
        </div>
      </section>

      <section className="chat-section">
        <ChatWidget />
      </section>

      <section className="lead-section">
        <LeadForm />
      </section>
    </div>
  );
}