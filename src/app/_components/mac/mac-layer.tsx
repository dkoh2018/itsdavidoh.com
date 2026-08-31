"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { mailto, site } from "@/content/site";
import { NowPage } from "../now-page";
import {
  AppleMark,
  DriveIcon,
  FinderIcon,
  IpodIcon,
  MailIcon,
  NotesIcon,
  SearchMark,
  VolumeMark,
  ZenWallpaper,
} from "./icons";

type AppId = "now" | "mail" | "finder" | "site" | "ipod";

type WindowState = {
  id: AppId;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
};

const MENU = ["File", "Edit", "View", "Go", "Help"] as const;

const WINDOW_META: Record<AppId, { title: string; w: number; h: number; x: number; y: number }> = {
  now: { title: "Now", w: 420, h: 340, x: 72, y: 72 },
  mail: { title: "Mail", w: 360, h: 240, x: 220, y: 120 },
  finder: { title: "Macintosh HD", w: 400, h: 280, x: 160, y: 96 },
  site: { title: site.name, w: 520, h: 420, x: 40, y: 56 },
  ipod: { title: "iPod", w: 252, h: 438, x: 168, y: 56 },
};

function formatClock(date: Date) {
  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  return `${date.getDate()} ${time}`;
}

const DOCK: { id: AppId; label: string; Icon: typeof FinderIcon }[] = [
  { id: "finder", label: "Finder", Icon: FinderIcon },
  { id: "now", label: "Now", Icon: NotesIcon },
  { id: "mail", label: "Mail", Icon: MailIcon },
  { id: "ipod", label: "iPod", Icon: IpodIcon },
];

function clampWindow(win: WindowState, vw: number, vh: number): WindowState {
  const minW = win.id === "ipod" ? 200 : 260;
  const minH = win.id === "ipod" ? 360 : 180;
  const w = Math.min(win.w, Math.max(minW, Math.min(win.w, vw - 24)));
  const h = Math.min(win.h, Math.max(minH, Math.min(win.h, vh - 88)));
  return {
    ...win,
    w,
    h,
    x: Math.min(Math.max(8, win.x), Math.max(8, vw - 80)),
    y: Math.min(Math.max(28, win.y), Math.max(28, vh - 64)),
  };
}

