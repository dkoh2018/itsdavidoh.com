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
          {site.headlineBefore}
          <span className="site__underline">
            {site.headlineLink[0]}
            <br />
            {site.headlineLink[1]}
          </span>
          {site.headlineAfter}
        </span>
      </header>
      <section className="site__small">
        <p className="site__last-seen">{site.lastSeen}</p>
        <footer className="site__cols">
          <div>
            {onOpenDesktop ? (
              <p className="site__row">
                <button type="button" className="site__link" onClick={onOpenDesktop}>
                  Open desktop
                </button>
              </p>
            ) : (
              <p className="site__row">
                <span className="site__link">Open desktop</span>
              </p>
            )}
          </div>
          <div>
            <p className="site__row">
              <a className="site__link" href={mailto}>
                Mail
              </a>
            </p>
          </div>
        </footer>
      </section>
    </main>
  );
}
