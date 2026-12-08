// Styles Youtube Shorts pages

const style = document.createElement("style");
style.textContent = `
  yt-shorts-video-title-view-model h2 {
    max-height: unset !important;
    -webkit-line-clamp: unset !important;

    & > span {
      white-space: normal !important;
      line-height: 1.5 !important;

      &:nth-of-type(1) { margin-left: .75rem !important }

      a {
        color: hsl(0 0 50) !important;
        font-weight: 300 !important;
      }
    }
  }
`;
document.head.appendChild(style);

// Title overrides for YouTube Shorts and YouTube Music
let titleObserver = null;
let overriddenTitle = null;

function setObservedTitle() {
  if (overriddenTitle && document.title !== overriddenTitle) {
    document.title = overriddenTitle;
  }
}

function startTitleOverride(title) {
  if (titleObserver && overriddenTitle === title) {
    setObservedTitle();
    return;
  }

  stopTitleOverride();
  overriddenTitle = title;
  setObservedTitle();

  const titleEl = document.querySelector("title");
  if (!titleEl) return;
  titleObserver = new MutationObserver(setObservedTitle);
  titleObserver.observe(titleEl, {
    childList: true,
    characterData: true,
    subtree: true,
  });
}

function stopTitleOverride() {
  if (titleObserver) {
    titleObserver.disconnect();
    titleObserver = null;
  }
  overriddenTitle = null;
}

function handleNavigation() {
  if (location.hostname === "music.youtube.com") {
    startTitleOverride("YouTube Music");
  } else if (location.pathname.startsWith("/shorts/")) {
    startTitleOverride("YT Shorts");
  } else {
    stopTitleOverride();
  }
}

document.addEventListener("yt-navigate-finish", handleNavigation);
handleNavigation();
