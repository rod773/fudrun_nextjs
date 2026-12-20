
import Script from "next/script";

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
              />
            </h1>
            <p className="tagline" data-t="tagline">
              Dodge the FUD. Keep the faith.
            </p>
            <div className="modePick" role="group" aria-label="Game mode">
              <button type="button" id="cycles" aria-pressed="true">
                <svg aria-hidden="true">
                  <use href="#retry" />
                </svg>
                <span>Cycles</span>
              </button>
              <button type="button" id="endless" aria-pressed="false">
                <svg aria-hidden="true" viewBox="0 0 28 22">
                  <path d="M14 11C11 6 10 4.5 7 4.5A6.5 6.5 0 0 0 7 17.5C13 17.5 15 4.5 21 4.5A6.5 6.5 0 0 1 21 17.5C18 17.5 16.5 15 14 11Z" strokeWidth="2.6" />
                </svg>
                <span data-t="endless">Endless</span>
              </button>
              <button type="button" id="hardcore" aria-pressed="false">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M14 2 4 14h7l-1 8 10-13h-7z" fill="currentColor" />
                </svg>
                <span>Hardcore</span>
              </button>
            </div>
            <div className="chooseRow">
              <div className="choose" role="group" aria-label="Token">
                <button id="btc" aria-pressed="true">
                  <svg>
                    <use href="#coinicon" />
                  </svg>
                  BTC
                </button>
                <button id="eth" aria-pressed="false">
                  <svg>
                    <use href="#ethicon" />
                  </svg>
                  ETH
                </button>
              </div>
              <button id="openDaily" type="button">
                <svg>
                  <use href="#trophy" />
                </svg>
                <span data-t="daily">Daily challenge</span>
              </button>
            </div>
            <div className="playrow">
              <button id="start" className="primary">
                <span>
                  <svg>
                    <use href="#play" />
                  </svg>
                  <b data-t="start">Play</b>
                </span>
              </button>
              <div className="more">
                <button id="camera" type="button" className="secondary" aria-pressed="true">
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <rect x="2" y="6" width={13} height={12} rx={2} />
                    <path d="m15 10 7-4v12l-7-4z" />
                  </svg>
                  <span>Rush cam</span>
                  <i></i>
                </button>
                <button id="help" className="secondary">
                  <svg>
                    <use href="#book" />
                  </svg>
                  <span data-t="help">How to play</span>
                </button>
              </div>
            </div>
          </div>
          <div className="credit">
            <button
              type="button"
              id="openGas"
              aria-haspopup="dialog"
              aria-controls="gasDialog"
            >
              <svg aria-hidden="true">
                <use href="#ethicon" />
              </svg>
              <span data-t="tipGas">Tip ETH</span>
            </button>
          </div>
          <div className="controls">
            <div className="desktop">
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
            <div className="desktop">
              <kbd data-t="space">Space</kbd>
              <span data-t="jump">Jump</span>
            </div>
            <div className="desktop">
              <kbd>
                <svg className="down">
                  <use href="#up" />
                </svg>
              </kbd>
              <span data-t="slide">Slide</span>
            </div>
            <div className="touch">
              <svg>
                <use href="#left" />
              </svg>
              <svg>
                <use href="#right" />
              </svg>
              <span data-t="swipe">Swipe to dodge</span>
            </div>
            <div className="touch">
              <svg>
                <use href="#up" />
              </svg>
              <span data-t="tap">Tap to jump</span>
            </div>
            <div className="touch">
              <svg className="down">
                <use href="#up" />
              </svg>
              <span data-t="slide">Slide</span>
            </div>
          </div>
        </section>
        <div id="bar">
          <div className="brand">
            <img src="/icon.svg" width={40} height={40} alt="" />
            <span>FUD RUN</span>
            <small>#3776</small>
          </div>
          <div className="tools">
            <div className="best">
              <svg>
                <use href="#trophy" />
              </svg>
              <span data-t="best">Best</span>
              <strong id="record">0 m</strong>
            </div>
            <button className="chip" id="lang" aria-label="Switch to French">
              EN
            </button>
            <button className="chip" id="sound" aria-label="Sound">
              <svg>
                <use href="#soundicon" />
              </svg>
            </button>
            <button className="chip" id="full" aria-label="Fullscreen">
              <svg>
                <use href="#expand" />
              </svg>
            </button>
            <button className="chip" id="pause" aria-label="Pause">
              <svg>
                <use href="#pauseicon" />
              </svg>
            </button>
          </div>
        </div>
        <section id="hud" aria-label="Score">
          <div id="portrait">
            <canvas width={234} height={234} id="mood"></canvas>
          </div>
          <div className="health">
            <div className="label">Conviction</div>
            <div id="hearts">
              <i></i>
              <i></i>
              <i></i>
            </div>
          </div>
          <div className="distance">
            <div>
              <span id="meters">0</span>
              <small>m</small>
            </div>
            <div id="stage">CRYPTO WINTER</div>
            <canvas id="cycleChart" width={420} height={56} aria-hidden="true"></canvas>
          </div>
          <div className="stash">
            <svg>
              <use href="#coinicon" />
            </svg>
            <strong id="sats">0</strong>
            <small id="unit">SATS</small>
            <div id="charge"><i></i></div>
          </div>
          <div id="multi"></div>
          <div id="boss" hidden>
            <span></span>
            <i></i>
          </div>
        </section>
        <button id="prePower" hidden>
          <svg>
            <use href="#shieldicon" />
          </svg>
          <span></span>
          <kbd>E</kbd>
        </button>
        <div id="banner" aria-live="polite"></div>
        <div id="hint"></div>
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
        <div id="veil" hidden>
          <section role="dialog" id="card" aria-modal="true" aria-labelledby="heading">
            <button id="close" className="chip" aria-label="Close">
              <svg>
                <use href="#x" />
              </svg>
            </button>
            <div id="kicker"></div>
            <h2 id="heading"></h2>
            <div id="guide">
              <div className="infiniteOnly hardOnly">
                <span className="tipart cam">HC</span>
                <p data-t="hardHelp"></p>
              </div>
              <div className="infiniteOnly normalOnly">
                <span className="tipart forever">∞</span>
                <p data-t="infiniteHelp"></p>
              </div>
              <div>
                <span className="tipart post">
                  <b>FUD</b>
                </span>
                <p data-t="tip1"></p>
              </div>
              <div>
                <span className="tipart hurdle">
                  <b>REKT</b>
                </span>
                <p data-t="tip2"></p>
              </div>
              <div>
                <span className="tipart low">
                  <svg className="down">
                    <use href="#up" />
                  </svg>
                </span>
                <p data-t="under"></p>
              </div>
              <div className="classicOnly">
                <span className="tipart rooftop">
                  <b>2D</b>
                </span>
                <p data-t="tip5"></p>
              </div>
              <div>
                <span className="tipart liq">
                  <b>100x</b>
                </span>
                <p data-t="tip6"></p>
              </div>
              <div className="classicOnly">
                <span className="tipart bitcoin">
                  <svg>
                    <use href="#coinicon" />
                  </svg>
                </span>
                <p data-t="tip3"></p>
              </div>
              <div>
                <span className="tipart cam">CAM</span>
                <p data-t="camHelp"></p>
              </div>
              <div className="classicOnly">
                <span className="tipart gem">
                  <svg>
                    <use href="#shieldicon" />
                  </svg>
                </span>
                <p data-t="tip4"></p>
              </div>
            </div>
            <div id="tournament" hidden>
              <div id="sessionTitle">
                <span id="sessionDate"></span>
                <span id="sessionTime"></span>
              </div>
              <p className="raceInfo" data-t="format"></p>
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
                  <tbody id="board"></tbody>
                </table>
              </div>
              <p id="standings" role="status"></p>
            </div>
            <div className="details">
              <label htmlFor="handle" data-t="name"></label>
              <input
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
            <p className="raceInfo" data-t="optin"></p>
          </section>
          <div id="decision" hidden>
            <div className="banked">
              <div id="bankSum"></div>
              <span id="bankUnit"></span>
            </div>
            <div id="bossRecap"></div>
            <div className="riskRoute">
              <button id="secure">
                <strong>TAKE PROFITS</strong>
                <span id="secureInfo"></span>
              </button>
              <button id="hold">
                <strong>HODL <em id="nextMult"></em></strong>
                <span id="riskInfo"></span>
              </button>
            </div>
            <div id="holdHelp"></div>
          </div>
          <div id="result">
            <p id="verdict"></p>
            <canvas width={1440} height={810} role="img" id="scoreImage"></canvas>
            <button id="ranking" className="link" hidden></button>
            <div id="recap"></div>
            <div className="stats">
              <div>
                <small data-t="distance">Distance</small>
                <b id="lastRun"></b>
              </div>
              <div>
                <small>Sats</small>
                <b id="lastSats"></b>
              </div>
              <div>
                <small data-t="best">Best</small>
                <b id="lastBest"></b>
              </div>
            </div>
          </div>
          <div className="options">
            <button id="mainAction" className="primary">
              <span>
                <svg>
                  <use href="#play" />
                </svg>
                <b></b>
              </span>
            </button>
          </div>
          <button id="again" className="link" data-t="again">
            Restart
          </button>
          <button id="home" className="link" data-t="menu">
            Menu
          </button>
          <a
            id="twitter"
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled="true"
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
          <button id="saveCard" className="link" data-t="saveCard">
            Save card
          </button>
          <p id="shareTip" aria-live="polite"></p>
        </div>
        <dialog id="gasDialog" aria-labelledby="gasTitle" aria-describedby="gasText">
          <div className="gasBody">
            <button id="closeGas" className="chip" type="button" aria-label="Close" autoFocus>
              <svg aria-hidden="true">
                <use href="#x" />
              </svg>
            </button>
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
            <button id="copyGas" type="button">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="8" y="8" width={13} height={13} rx={2} />
                <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
              </svg>
              <span data-t="copyGas">Copy address</span>
            </button>
            <div id="gasStatus" role="status"></div>
          </div>
        </dialog>
        <noscript>Enable JavaScript to play.</noscript>
      </main>
      <Script src="/js/loader.js" strategy="beforeInteractive" />
    </>
  );
}
