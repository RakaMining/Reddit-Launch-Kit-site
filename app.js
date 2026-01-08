const buttons = document.querySelectorAll(".card .copy");

buttons.forEach((button) => {
  button.addEventListener("click", async () => {
    const card = button.closest(".card");
    const text = card.querySelector("p").innerText.trim();
    const badge = card.querySelector(".copied");

    try {
      await navigator.clipboard.writeText(text);
      badge.classList.add("show");
      setTimeout(() => badge.classList.remove("show"), 1200);
    } catch (error) {
      console.error("Clipboard copy failed", error);
    }
  });
});

const insightSteps = [
  {
    index: "01",
    title: "Why your post got removed",
    subtitle: "AutoMod, rules, and vibe. Fix it in 60 seconds.",
    body: `
      <div class="insight-grid">
        <div>
          <p><strong>Removed</strong> = nobody can see it.</p>
          <p><strong>Downvoted</strong> = people saw it and said "not for here."</p>
        </div>
        <div>
          <h4>Why posts get removed</h4>
          <ul>
            <li>AutoMod filters: new acct/karma, links, missing flair/title, megathreads</li>
            <li>Rule mismatch: no promo, off-topic, feedback template required</li>
            <li>Low-effort: no context/no question/no proof</li>
          </ul>
        </div>
        <div class="callout">
          <h4>60-second check</h4>
          <ul>
            <li>Read removal message</li>
            <li>Scan rules for promo/links/format/megathreads</li>
            <li>Repost without links + add context + ask specific question</li>
          </ul>
        </div>
        <div>
          <h4>Why posts get downvoted</h4>
          <ul>
            <li>Marketing/taking vs giving</li>
            <li>Wrong angle: "I built X" vs "Problem + learning"</li>
            <li>Too vague: no user/use case/proof</li>
            <li>Did not search first</li>
            <li>Tone mismatch: hype/salesy/begging</li>
          </ul>
          <h4>Executable fix</h4>
          <ul>
            <li>Lead with problem + who its for + what you tried</li>
            <li>Ask one specific question</li>
            <li>Link last (or only if rules allow)</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    index: "02",
    title: "Before you post: pass the filters",
    subtitle: "Minimum requirements, AutoMod, and the comment first rule.",
    body: `
      <div class="insight-grid">
        <div>
          <p><strong>Minimum requirements</strong> = account age + karma.</p>
          <p><strong>AutoMod</strong> = instant removal before anyone sees your post.</p>
          <div class="callout">
            <h4>60-second setup</h4>
            <ul>
              <li>Read the rules + pinned posts (promo/links/flair/title format)</li>
              <li>Leave a few normal comments in the subreddit first</li>
              <li>Do a text-only test post (no links)</li>
            </ul>
          </div>
        </div>
        <div>
          <h4>Why your post gets filtered</h4>
          <ul>
            <li>Minimum requirements (account age / karma)</li>
            <li>Link filters (domains, shorteners, tracking links)</li>
            <li>Missing flair or required title format</li>
            <li>Posting outside allowed threads (megathreads only)</li>
          </ul>
          <h4>Comment-first warmup (fast)</h4>
          <ul>
            <li>Comment on 5-10 new posts where you can add value</li>
            <li>Reply to questions (avoid mentioning your app)</li>
            <li>Aim to look like a normal member, not a drive-by promoter</li>
          </ul>
          <h4>Rules to scan (don't skip)</h4>
          <ul>
            <li>Self-promo rules (allowed? where? when?)</li>
            <li>Links allowed or text-only?</li>
            <li>Feedback rules (template required?)</li>
            <li>Required flair + title tags/brackets</li>
          </ul>
          <h4>Safe first post</h4>
          <ul>
            <li>Problem + who its for + what you tried</li>
            <li>Ask one specific question</li>
            <li>Link last (or only if rules allow)</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    index: "03",
    title: "3 safe post types",
    subtitle: "These usually survive if you follow the rules.",
    body: `
      <div class="insight-grid">
        <div>
          <p>These formats match how Reddit expects people to post.</p>
          <p>They work across most subreddits if you stay non-promotional.</p>
          <div class="callout">
            <h4>When to use these</h4>
            <ul>
              <li>You are new to the subreddit</li>
              <li>You want feedback without getting filtered</li>
              <li>You need your first visible post to stick</li>
            </ul>
          </div>
        </div>
        <div>
          <h4>Help-request (safest)</h4>
          <ul>
            <li>Frame it as a real problem you are stuck on</li>
            <li>Show what you already tried</li>
            <li>Ask one specific question</li>
            <li>No links in the main post</li>
          </ul>
          <p><strong>Rule:</strong> don’t use this as a promo setup.</p>
          <h4>Build-in-public (low risk if humble)</h4>
          <ul>
            <li>Share progress, mistakes, or learnings</li>
            <li>Focus on what surprised you or failed</li>
            <li>Keep yourself out of the spotlight</li>
          </ul>
          <p><strong>Rule:</strong> no launch language, no calls to action.</p>
          <h4>Case study (value-first)</h4>
          <ul>
            <li>Start with the problem and outcome</li>
            <li>Include numbers, screenshots, or steps</li>
            <li>Share what others can reuse</li>
          </ul>
          <p><strong>Rule:</strong> link only if rules allow (often in comments).</p>
          <h4>Common mistakes</h4>
          <ul>
            <li>“I built X, check it out”</li>
            <li>Starting with the product, not the problem</li>
            <li>Posting links too early</li>
            <li>Asking for users/upvotes</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    index: "04",
    title: "One simple weekly routine",
    subtitle: "Repeatable traction without spam.",
    body: `
      <div class="insight-grid">
        <div>
          <p>This is the comment first, post second system.</p>
          <p>Do it weekly until you know what works.</p>
          <div class="callout">
            <h4>Weekly target</h4>
            <ul>
              <li>A few useful comments most days</li>
              <li>1 text-only post</li>
              <li>1 follow-up post or update</li>
              <li>0-1 links total (only if allowed)</li>
            </ul>
          </div>
        </div>
        <div>
          <h4>Mon-Wed: comment-first (build permission)</h4>
          <ul>
            <li>Comment on a few new posts per day</li>
            <li>Answer questions, share steps, share tools (not yours)</li>
            <li>Save 3 threads where your app might fit later</li>
          </ul>
          <h4>Thu: soft post (text-only)</h4>
          <ul>
            <li>Post as: problem + who its for + what you tried</li>
            <li>Ask one specific question</li>
            <li>No link in the main post</li>
          </ul>
          <h4>Fri: follow-up (earn the link)</h4>
          <ul>
            <li>Reply to every comment on your post</li>
            <li>Post an update: what you changed or learned</li>
            <li>If rules allow: add link once (best as a single comment)</li>
          </ul>
          <h4>Sat-Sun: review + repeat</h4>
          <ul>
            <li>Which subreddit gave real replies?</li>
            <li>Which angle got questions (not downvotes)?</li>
            <li>Double down next week on the 1-2 subs that responded</li>
          </ul>
          <h4>Stop conditions (don't waste time)</h4>
          <ul>
            <li>If a sub removes you twice: pause and read rules again</li>
            <li>If you get zero replies twice: change angle, not frequency</li>
            <li>If you are downvoted hard: remove the link and rewrite value-first</li>
          </ul>
        </div>
      </div>
    `,
  },
];

const advancedSteps = [
  {
    index: "01",
    title: "Subreddit selection system",
    subtitle: "Pick subs that will not remove you and actually respond.",
    body: `
      <div class="insight-grid">
        <div>
          <p>Size does not matter. Fit does.</p>
          <p>Your goal: subs where your post is normal, not promo.</p>
          <div class="callout">
            <h4>10-minute shortlist</h4>
            <ul>
              <li>Start with 10-15 candidate subs</li>
              <li>Kill 70% using no-go signals</li>
              <li>Keep 3-5 high fit subs to test weekly</li>
            </ul>
          </div>
        </div>
        <div>
          <h4>Fit signals (good signs)</h4>
          <ul>
            <li>Posts like yours exist (feedback, tools, case studies)</li>
            <li>Comments are helpful (not just jokes or dunking)</li>
            <li>Rules allow discussion of products/tools (even if limited)</li>
            <li>Recent posts have real replies (not dead)</li>
          </ul>
          <h4>No-go signals (skip these)</h4>
          <ul>
            <li>No self-promo with strict enforcement + no megathread option</li>
            <li>Most top posts are memes/news (not problem-solving)</li>
            <li>Heavy gatekeeping: use the weekly thread + low engagement there</li>
            <li>Lots of removal/mod comments on similar posts</li>
            <li>Hostile vibe toward builders (stop advertising, shill, spam)</li>
          </ul>
          <h4>Mod / rules parsing (what to read)</h4>
          <ul>
            <li>Sidebar rules + pinned posts + weekly threads</li>
            <li>Search the sub for: self promo, removed, automod, feedback</li>
            <li>Check allowed formats: text-only, link-posts, flair required</li>
            <li>Identify the safe lane: feedback thread vs normal posts</li>
          </ul>
          <h4>Fast scoring (pick your top 5)</h4>
          <ul>
            <li>Fit: do posts like yours survive?</li>
            <li>Engagement: do similar posts get replies?</li>
            <li>Risk: how strict are promo/link rules?</li>
            <li>Access: do you meet minimum requirements?</li>
          </ul>
          <h4>Output (what you should end with)</h4>
          <ul>
            <li>5-8 subs to run your weekly routine</li>
            <li>1 safe post format per sub (text-only vs megathread)</li>
            <li>1 rule note per sub (links only in comments, flair required)</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    index: "02",
    title: "Language mirroring",
    subtitle: "Match the subs tone without sounding fake.",
    body: `
      <div class="insight-grid">
        <div>
          <p>Every subreddit has a default voice.</p>
          <p>If your post sounds foreign, it gets ignored or downvoted.</p>
          <div class="callout">
            <h4>5-minute mirror check</h4>
            <ul>
              <li>Open the top 10 posts from the last 30 days</li>
              <li>Read titles + first 2 comments only</li>
              <li>Copy the patterns, not the words</li>
            </ul>
          </div>
        </div>
        <div>
          <h4>What to mirror (do this)</h4>
          <ul>
            <li>Title style (question, statement, blunt, casual)</li>
            <li>Post length (short vs detailed)</li>
            <li>First sentence style (context vs straight to point)</li>
            <li>Vocabulary level (simple, technical, sarcastic, blunt)</li>
          </ul>
          <h4>WHAT TO AVOID (SOUNDS FAKE)</h4>
          <ul>
            <li>Marketing words (“launch”, “sign up”, “pricing”, “limited time”)</li>
            <li>Hype or fake humility (super excited, would love feedback)</li>
            <li>Emojis, exclamation points, buzzwords</li>
            <li>Asking for upvotes, traffic, or support</li>
          </ul>
          <h4>Title mirroring (fast)</h4>
          <ul>
            <li>If top titles are questions -> ask a question</li>
            <li>If titles are blunt -> be blunt</li>
            <li>If titles include brackets/tags -> use them</li>
            <li>Match punctuation and casing (surprisingly important)</li>
          </ul>
          <h4>Body mirroring</h4>
          <ul>
            <li>Start how others start (context vs problem-first)</li>
            <li>Use the same level of detail as top posts</li>
            <li>Write like a comment, not a blog post</li>
            <li>Cut extra adjectives before posting</li>
          </ul>
          <h4>Final check (one line)</h4>
          <ul>
            <li>If this was not my app, would this sound normal here?</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    index: "03",
    title: "Comment-led distribution",
    subtitle: "Earn attention before you post.",
    body: `
      <div class="insight-grid">
        <div>
          <p>On Reddit, comments build trust faster than posts.</p>
          <p>Posting works better when people already recognize you.</p>
          <div class="callout">
            <h4>PRE-POST SEEDING (QUICK)</h4>
            <ul>
              <li>Find a few active threads in your target sub</li>
              <li>Comment where your app would be useful, but do not mention it</li>
              <li>Save the threads for later reference</li>
            </ul>
          </div>
        </div>
        <div>
          <h4>Why comments work</h4>
          <ul>
            <li>Comments get through more often</li>
            <li>You appear as a contributor, not a promoter</li>
            <li>Your name becomes familiar before your post shows up</li>
          </ul>
          <h4>Where to comment</h4>
          <ul>
            <li>New posts with few replies (higher visibility)</li>
            <li>Questions you can answer from experience</li>
            <li>Threads complaining about the problem you solve</li>
          </ul>
          <h4>What to say (safe)</h4>
          <ul>
            <li>Share steps, mistakes, or alternatives</li>
            <li>Explain how you handled the problem yourself</li>
            <li>Link to other tools or resources (not yours)</li>
          </ul>
          <h4>When to post after</h4>
          <ul>
            <li>After you have left several helpful comments</li>
            <li>After at least 1-2 people replied positively to you</li>
            <li>Same day or next day (do not wait a week)</li>
          </ul>
          <h4>How to add your link (if allowed)</h4>
          <ul>
            <li>Only if someone asks or rules allow it</li>
            <li>Best as a single follow-up comment</li>
            <li>Say: “I built a small tool for this, if you want it.”</li>
          </ul>
        </div>
      </div>
    `,
  },
  {
    index: "04",
    title: "Launch sequencing",
    subtitle: "Post in the right order or get ignored.",
    body: `
      <div class="insight-grid">
        <div>
          <p>Reddit does not reward big reveals.</p>
          <p>It rewards context, iteration, and proof you listened.</p>
          <div class="callout">
            <h4>Sequence overview</h4>
            <ul>
              <li>Soft post = context</li>
              <li>Feedback post = learning</li>
              <li>Showcase post = earned visibility</li>
            </ul>
          </div>
        </div>
        <div>
          <h4>Step 1: soft post (set context)</h4>
          <ul>
            <li>Describe the problem and who it’s for</li>
            <li>Share what you are thinking of building (or early version)</li>
            <li>Ask for opinions or edge cases</li>
            <li>No links</li>
          </ul>
          <h4>Step 2: feedback post (show you listened)</h4>
          <ul>
            <li>Reference feedback from the soft post</li>
            <li>Share what you changed or learned</li>
            <li>Ask a tighter, more informed question</li>
            <li>Keep it text-only unless rules allow links</li>
          </ul>
          <h4>Step 3: showcase post (earned)</h4>
          <ul>
            <li>Share results, screenshots, or numbers</li>
            <li>Explain what worked and what did not</li>
            <li>Focus on lessons others can reuse</li>
          </ul>
          <h4>When a link is acceptable</h4>
          <ul>
            <li>The post provides value without the link</li>
            <li>Rules allow links (or comments only)</li>
            <li>The link supports the lesson, not the other way around</li>
          </ul>
          <h4>Failure modes (common)</h4>
          <ul>
            <li>Skipping straight to a launch post</li>
            <li>Reposting the same post in multiple subs</li>
            <li>Ignoring earlier feedback</li>
            <li>Posting again after removals without changes</li>
          </ul>
        </div>
      </div>
    `,
  },
];

const setupInsightCard = ({
  cardSelector,
  indexSelector,
  titleSelector,
  subtitleSelector,
  bodySelector,
  prevSelector,
  nextSelector,
  steps,
}) => {
  const card = document.querySelector(cardSelector);
  if (!card) return;
  const prevButton = card.querySelector(prevSelector);
  const nextButton = card.querySelector(nextSelector);
  const insightIndex = card.querySelector(indexSelector);
  const insightTitle = card.querySelector(titleSelector);
  const insightSubtitle = card.querySelector(subtitleSelector);
  const insightBody = card.querySelector(bodySelector);
  let insightStepIndex = 0;

  const updateInsight = (index) => {
    const next = steps[index];
    if (!next) return;
    if (insightIndex) insightIndex.textContent = next.index;
    if (insightTitle) insightTitle.textContent = next.title;
    if (insightSubtitle) insightSubtitle.textContent = next.subtitle || "";
    if (insightBody) insightBody.innerHTML = next.body || "";
  };

  prevButton?.addEventListener("click", () => {
    if (insightStepIndex === 0) return;
    insightStepIndex -= 1;
    updateInsight(insightStepIndex);
  });

  nextButton?.addEventListener("click", () => {
    if (insightStepIndex >= steps.length - 1) return;
    insightStepIndex += 1;
    updateInsight(insightStepIndex);
  });
};

setupInsightCard({
  cardSelector: "[data-beginners-card]",
  indexSelector: "[data-seq]",
  titleSelector: "[data-title]",
  subtitleSelector: "[data-subtitle]",
  bodySelector: ".insight-body",
  prevSelector: ".prev",
  nextSelector: ".next",
  steps: insightSteps,
});

setupInsightCard({
  cardSelector: "[data-advanced-card]",
  indexSelector: "[data-seq-advanced]",
  titleSelector: "[data-title-advanced]",
  subtitleSelector: "[data-subtitle-advanced]",
  bodySelector: "[data-body-advanced]",
  prevSelector: ".prev.advanced",
  nextSelector: ".next.advanced",
  steps: advancedSteps,
});
