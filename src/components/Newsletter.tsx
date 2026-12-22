import { useState, type FormEvent } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEmail("");
    setSubscribed(true);
  };

  return (
    <section className="newsletter" id="contact">
      <p className="eyebrow reveal">Stay inspired</p>
      <h2 className="reveal delay-1">Join our world of timeless design.</h2>
      <form className="newsletter-form reveal delay-2" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder={
            subscribed ? "Thank you — you're on the list." : "Enter your email"
          }
          required
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" className="btn-dark">
          Subscribe
        </button>
      </form>
      <p className="fine-print reveal delay-3">
        By subscribing, you agree to our Privacy Policy.
      </p>
    </section>
  );
}
