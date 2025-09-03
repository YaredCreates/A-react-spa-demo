import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = e => { e.preventDefault(); setSent(true); setForm({name:"",email:"",message:""}); };

  return (
    <div className="container fade-enter fade-enter-active">
      <div className="card">
        <h1>Contact</h1>
        <p style={{marginTop:8}}>This is a demo form (client-side only).</p>
        <form onSubmit={onSubmit} style={{marginTop:12, display:"grid", gap:"10px"}}>
          <input name="name" placeholder="Your name" value={form.name} onChange={onChange}/>
          <input name="email" placeholder="Email" value={form.email} onChange={onChange}/>
          <textarea name="message" placeholder="Message" rows="4" value={form.message} onChange={onChange}/>
          <button className="btn" type="submit">Send</button>
          {sent && <span style={{color:"#86efac"}}>Message sent (mock) ✅</span>}
        </form>
      </div>
    </div>
  );
}
