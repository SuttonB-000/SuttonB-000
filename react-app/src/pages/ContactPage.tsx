import { SiteHeader } from '../components/SiteHeader';

export function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <p>Send me a message using the form below.</p>
          <form className="contact-form" action="/api/contact" method="post">
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-phone">Phone number <span>(optional)</span></label>
              <input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={7} required />
            </div>
            <button type="submit">Send message</button>
          </form>
        </section>
      </main>
    </>
  );
}
