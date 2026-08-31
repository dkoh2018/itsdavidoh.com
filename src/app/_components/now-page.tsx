import { mailto, site } from "@/content/site";

type NowPageProps = {
  inset?: boolean;
  onOpenDesktop?: () => void;
};

export function NowPage({ inset = false, onOpenDesktop }: NowPageProps) {
  return (
    <main className={inset ? "site site--inset" : "site"}>
      <header className="site__big">
        <span>
          {site.headlineLead}
          <br />
          <span className="site__underline">{site.headlinePhrase}</span>.
        </span>
      </header>
      <section className="site__small">
        <p className="site__last-seen">{site.lastSeen}</p>
        <footer className="site__cols">
          <div>
            <p className="site__row">
              {onOpenDesktop ? (
                <button type="button" className="site__link" onClick={onOpenDesktop}>
                  Open desktop
                </button>
              ) : (
                <span className="site__link">Open desktop</span>
              )}
            </p>
            <p className="site__row">
              <a className="site__link" href={mailto}>
                Mail
              </a>
            </p>
          </div>
          <div>
            <p className="site__row site__head">Now</p>
          </div>
        </footer>
      </section>
    </main>
  );
}
