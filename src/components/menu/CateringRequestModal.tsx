import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { Selection } from "@/types/menu";

type Props = {
  selected: Selection;
  open: boolean;
  onClose: () => void;
};

export function CateringRequestModal({
  selected,
  open,
  onClose,
}: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guests, setGuests] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  const selectedItems = Object.values(selected);

  const createRequest = () => ({
    customer: { name, phone },
    event: {
      date: eventDate,
      guests: Number(guests),
      location,
    },
    menu: selectedItems.map((item) => ({
      name: item.name,
      category: item.category,
      subcategory: item.subcategory ?? null,
    })),
    notes,
  });

  const createMessage = () => {
    const menu = selectedItems
      .map((item) => {
        const group = item.subcategory
          ? `${item.category} → ${item.subcategory}`
          : item.category;

        return `• ${item.name} (${group})`;
      })
      .join("\n");

    return [
      "CATERING MENU REQUEST",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Event Date: ${eventDate}`,
      `Guests: ${guests}`,
      `Location: ${location}`,
      "",
      "SELECTED MENU:",
      menu,
      "",
      `Additional Requirements: ${notes || "None"}`,
    ].join("\n");
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    console.log("Catering request:", createRequest());
    console.log("Message:", createMessage());

    setSent(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-bark/60 px-4 py-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(event) => event.stopPropagation()}
            className="panel-carved w-full max-w-lg rounded-lg p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl text-primary">
                  {sent ? "Request Ready" : "Catering Request"}
                </h2>
                {!sent && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Tell us about your event and we'll get back to you.
                  </p>
                )}
              </div>

              <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="grid h-8 w-8 place-items-center rounded-md border border-border"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {sent ? (
              <div className="mt-6">
                <p className="text-sm leading-relaxed text-foreground/80">
                  Your menu has been recorded. Connect the submission handler
                  to WhatsApp, email, or your backend when you are ready.
                </p>

                <button
                  type="button"
                  onClick={onClose}
                  className="mt-5 w-full rounded-md border-2 border-secondary bg-primary px-5 py-3 font-display text-base text-primary-foreground"
                >
                  Close
                </button>
              </div>
            ) : (
              <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" value={name} onChange={setName} required />
                  <Field
                    label="Phone"
                    type="tel"
                    value={phone}
                    onChange={setPhone}
                    required
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Event Date"
                    type="date"
                    value={eventDate}
                    onChange={setEventDate}
                    required
                  />
                  <Field
                    label="Guests"
                    type="number"
                    value={guests}
                    onChange={setGuests}
                    placeholder="e.g. 250"
                    required
                  />
                </div>

                <Field
                  label="Event Location"
                  value={location}
                  onChange={setLocation}
                  placeholder="Venue / area"
                  required
                />

                <div>
                  <label
                    htmlFor="q-notes"
                    className="text-xs uppercase tracking-wide text-muted-foreground"
                  >
                    Additional Requirements
                  </label>
                  <textarea
                    id="q-notes"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    rows={3}
                    placeholder="Special dishes, dietary requirements, serving preferences..."
                    className="mt-1 w-full resize-none rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-secondary"
                  />
                </div>

                <div className="rounded-md bg-background/70 p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Dishes selected
                    </span>
                    <span className="font-medium text-primary">
                      {selectedItems.length}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md border-2 border-secondary bg-primary px-5 py-3 font-display text-base text-primary-foreground transition-transform hover:scale-[1.01]"
                >
                  Prepare Catering Request
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <div>
      <label
        htmlFor={id}
        className="text-xs uppercase tracking-wide text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-secondary"
      />
    </div>
  );
}
