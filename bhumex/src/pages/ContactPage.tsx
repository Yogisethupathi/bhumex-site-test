import { useState, type ChangeEvent, type FormEvent } from "react";
import { usePageMeta } from "../hooks/usePageMeta";

interface FormValues {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  business: string;
  message: string;
}

const EMPTY: FormValues = {
  firstName: "", lastName: "", phone: "", email: "", business: "", message: "",
};

interface FieldDef {
  name: keyof FormValues;
  label: string;
  placeholder: string;
  type?: string;
  wide?: boolean;
}

const FIELDS: FieldDef[] = [
  { name: "firstName", label: "First Name", placeholder: "Your first name" },
  { name: "lastName", label: "Last Name", placeholder: "Your last name" },
  { name: "phone", label: "Phone Number", placeholder: "Your phone number", type: "tel" },
  { name: "email", label: "Email Address", placeholder: "Your email address", type: "email" },
  { name: "business", label: "Business Name", placeholder: "Your business name", wide: true },
];

// [x position, size, distance from bottom]
const TREES: [number, number, number][] = [
  [30, 18, 34], [75, 13, 40], [115, 22, 28], [175, 34, 40], [235, 14, 38],
  [280, 19, 36], [345, 25, 54], [385, 12, 40], [430, 24, 34], [495, 20, 40],
  [545, 15, 36], [600, 23, 38], [655, 28, 46], [710, 17, 34], [765, 26, 42],
  [830, 21, 40], [890, 14, 46], [950, 24, 44], [990, 12, 30],
];

function Landscape() {
  return (
    <svg className="bx-land" viewBox="0 0 1000 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="bx-leaf" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#b9d97a" />
          <stop offset="1" stopColor="#3f7a3a" />
        </radialGradient>
      </defs>
      <path d="M0 105 Q180 75 360 108 T700 100 T1000 105 V150 H0Z" fill="#9cc466" />
      {TREES.map(([x, r, b]) => (
        <g key={x} transform={`translate(${x} ${150 - b})`}>
          <rect x="-2" y="-6" width="4" height="18" fill="#6b5236" />
          {[[0, -r, 1], [-r * 0.6, -r * 0.6, 0.7], [r * 0.6, -r * 0.6, 0.7]].map(([cx, cy, s], i) => (
            <circle key={i} cx={cx} cy={cy} r={r * s} fill="url(#bx-leaf)" />
          ))}
        </g>
      ))}
      <path d="M0 130 Q250 105 500 132 T1000 125 V150 H0Z" fill="#b4d479" />
    </svg>
  );
}

