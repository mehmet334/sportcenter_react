import React from "react";

export default function ContactForm() {
  return (
    <form className="mt-2" onSubmit={(e)=>e.preventDefault()}>
      <div className="form-group">
        <input type="text" className="form-control" placeholder="Your Name" required />
      </div>
      <div className="form-group">
        <input type="email" className="form-control" placeholder="Your Email" required />
      </div>
      <div className="form-group">
        <textarea rows="4" className="form-control" placeholder="Your Message"></textarea>
      </div>
      <button id="btnSend" type="submit" className="btn btn-dark px-4">Send</button>
    </form>
  );
}
