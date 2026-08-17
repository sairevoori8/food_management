export function MenuHeader() {
  return (
    <header className="text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
        Sree Pavan Caterers
      </p>
      <h1 className="mt-2 text-3xl text-primary sm:text-4xl">
        Build Your Menu
      </h1>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Create your own catering menu by choosing exactly the dishes you want.
        Mix and match freely across every category.
      </p>
      <div className="brass-rule mx-auto mt-5 w-40" />
    </header>
  );
}
