import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { weddingConfig as config } from "../config/wedding.config";
import { submitRSVP } from "../utils/rsvp";
import Reveal from "./Reveal";
import Crest from "./ornaments/Crest";
import { CornerFlourishes, Divider } from "./ornaments/Ornaments";

const EMPTY = { name: "", guests: "1", attending: "", meal: "", message: "" };

export default function RSVPForm() {
  const { rsvp, couple } = config;
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [serverError, setServerError] = useState("");

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim())
      er.name = "Enter your full name so we can find you on the guest list.";
    if (!form.attending) er.attending = "Choose whether you can attend.";
    if (form.attending === "yes" && rsvp.meals.length && !form.meal)
      er.meal = "Choose a meal for your party.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    setServerError("");
    try {
      await submitRSVP(
        { ...form, guests: form.attending === "yes" ? Number(form.guests) : 0 },
        rsvp.endpoint,
      );
      setStatus("sent");
    } catch (err) {
      setServerError(err.message);
      setStatus("error");
    }
  };

  const attending = form.attending === "yes";

  return (
    <section
      id="rsvp"
      className="paper-noise relative overflow-hidden bg-wine-deep px-4 py-24 sm:py-32"
    >
      <Reveal className="relative mx-auto max-w-xl">
        <div className="relative bg-ivory-deep px-6 py-14 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)] sm:px-14 sm:py-16">
          <CornerFlourishes size="w-10 sm:w-14" inset="p-3" />

          <div className="relative flex flex-col items-center text-center">
            <Crest initials={couple.initials} className="w-14" />
            <p className="mt-4 font-script text-4xl leading-none text-gold sm:text-5xl">
              {rsvp.script}
            </p>
            <h2 className="-mt-1 text-3xl font-medium uppercase tracking-invite text-wine">
              {rsvp.title}
            </h2>
            <p className="mt-3 text-lg italic text-ink/70">{rsvp.deadline}</p>
            <Divider className="mt-4 w-32" />
          </div>

          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <Success
                key="done"
                name={form.name}
                attending={attending}
                onReset={() => {
                  setForm(EMPTY);
                  setStatus("idle");
                }}
              />
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                noValidate
                className="relative mt-10 space-y-6"
                exit={{ opacity: 0, y: -12, transition: { duration: 0.35 } }}
              >
                <Field
                  label="Full name"
                  error={errors.name}
                  htmlFor="rsvp-name"
                >
                  <input
                    id="rsvp-name"
                    className="field"
                    value={form.name}
                    onChange={set("name")}
                    autoComplete="name"
                    placeholder="As written on your invitation"
                  />
                </Field>

                <fieldset>
                  <legend className="field-label">Will you attend?</legend>
                  <div
                    className="mt-2 grid grid-cols-2 gap-3"
                    role="radiogroup"
                  >
                    {[
                      ["yes", rsvp.acceptLabel],
                      ["no", rsvp.declineLabel],
                    ].map(([value, label]) => (
                      <label
                        key={value}
                        className={`choice ${form.attending === value ? "choice-active" : ""}`}
                      >
                        <input
                          type="radio"
                          name="attending"
                          value={value}
                          checked={form.attending === value}
                          onChange={set("attending")}
                          className="sr-only"
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                  {errors.attending && (
                    <p className="field-error">{errors.attending}</p>
                  )}
                </fieldset>

                {/* Only relevant for guests who accept */}
                <AnimatePresence initial={false}>
                  {attending && (
                    <motion.div
                      key="extra"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="-m-1 space-y-6 overflow-hidden p-1"
                    >
                      <div className="grid gap-6 sm:grid-cols-[8rem_1fr]">
                        <Field label="Guests" htmlFor="rsvp-guests">
                          <select
                            id="rsvp-guests"
                            className="field"
                            value={form.guests}
                            onChange={set("guests")}
                          >
                            {Array.from({ length: rsvp.maxGuests }, (_, i) => (
                              <option key={i + 1} value={i + 1}>
                                {i + 1}
                              </option>
                            ))}
                          </select>
                        </Field>
                        {rsvp.meals.length > 0 && (
                          <Field
                            label="Meal preference"
                            error={errors.meal}
                            htmlFor="rsvp-meal"
                          >
                            <select
                              id="rsvp-meal"
                              className="field"
                              value={form.meal}
                              onChange={set("meal")}
                            >
                              <option value="">Select a meal</option>
                              {rsvp.meals.map((m) => (
                                <option key={m} value={m}>
                                  {m}
                                </option>
                              ))}
                            </select>
                          </Field>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Field
                  label="A note for the couple (optional)"
                  htmlFor="rsvp-message"
                >
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    className="field resize-none"
                    value={form.message}
                    onChange={set("message")}
                    placeholder="Dietary needs, song requests, well wishes"
                  />
                </Field>

                {status === "error" && (
                  <p className="field-error text-center">{serverError}</p>
                )}

                <div className="flex justify-center pt-2">
                  <button
                    type="submit"
                    className="btn-wine min-w-[12rem]"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <span className="flex items-center gap-3">
                        <motion.span
                          className="h-4 w-4 rounded-full border border-gold-light border-t-transparent"
                          animate={{ rotate: 360 }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.9,
                            ease: "linear",
                          }}
                        />
                        Sending
                      </span>
                    ) : (
                      "Send RSVP"
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}

function Field({ label, error, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="field-label">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

/** Success state: a gold ring and check draw themselves in. */
function Success({ name, attending, onReset }) {
  const first = name.trim().split(" ")[0];
  return (
    <motion.div
      className="relative mt-10 flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      role="status"
    >
      <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
        <motion.circle
          cx="40"
          cy="40"
          r="34"
          fill="none"
          stroke="rgb(var(--c-gold))"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
        <motion.path
          d="M26 41 L36 51 L55 30"
          fill="none"
          stroke="rgb(var(--c-wine))"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
        />
      </svg>
      <motion.p
        className="mt-6 font-script text-5xl text-wine"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        Thank you, {first}
      </motion.p>
      <motion.p
        className="mt-3 max-w-xs text-lg leading-relaxed text-ink/75"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        {attending
          ? "Your RSVP is saved. We cannot wait to celebrate with you."
          : "Your RSVP is saved. You will be missed, and we will raise a glass to you."}
      </motion.p>
      <motion.button
        type="button"
        onClick={onReset}
        className="mt-8 text-base italic text-wine underline decoration-gold/60 underline-offset-4 hover:decoration-wine"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        Send another RSVP
      </motion.button>
    </motion.div>
  );
}
