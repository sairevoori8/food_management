import { Check } from "lucide-react";

type Props = {
  onBasicMenu: () => void;
  onStartEmpty: () => void;
};

export function MenuStartOptions({ onBasicMenu, onStartEmpty }: Props) {
  return (
    <section className="mx-auto mt-8 max-w-3xl">
      <div className="panel-carved rounded-lg p-4 sm:p-5">
        <div className="text-center">
          <h2 className="font-display text-lg text-primary">
            How would you like to start?
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            You can change every dish after starting.
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onBasicMenu}
            className="group rounded-md border-2 border-secondary bg-primary px-5 py-4 text-left text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <span className="flex items-center justify-between">
              <span>
                <span className="block font-display text-base">
                  Start with Basic Menu
                </span>
                <span className="mt-1 block text-xs text-primary-foreground/75">
                  A balanced catering selection, ready to customize.
                </span>
              </span>
              <Check className="h-5 w-5 shrink-0 text-secondary" />
            </span>
          </button>

          <button
            type="button"
            onClick={onStartEmpty}
            className="panel-carved rounded-md border-2 border-border px-5 py-4 text-left transition hover:border-secondary hover:-translate-y-0.5"
          >
            <span className="block font-display text-base text-primary">
              Start Empty
            </span>
            <span className="mt-1 block text-xs text-muted-foreground">
              Build your menu completely from scratch.
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
