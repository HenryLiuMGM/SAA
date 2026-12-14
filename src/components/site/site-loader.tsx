/** Length of /ma-education-loader.svg. If you change `--k` in that file, scale this too. */
const PLAY_MS = 2900;
/** Reduced motion shows the finished logo for a moment instead. */
const PLAY_REDUCED_MS = 600;
/** Never hold visitors longer than this, however slow the connection. */
const LONGEST_MS = 9000;
/** Matches the fade-out transition on .site-loader in globals.css. */
const FADE_MS = 450;

/*
 * Runs while the HTML is being parsed, so the loader covers the first paint.
 * The overlay is display:none until this script switches it on, which means
 * visitors without JavaScript never get stuck behind it.
 */
const script = `(function(){
var el=document.getElementById("site-loader");
if(!el)return;
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches,gone=false;
function hide(){
if(gone)return;
gone=true;
removeEventListener("keydown",hide);
el.dataset.state="leaving";
setTimeout(function(){el.dataset.state="done";el.textContent=""},${FADE_MS + 50});
}
function block(e){e.preventDefault();e.stopPropagation()}
var played=new Promise(function(done){
var img=new Image();
img.alt="";
img.fetchPriority="high";
img.onload=function(){setTimeout(done,calm?${PLAY_REDUCED_MS}:${PLAY_MS})};
img.onerror=done;
img.src="/ma-education-loader.svg";
el.appendChild(img);
});
var loaded=new Promise(function(done){
if(document.readyState==="complete")done();
else addEventListener("load",done,{once:true});
});
el.dataset.state="playing";
Promise.all([played,loaded]).then(hide);
setTimeout(hide,${LONGEST_MS});
el.addEventListener("click",hide);
addEventListener("keydown",hide);
el.addEventListener("wheel",block,{passive:false});
el.addEventListener("touchmove",block,{passive:false});
})()`;

/**
 * M&A Education loading screen. Plays on every full page load (first visit or
 * refresh), not when moving between pages. Click, tap or any key skips it.
 * Must be the first thing inside <body>.
 */
export function SiteLoader() {
  return (
    <>
      <div
        id="site-loader"
        className="site-loader"
        aria-hidden
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: "" }}
      />
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