type MacLayerProps = {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export function MacLayer({ open, onOpen, onClose }: MacLayerProps) {
  const [clock, setClock] = useState<Date | null>(null);
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [appleOpen, setAppleOpen] = useState(false);
  const topZ = useRef(10);

  useEffect(() => {
    setClock(new Date());
    const id = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("os-open", open);
    return () => document.documentElement.classList.remove("os-open");
  }, [open]);

  const openApp = useCallback((id: AppId) => {
    setWindows((current) => {
      const existing = current.find((win) => win.id === id);
      topZ.current += 1;
      if (existing) {
        return current.map((win) => (win.id === id ? { ...win, z: topZ.current } : win));
      }
      const meta = WINDOW_META[id];
      return [
        ...current,
        clampWindow(
          {
            id,
            title: meta.title,
            x: meta.x,
            y: meta.y,
            w: meta.w,
            h: meta.h,
            z: topZ.current,
          },
          window.innerWidth,
          window.innerHeight,
        ),
      ];
    });
  }, []);

  useEffect(() => {
    if (!open) {
      setAppleOpen(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const closeWindow = (id: AppId) => {
    setWindows((current) => current.filter((win) => win.id !== id));
  };

  const focusWindow = (id: AppId) => {
    topZ.current += 1;
    setWindows((current) => current.map((win) => (win.id === id ? { ...win, z: topZ.current } : win)));
  };

  const moveWindow = (id: AppId, x: number, y: number) => {
    setWindows((current) => current.map((win) => (win.id === id ? { ...win, x, y } : win)));
  };

  const focused = windows.reduce<WindowState | null>(
    (top, win) => (!top || win.z > top.z ? win : top),
    null,
  );

  const clockLabel = clock ? formatClock(clock) : "—";

  return (
    <div className={`mac-peek${open ? " is-open" : ""}`}>
      <div className="mac-peek__port">
        <div
          className="mac-peek__desktop"
          role="application"
          aria-label="Desktop"
          aria-hidden={!open}
        >
          <div className="mac-peek__desk">
            <ZenWallpaper />
          </div>
          <header className="mac-menubar">
            <div className="mac-menubar__left">
              <div className="mac-apple">
                <button
                  type="button"
                  className="mac-menubar__apple"
                  aria-expanded={appleOpen}
                  aria-haspopup="menu"
                  onClick={() => setAppleOpen((value) => !value)}
                >
                  <AppleMark className="mac-menubar__mark" />
                </button>
                {appleOpen && (
                  <div className="mac-menu" role="menu">
                    <button type="button" role="menuitem" onClick={onClose}>
                      Back to website
                    </button>
                  </div>
                )}
              </div>
              <span className="mac-menubar__app">{focused?.title ?? "Finder"}</span>
              {MENU.map((item) => (
                <span key={item} className="mac-menubar__item">
                  {item}
                </span>
              ))}
            </div>
            <div className="mac-menubar__right">
              <span className="mac-menubar__dots">···</span>
              <VolumeMark className="mac-menubar__search" />
              <span>{clockLabel}</span>
              <SearchMark className="mac-menubar__search" />
            </div>
          </header>

          <div className="mac-icons" onClick={() => setAppleOpen(false)}>
            <button type="button" className="mac-desktop-icon" onClick={() => openApp("finder")}>
              <DriveIcon className="mac-desktop-icon__art" />
              <span>Macintosh HD</span>
            </button>
            <button type="button" className="mac-desktop-icon" onClick={() => openApp("ipod")}>
              <IpodIcon className="mac-desktop-icon__art" />
              <span>iPod</span>
            </button>
          </div>

          {windows.map((win) => (
            <MacWindow
              key={win.id}
              win={win}
              active={focused?.id === win.id}
              onFocus={() => focusWindow(win.id)}
              onClose={() => closeWindow(win.id)}
              onMove={(x, y) => moveWindow(win.id, x, y)}
            >
              {win.id === "now" && <NowApp />}
              {win.id === "mail" && <MailApp />}
              {win.id === "finder" && <FinderApp onOpen={openApp} />}
              {win.id === "site" && <NowPage inset />}
              {win.id === "ipod" && <IpodApp onClose={() => closeWindow("ipod")} />}
            </MacWindow>
          ))}

          <nav className="mac-dock" aria-label="Dock">
            <div className="mac-dock__shelf">
              {DOCK.map(({ id, label, Icon }) => (
                <button key={id} type="button" className="mac-dock__item" onClick={() => openApp(id)} aria-label={label}>
                  <span className="mac-dock__face">
                    <Icon />
                  </span>
                  <span className="mac-dock__mirror" aria-hidden="true">
                    <Icon />
                  </span>
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>

      {!open && (
        <button type="button" className="mac-peek__hit" onClick={onOpen} aria-label="Open desktop" />
      )}
      {open && <button type="button" className="mac-close" onClick={onClose} aria-label="Back to website" />}
    </div>
  );
}

function NowApp() {
  return (
    <div className="mac-app mac-app--now">
      <h2>Updated August 2026</h2>
      <p>{site.now}</p>
    </div>
  );
}

function MailApp() {
  return (
    <div className="mac-app mac-app--mail">
      <p>Write to {site.name}.</p>
      <a className="mac-app__button" href={mailto}>
        {site.email}
      </a>
    </div>
  );
}

function FinderApp({ onOpen }: { onOpen: (id: AppId) => void }) {
  return (
    <div className="mac-app mac-app--finder">
      <p className="mac-app__hint">A folder. Change it later.</p>
      <ul>
        <li>
          <button type="button" onClick={() => onOpen("now")}>
            Now
          </button>
        </li>
        <li>
          <button type="button" onClick={() => onOpen("mail")}>
            Mail
          </button>
        </li>
        <li>
          <button type="button" onClick={() => onOpen("ipod")}>
            iPod
          </button>
        </li>
      </ul>
    </div>
  );
}

function IpodApp({ onClose }: { onClose: () => void }) {
  return (
    <div className="ipod-device">
      <span className="ipod-device__jack" aria-hidden="true" />
      <span className="ipod-device__hold" aria-hidden="true" />
      <button type="button" className="ipod-device__close" aria-label="Close iPod" onClick={onClose} />
      <div className="ipod-device__face">
        <div className="ipod-device__bezel">
          <div className="ipod-device__lcd">
            <p className="ipod-device__title">iPod</p>
            <p className="ipod-device__now">Now Playing</p>
            <p className="ipod-device__track">Still finding</p>
            <p className="ipod-device__meta">the new place.</p>
          </div>
        </div>
        <div className="ipod-device__wheel" aria-hidden="true">
          <span className="ipod-device__lab ipod-device__lab--n">MENU</span>
          <span className="ipod-device__lab ipod-device__lab--w">⏮</span>
          <span className="ipod-device__lab ipod-device__lab--e">⏭</span>
          <span className="ipod-device__lab ipod-device__lab--s">▶</span>
          <span className="ipod-device__hub" />
        </div>
      </div>
    </div>
  );
}

function MacWindow({
  win,
  active,
  onFocus,
  onClose,
  onMove,
  children,
}: {
  win: WindowState;
  active: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMove: (x: number, y: number) => void;
  children: ReactNode;
}) {
  const drag = useRef<{ dx: number; dy: number } | null>(null);

  const chrome = win.id !== "ipod";

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    onFocus();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { dx: event.clientX - win.x, dy: event.clientY - win.y };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!drag.current) return;
    onMove(event.clientX - drag.current.dx, event.clientY - drag.current.dy);
  };

  const onPointerUp = () => {
    drag.current = null;
  };

  return (
    <section
      className={`mac-window${active ? " is-active" : ""}${win.id === "ipod" ? " mac-window--device" : ""}`}
      style={{
        width: win.w,
        height: win.h,
        transform: `translate(${win.x}px, ${win.y}px)`,
        zIndex: win.z,
      }}
      onMouseDown={onFocus}
      onPointerDown={chrome ? undefined : onPointerDown}
      onPointerMove={chrome ? undefined : onPointerMove}
      onPointerUp={chrome ? undefined : onPointerUp}
      role="dialog"
      aria-label={win.title}
    >
      {chrome && (
        <header
          className="mac-window__bar"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          <span className="mac-window__jewels">
            <button type="button" className="mac-window__jewel mac-window__jewel--close" aria-label={`Close ${win.title}`} onClick={onClose} />
            <span className="mac-window__jewel mac-window__jewel--min" />
            <span className="mac-window__jewel mac-window__jewel--zoom" />
          </span>
          <span className="mac-window__title">{win.title}</span>
        </header>
      )}
      <div className="mac-window__body">{children}</div>
    </section>
  );
}
