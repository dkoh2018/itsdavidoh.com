import { mailto, site } from "@/content/site";

type NowPageProps = {
  inset?: boolean;
};

export function NowPage({ inset = false }: NowPageProps) {
  const nowLine = `${site.updated}. ${site.now}`;

  return (
    <main className={inset ? "now now--inset" : "now"}>
      <div className="now__top">
        <h1 className="now__name">{site.name}</h1>
        <div className="now__body">
          {site.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <p className="now__status">{nowLine}</p>
      </div>
      <footer className="now__footer">
        <a className="now__link" href={mailto}>
          Mail
        </a>
      </footer>
    </main>
  );
}
