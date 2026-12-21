
import Script from "next/script";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function GamePage() {
  return (
    <>
      <link rel="stylesheet" href="/css/game.css" />
      <link rel="icon" href="icon.svg" />
      <link rel="preload" as="image" href="bodies.webp" />
      <link rel="preload" as="image" href="faces.webp" />
      <link rel="preload" as="image" href="runner.webp" />
      <link
        rel="preload"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
        href="/fonts/anton.woff2"
      />
      <svg width="0" height="0" aria-hidden="true" className="defs">
        <defs>
          <symbol id="soundicon" viewBox="0 0 24 24">
            <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7M18.7 5a10 10 0 0 1 0 14" />
          </symbol>
          <symbol id="muteicon" viewBox="0 0 24 24">
            <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
            <path d="m16 9 6 6m-6 0 6-6" />
          </symbol>
          <symbol id="expand" viewBox="0 0 24 24">
            <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" />
          </symbol>
          <symbol id="compress" viewBox="0 0 24 24">
            <path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5" />
          </symbol>
          <symbol id="trophy" viewBox="0 0 24 24">
            <path d="M7 4H3v2c0 4 2 6 5 6m9-8h4v2c0 4-2 6-5 6M12 15v4m-4 2h8m-6-1h4" />
            <path d="M6.6 2.5h10.8v4.7c0 5-2.4 8-5.4 8s-5.4-3-5.4-8z" fill="currentColor" stroke="none" />
          </symbol>
          <symbol id="play" viewBox="0 0 24 24">
            <path d="M6 3.7c0-1 .9-1.6 1.9-1L21 11c.9.5.9 1.4 0 2L7.9 21.3c-1 .6-1.9 0-1.9-1z" fill="currentColor" stroke="none" />
          </symbol>
          <symbol id="pauseicon" viewBox="0 0 24 24">
            <path d="M8 5v14m8-14v14" strokeWidth="4" />
          </symbol>
          <symbol id="ethicon" viewBox="0 0 24 24">
            <path d="M12 1 5 12l7 4 7-4zm0 17-7-4 7 9 7-9z" fill="currentColor" stroke="none" />
            <path d="M12 1v15l7-4zm0 17v5l7-9z" fill="#201755" opacity=".4" stroke="none" />
          </symbol>
          <symbol id="book" viewBox="0 0 24 24">
            <path d="M9 5H7a4 4 0 0 0-4 3L1.5 16c-.6 3.8 2.6 4.4 4.8 2l2.5-3h6.4l2.5 3c2.2 2.4 5.4 1.8 4.8-2L21 8a4 4 0 0 0-4-3H9Z" />
            <path d="M6 10h4M8 8v4m7-1h.1M18 9h.1" />
          </symbol>
          <symbol id="x" viewBox="0 0 24 24">
            <path d="m6 6 12 12m0-12L6 18" />
          </symbol>
          <symbol id="retry" viewBox="0 0 24 24">
            <path d="M4.5 9A8 8 0 1 1 4 15M4 4v6h6" strokeWidth="2.7" />
          </symbol>
          <symbol id="left" viewBox="0 0 24 24">
            <path d="M20 12H4m7-7-7 7 7 7" />
          </symbol>
          <symbol id="right" viewBox="0 0 24 24">
            <path d="M4 12h16m-7-7 7 7-7 7" />
          </symbol>
          <symbol id="up" viewBox="0 0 24 24">
            <path d="M12 20V4m-7 7 7-7 7 7" />
          </symbol>
          <symbol id="shieldicon" viewBox="0 0 24 24">
            <path d="M2 9l5-6h10l5 6-10 12L2 9zm0 0h20m-10 12L8 9l4-6 4 6-4 12" />
          </symbol>
          <symbol id="coinicon" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
            <g transform="rotate(13 12 12)" stroke="#8a3903" strokeWidth="1.8">
              <path d="M8 7.3h5.9a2.3 2.3 0 1 1 0 4.6h-4m.2-4.2v9m-2 .1h6a2.45 2.45 0 1 0 0-4.9M11 5.5V7m3-1.5V7m-3 10v1.5m3-1.5v1.5" />
            </g>
          </symbol>
        </defs>
      </svg>
      <main id="game">
        <canvas id="sky" aria-hidden="true"></canvas>
        <canvas id="track" aria-label="Course"></canvas>
        <div id="alley" hidden>
          <video
            id="walk"
            playsInline
            muted
            disablePictureInPicture
            preload="none"
            src="/film/again.mp4"
            poster="/film/again.jpg"
            aria-hidden="true"
          ></video>
          <img id="street" alt="" hidden />
          <span id="line" lang="en" hidden>
            Ah shit, here we go again.
          </span>
          <button id="skipWalk" type="button" data-t="skip">
            Skip
          </button>
        </div>
        <div id="glow"></div>
        <section id="intro" aria-label="FUD RUN">
          <div className="introText">
            <h1>
              <img
                id="wordmark"
                src="/fudrun.svg"
                width={574}
                height={423}
                alt="FUD RUN"
                className="w-full h-auto max-w-[574px]"
              />
            </h1>
            <p className="tagline" data-t="tagline">
              Dodge the FUD. Keep the faith.
            </p>
            <div className="modePick" role="group" aria-label="Game mode">
              <Button
                type="button"
                id="cycles"
                aria-pressed="true"
                className="w-full"
              >
                <svg aria-hidden="true">
                  <use href="#retry" />
                </svg>
                <span>Cycles</span>
              </Button>
              <Button
                type="button"
                id="endless"
                aria-pressed="false"
                className="w-full"
              >
                <svg aria-hidden="true" viewBox="0 0 28 22">
                  <path d="M14 11C11 6 10 4.5 7 4.5A6.5 6.5 0 0 0 7 17.5C13 17.5 15 4.5 21 4.5A6.5 6.5 0 0 1 21 17.5C18 17.5 16.5 15 14 11Z" strokeWidth="2.6" />
                </svg>
                <span data-t="endless">Endless</span>
              </Button>
              <Button
                type="button"
                id="hardcore"
                aria-pressed="false"
                className="w-full"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M14 2 4 14h7l-1 8 10-13h-7z" fill="currentColor" />
                </svg>
                <span>Hardcore</span>
              </Button>
            </div>
            <div className="chooseRow">
              <div className="choose" role="group" aria-label="Token">
                <Button id="btc" aria-pressed="true" className="w-auto">
                  <svg>
                    <use href="#coinicon" />
                  </svg>
                  BTC
                </Button>
                <Button id="eth" aria-pressed="false" className="w-auto">
                  <svg>
                    <use href="#ethicon" />
                  </svg>
                  ETH
                </Button>
              </div>
              <Button id="openDaily" type="button" className="w-auto">
                <svg>
                  <use href="#trophy" />
                </svg>
                <span data-t="daily">Daily challenge</span>
              </Button>
            </div>
            <div className="playrow">
              <Button id="start" className="primary w-full">
                <span>
                  <svg>
                    <use href="#play" />
                  </svg>
                  <b data-t="start">Play</b>
                </span>
              </Button>
              <div className="more">
                <Button
                  id="camera"
                  type="button"
                  className="secondary w-full"
                  aria-pressed="true"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <rect x="2" y="6" width={13} height={12} rx={2} />
                    <path d="m15 10 7-4v12l-7-4z" />
                  </svg>
                  <span>Rush cam</span>
                  <i></i>
                </Button>
                <Button id="help" className="secondary w-full">
                  <svg>
                    <use href="#book" />
                  </svg>
                  <span data-t="help">How to play</span>
                </Button>
              </div>
            </div>
          </div>
          <div className="credit">
            <Button
              type="button"
              id="openGas"
              aria-haspopup="dialog"
              aria-controls="gasDialog"
              className="gasBtn w-auto"
            >
              <svg aria-hidden="true">
                <use href="#ethicon" />
              </svg>
              <span data-t="tipGas">Tip ETH</span>
            </Button>
          </div>
          <div className="controls">
            <div className="desktop hidden sm:flex">
              <kbd>
                <svg>
                  <use href="#left" />
                </svg>
              </kbd>
              <kbd>
                <svg>
                  <use href="#right" />
                </svg>
              </kbd>
              <span data-t="dodge">Dodge</span>
            </div>
            <div className="desktop hidden sm:flex">
              <kbd data-t="space">Space</kbd>
              <span data-t="jump">Jump</span>
            </div>
            <div className="desktop hidden sm:flex">
              <kbd>
                <svg className="down">
                  <use href="#up" />
                </svg>
              </kbd>
              <span data-t="slide">Slide</span>
            </div>
            <div className="touch sm:hidden">
              <svg>
                <use href="#left" />
              </svg>
              <svg>
                <use href="#right" />
              </svg>
              <span data-t="swipe">Swipe to dodge</span>
            </div>
            <div className="touch sm:hidden">
              <svg>
                <use href="#up" />
              </svg>
              <span data-t="tap">Tap to jump</span>
            </div>
            <div className="touch sm:hidden">
              <svg className="down">
                <use href="#up" />
              </svg>
              <span data-t="slide">Slide</span>
            </div>
          </div>
        </section>
        <div id="bar" className="px-4 sm:px-6 lg:px-8">
          <div className="brand flex items-center gap-2">
            <img src="/icon.svg" width={40} height={40} alt="" />
            <span className="hidden sm:inline">FUD RUN</span>
            <small>#3776</small>
          </div>
          <div className="tools flex items-center gap-2 sm:gap-4">
            <div className="best flex items-center gap-2 sm:gap-3">
              <svg>
                <use href="#trophy" />
              </svg>
              <span data-t="best">Best</span>
              <strong id="record">0 m</strong>
            </div>
            <Button className="chip" id="lang" aria-label="Switch to French" size="sm">
              EN
            </Button>
            <Button className="chip" id="sound" aria-label="Sound" size="sm">
              <svg>
                <use href="#soundicon" />
              </svg>
            </Button>
            <Button className="chip" id="full" aria-label="Fullscreen" size="sm">
              <svg>
                <use href="#expand" />
              </svg>
            </Button>
            <Button className="chip" id="pause" aria-label="Pause" size="sm">
              <svg>
                <use href="#pauseicon" />
              </svg>
            </Button>
          </div>
        </div>
        <section id="hud" aria-label="Score" className="px-4 sm:px-6">
          <div id="portrait">
            <canvas width={234} height={234} id="mood" />
          </div>
          <div className="health flex flex-col items-start gap-3 sm:gap-4">
            <div className="label">Conviction</div>
            <div id="hearts" className="gap-2 sm:gap-3">
              <i></i>
              <i></i>
              <i></i>
            </div>
          </div>
          <div className="distance text-center">
            <div>
              <span id="meters">0</span>
              <small>m</small>
            </div>
            <div id="stage">CRYPTO WINTER</div>
            <canvas id="cycleChart" width={420} height={56} aria-hidden="true" />
          </div>
          <div className="stash flex items-center gap-2 sm:gap-3">
            <svg>
              <use href="#coinicon" />
            </svg>
            <strong id="sats">0</strong>
            <small id="unit">SATS</small>
            <div id="charge"><i></i></div>
          </div>
          <div id="multi" />
          <div id="boss" hidden>
            <span></span>
            <i></i>
          </div>
        </section>
        <Button id="prePower" hidden className="absolute">
          <svg>
            <use href="#shieldicon" />
          </svg>
          <span></span>
          <kbd>E</kbd>
        </Button>
        <div id="banner" aria-live="polite"></div>
        <div id="hint" />
        <div id="signal" hidden>
          <svg aria-hidden="true">
            <use href="#up" />
          </svg>
          <span></span>
        </div>
        <div id="power">
          <svg>
            <use href="#shieldicon" />
          </svg>
          <span id="powerVal">DIAMOND HANDS</span>
        </div>
        <div id="veil" hidden className="p-4 sm:p-6 lg:p-8 touch-none overflow-y-auto">
          <section role="dialog" id="card" aria-modal="true" aria-labelledby="heading">
            <Button id="close" className="chip absolute top-4 right-4" aria-label="Close">
              <svg>
                <use href="#x" />
              </svg>
            </Button>
            <div id="kicker" />
            <h2 id="heading" />
            <div id="guide">
              <div className="infiniteOnly hardOnly">
                <span className="tipart cam">HC</span>
                <p data-t="hardHelp" />
              </div>
              <div className="infiniteOnly normalOnly">
                <span className="tipart forever">∞</span>
                <p data-t="infiniteHelp" />
              </div>
              <div>
                <span className="tipart post">
                  <b>FUD</b>
                </span>
                <p data-t="tip1" />
              </div>
              <div>
                <span className="tipart hurdle">
                  <b>REKT</b>
                </span>
                <p data-t="tip2" />
              </div>
              <div>
                <span className="tipart low">
                  <svg className="down">
                    <use href="#up" />
                  </svg>
                </span>
                <p data-t="under" />
              </div>
              <div className="classicOnly">
                <span className="tipart rooftop">
                  <b>2D</b>
                </span>
                <p data-t="tip5" />
              </div>
              <div>
                <span className="tipart liq">
                  <b>100x</b>
                </span>
                <p data-t="tip6" />
              </div>
              <div className="classicOnly">
                <span className="tipart bitcoin">
                  <svg>
                    <use href="#coinicon" />
                  </svg>
                </span>
                <p data-t="tip3" />
              </div>
              <div>
                <span className="tipart cam">CAM</span>
                <p data-t="camHelp" />
              </div>
              <div className="classicOnly">
                <span className="tipart gem">
                  <svg>
                    <use href="#shieldicon" />
                  </svg>
                </span>
                <p data-t="tip4" />
              </div>
            </div>
            <div id="tournament" hidden>
              <div id="sessionTitle">
                <span id="sessionDate" />
                <span id="sessionTime" />
              </div>
              <p className="raceInfo" data-t="format" />
              <div id="boardWrap">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th data-t="trader"></th>
                      <th data-t="distance"></th>
                      <th data-t="net"></th>
                    </tr>
                  </thead>
                  <tbody id="board" />
                </table>
              </div>
              <p id="standings" role="status" />
            </div>
            <div id="decision" hidden>
              <div className="banked flex items-baseline gap-4 justify-center">
                <div id="bankSum" />
                <span id="bankUnit" />
              </div>
              <div id="bossRecap" />
              <div className="riskRoute grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button id="secure" className="w-full flex-col">
                  <strong>TAKE PROFITS</strong>
                  <span id="secureInfo" />
                </Button>
                <Button id="hold" className="w-full flex-col">
                  <strong>HODL <em id="nextMult" /></strong>
                  <span id="riskInfo" />
                </Button>
              </div>
              <div id="holdHelp" />
            </div>
            <div id="result">
              <p id="verdict" />
              <canvas width={1440} height={810} role="img" id="scoreImage" />
              <Button id="ranking" className="link hidden" />
              <div id="recap" />
              <div className="stats grid grid-cols-3 gap-4 sm:gap-6 text-center">
                <div>
                  <small data-t="distance">Distance</small>
                  <b id="lastRun" />
                </div>
                <div>
                  <small>Sats</small>
                  <b id="lastSats" />
                </div>
                <div>
                  <small data-t="best">Best</small>
                  <b id="lastBest" />
                </div>
              </div>
            </div>
            <div className="options flex flex-wrap justify-center gap-4 sm:gap-6 mt-6">
              <Button id="mainAction" className="primary w-full sm:w-auto">
                <span>
                  <svg>
                    <use href="#play" />
                  </svg>
                  <b />
                </span>
              </Button>
              <Button id="again" className="link" data-t="again">
                Restart
              </Button>
              <Button id="home" className="link" data-t="menu">
                Menu
              </Button>
              <a
                id="twitter"
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled="true"
                className="hidden sm:flex items-center justify-center gap-2 min-h-[38px] border rounded-lg bg-[#090917] px-4 text-white font-[700] text-sm no-underline"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    stroke="none"
                    d="M2 2h6.1l5.1 6.8L19.3 2h2.1l-7.2 8 8 12h-6l-5.7-7.9L3.4 22H1.3l8.2-9.2zm3 1.5L17 20.4h2L7.3 3.5z"
                  />
                </svg>
                Post on Twitter
              </a>
              <Button id="saveCard" className="link" data-t="saveCard">
                Save card
              </Button>
              <p id="shareTip" aria-live="polite" />
            </div>
            <div className="credit cardCredit">
              <Button
                type="button"
                id="openGasCard"
                aria-haspopup="dialog"
                aria-controls="gasDialog"
                className="gasBtn w-auto"
              >
                <svg aria-hidden="true">
                  <use href="#ethicon" />
                </svg>
                <span data-t="tipGas">Tip ETH</span>
              </Button>
            </div>
            <div className="details">
              <Label htmlFor="handle" data-t="name" />
              <Input
                id="handle"
                type="text"
                autoCapitalize="off"
                autoComplete="off"
                spellCheck="false"
                maxLength={17}
                pattern="@?[A-Za-z0-9_]{2,16}"
                placeholder="@degen"
              />
            </div>
            <div id="badName" role="alert" hidden></div>
            <p className="raceInfo" data-t="optin" />
          </section>
        </div>
<dialog id="gasDialog" aria-labelledby="gasTitle" aria-describedby="gasText">
  <div className="gasBody">
    <Button id="closeGas" className="chip" type="button" aria-label="Close" autoFocus>
      <svg aria-hidden="true">
        <use href="#x" />
      </svg>
    </Button>
    <div className="gasWho">
      FUD RUN
    </div>
    <h2 id="gasTitle" data-t="gasTitle">
      Spare some gas?
    </h2>
    <p id="gasText" data-t="gasText">
      Send a tip in ETH.
    </p>
    <div className="gasChain">
      <svg aria-hidden="true">
        <use href="#ethicon" />
      </svg>
      Ethereum Mainnet
    </div>
    <img id="gasQR" width={186} height={186} src="/eth-tips.svg" alt="QR code · ETH" />
    <code id="gasAddress">
      0x9C38D5D4dB5fE914fAf8b44FC16165756866Be92
    </code>
    <Button id="copyGas" type="button">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="8" y="8" width={13} height={13} rx={2} />
        <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
      </svg>
      <span data-t="copyGas">Copy address</span>
    </Button>
    <div id="gasStatus" role="status"></div>
  </div>
</dialog>
        <noscript>Enable JavaScript to play.</noscript>
      </main>
      <Script src="/js/loader.js" strategy="beforeInteractive" />
    </>
  );
}