export default function ContactPage() {
  usePageMeta({
    title: 'Contact BhumeX — Industrial Land Enquiries in Tamil Nadu',
    description:
      'Get in touch with the BhumeX team to discuss industrial land acquisition, site visits, legal due diligence, or park infrastructure in Tamil Nadu.',
  });
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [sent, setSent] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setSent(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send `values` to your API here
    console.log(values);
    setValues(EMPTY);
    setSent(true);
  };

  return (
    <main className="bx">
      <style>{CSS}</style>

      <section className="bx-hero">
        <div className="bx-brand">Bhumex</div>
        <div className="bx-intro">
          <p className="bx-tag">( CONTACT)</p>
          <h1>Get in Touch<br />With Us</h1>
          <p>
            We would love to hear from you. Whether you have a question, feedback,
            or want to explore working together, our team at Bhumex is here to listen.
          </p>
        </div>

        <form className="bx-form" onSubmit={handleSubmit}>
          {FIELDS.map((f) => (
            <label key={f.name} className={f.wide ? "wide" : undefined}>
              {f.label}
              <input
                name={f.name}
                type={f.type ?? "text"}
                placeholder={f.placeholder}
                value={values[f.name]}
                onChange={handleChange}
                required={f.name === "firstName" || f.name === "email"}
              />
            </label>
          ))}
          <label className="wide">
            Message
            <textarea name="message" rows={3} placeholder="Write a message"
              value={values.message} onChange={handleChange} required />
          </label>
          <button className="wide" type="submit">Submit</button>
          {sent && <p className="wide" role="status">Thanks! Your message has been received.</p>}
        </form>

        <Landscape />
      </section>

      <section className="bx-offices">
        <div>
          <h2>Our Offices</h2>
          <p>If you are nearby, you are always welcome to visit us.</p>
        </div>
        <address>
          <span>CALIFORNIA</span>
          San Francisco, CA 94107,<br />United States
        </address>
      </section>
    </main>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
.bx { font-family: Inter, sans-serif; background: #fff; color: #0c0c0c; }
.bx * { box-sizing: border-box; }
.bx h1, .bx h2, .bx address, .bx-brand { font-family: 'Instrument Sans', sans-serif; }
.bx-hero {
  position: relative; overflow: hidden; color: #fff;
  display: grid; grid-template-columns: 1fr minmax(0, 420px); gap: 48px; align-items: start;
  padding: 100px 8% 160px;
  background:
    radial-gradient(ellipse 18% 9% at 8% 78%, #fff 20%, transparent),
    radial-gradient(ellipse 22% 11% at 28% 82%, #fff 25%, transparent),
    radial-gradient(ellipse 20% 8% at 52% 80%, #ffffffd0, transparent),
    radial-gradient(ellipse 24% 12% at 78% 84%, #fff 20%, transparent),
    radial-gradient(ellipse 16% 9% at 97% 76%, #ffffffd0, transparent),
    linear-gradient(#2479cc, #44a0e4 45%, #b9def5 85%, #e8f5fc);
}
.bx-brand { position: absolute; top: 28px; left: 8%; font-size: 26px; font-weight: 700; }
.bx-intro, .bx-form { position: relative; z-index: 1; }
.bx-tag { color: #dfff3f; font-size: 12px; font-weight: 600; margin: 0 0 16px; }
.bx h1 { font-size: clamp(40px, 6vw, 68px); line-height: 1.05; margin: 0 0 24px; }
.bx-intro > p:last-child { max-width: 400px; line-height: 1.5; }
.bx-form {
  display: grid; grid-template-columns: 1fr 1fr; gap: 16px 10px; padding: 18px;
  background: #fff; color: #111; border: 7px solid #ffffff70; background-clip: padding-box;
  border-radius: 20px; box-shadow: 0 18px 40px #10487a30;
}
.bx-form .wide { grid-column: 1 / -1; }
.bx-form label { display: flex; flex-direction: column; gap: 8px; font-size: 12px; font-weight: 600; min-width: 0; }
.bx-form input, .bx-form textarea {
  width: 100%; font: 400 13px Inter, sans-serif; padding: 11px 12px;
  border: 1px solid #e4e4e7; border-radius: 10px; resize: vertical;
}
.bx-form :focus-visible { outline: 2px solid #2479cc; outline-offset: 1px; }
.bx-form button {
  background: #dfff00; border: 0; border-radius: 99px; padding: 15px;
  font: 600 13px Inter, sans-serif; cursor: pointer;
}
.bx-form button:hover { filter: brightness(.94); }
.bx-form [role=status] { margin: 0; font-size: 13px; text-align: center; }
.bx-land { position: absolute; left: 0; bottom: 0; width: 100%; height: 150px; }
.bx-offices { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; padding: 48px 8%; }
.bx h2 { font-size: 34px; margin: 0 0 12px; }
.bx-offices p { color: #666; max-width: 200px; font-size: 14px; line-height: 1.5; margin: 0; }
.bx address { font-style: normal; font-size: clamp(22px, 3vw, 30px); font-weight: 500; line-height: 1.2; }
.bx address span { display: block; font: 500 12px Inter, sans-serif; color: #666; margin-bottom: 12px; }
@media (max-width: 800px) {
  .bx-hero, .bx-offices { grid-template-columns: 1fr; }
}
`;
