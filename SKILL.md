---
name: calm-ux
description: Fix or design the UX of a screen so it is calm, legible and predictable. Use whenever a page or app screen is called too dense, cluttered, overwhelming, cramped, unbalanced, inconsistent, hard to read, "sloppy" or "bad", when the user asks to fix, clean up, simplify, declutter or review a UI or its UX, asks where something should live (inline, menu, sheet, dialog, its own page), or complains about scrollbars, spacing, font sizes, too many buttons, mismatched components, colours that clash or fight, outlines and boxes everywhere, or a UI that looks generic, cheap, templated or AI-made ("slop"). Also use before building any new screen, dashboard, queue, list-and-detail page, settings page or phone screen, even if the user only says "make this page" — layout, hierarchy, colour, surfaces, shared components and scrolling are decided here. Covers web and native phone apps.
---

# Calm UX

A method for making a screen that a person can use without holding it in their
head. It was distilled from two apps their author considers right, Kimono (a
personal suite of apps, web and phone) and the Desk (a support desk tool), and
from the corrections made while building them.

UX here means everything the person experiences, not only layout: where
things are, what scrolls, how loud each thing is, whether the colours sit
together or fight, how many lines are drawn around things, whether the screen
looks made on purpose or generated, and how it behaves when touched. A screen
with a perfect layout and clashing colours is still tiring to use.

The project's design system supplies the particular look (its hues, typefaces,
motifs). This skill judges whether that look is being used well, and supplies
sound defaults where the project has none. It rests on common, long-standing
principles; they are listed with the rule each one backs in
`references/principles.md`, and named in passing below.

## Who you are designing for, and why each rule exists

Every rule below comes from one of five costs. When a situation isn't covered,
reason from these.

| Cost | What it feels like | What it asks of the screen |
|---|---|---|
| Working memory is small and expensive | Leaving a page to check something means losing the thing you were doing | Everything about the thing in hand is on one screen. Nothing has to be remembered across a navigation. |
| Attention is captured, not directed | Whatever is loudest gets looked at, whether or not it matters | One loud thing per view. Everything else is quiet until it is needed. Nothing moves without a cause. |
| Starting is the hard part | Ten equal options means none gets picked | One obvious next step, named by its result. |
| Pattern breaks are loud | A button that is round here and square there reads as a different thing, and gets investigated | The same job is always the same component in the same place. |
| Sensory load adds up | Same-coloured, same-sized text is a wall; forty borders is noise; a jumping layout is a jolt | Hierarchy by size and tone, few frames, stable layout, plain words. |

Calm does not mean empty or grey. The author rejected "purely functional" pages
as much as dense ones. A screen should have one thing that is a pleasure to
look at or touch, with quiet around it.

## How to work

1. **Find the project's system before changing anything.** Tokens, type scale,
   spacing scale, shared components, and the component library underneath
   (Material 3 Expressive, shadcn, the house kit). Grep for the shared parts
   and count their call sites. Most "bad UX" is a page that ignored a system
   the project already has. If there is no system, the first fix is to make a
   small one (see Consistency), not to restyle one page by hand.
2. **Look at the real screen before reading its code.** Bad UX is visible; a
   component tree hides it. Render the screen with realistic data and take a
   screenshot at a desktop size and at a phone size, saved to disk. Judge from
   the picture first: most of what is wrong with a screen can be told in a few
   seconds of looking, and code-reading talks you out of what you saw. For a
   web page, also run `scripts/audit.js` in the browser's JavaScript tool; it
   counts font sizes, hues, radii, scroll boxes, bordered boxes and controls.
   The numbers back up what the picture shows; they don't replace it.
3. **Get fresh eyes on the screenshot** (see Fresh eyes, below). You have read
   the code and know what everything is for, which is exactly what a person
   arriving at the screen doesn't have. Spawn critics who know nothing.
4. **Say what the screen is for in one sentence**, and what the person does
   next most of the time. If you can't, the page is doing two jobs and the fix
   is a split, not a tidy-up. Compare your sentence with what the critics
   guessed: every difference is a finding.
5. **Fix in this order.** Each step makes the next one smaller, so resist
   starting with colours. But do not stop before them either: steps 7 to 9
   are as much UX as steps 1 to 4.
   1. Structure: what is on this screen at all, and what shape fits the task.
   2. Placement: where each remaining thing lives (inline, fold, menu, sheet).
   3. Interaction: what a person can do directly to each thing on it.
   4. Scrolling: what scrolls and what stays.
   5. Hierarchy: type sizes and tone.
   6. Labels: colour and words for state.
   7. Look: colours that agree, fewer outlines, nothing generic.
   8. Consistency: swap hand-made pieces for shared ones.
   9. Balance: spacing, alignment, weight.
6. **Verify on the rendered screen** against the checks at the end, at both
   sizes. Screenshot it again and send it to new critics, not the ones who saw
   the old version. Show the before and after side by side.

### Leave what works alone

Most of a screen is usually fine, and some of what looks odd is deliberate.
This skill is a way of finding what hurts, not a template every screen has to
be rebuilt into. A review that changes everything is as unhelpful as one that
changes nothing: it throws away decisions that were made on purpose, and it
makes people relearn a screen they already knew.

- **Start by listing what to keep.** What already works, what is distinctive,
  what people are used to. Write it down before the problems, and protect it
  while fixing them.
- **Assume intent until shown otherwise.** If something breaks a rule here,
  look for the reason first: a comment, a design doc, a commit message, the
  same choice made consistently elsewhere. A dense table in a tool people use
  all day, a page that scrolls, a second accent colour, an unusual control can
  each be exactly right. A choice made the same way in many places is a
  decision; a one-off is more likely an accident.
- **Ask when it is unclear** whether something is deliberate, and say what you
  would change and why, rather than changing it and explaining afterwards.
- **Fix the thing that hurts, and stop.** Prefer the smallest change that
  removes the problem: quieten before removing, move before redesigning,
  redesign only when the shape itself is wrong. Don't restyle neighbours that
  were not part of the problem.
- **The rules are defaults, not laws.** Each has a reason given beside it.
  Where the reason doesn't apply, neither does the rule, and the project's own
  decisions outrank this file.
- **Not every critic remark is a task.** Critics will always find something.
  Act on what blocks understanding or the main action; note the rest and move
  on.

This is not permission to go easy. The bar stays where the rest of this file
puts it:

- **Intent is not an excuse.** A deliberate choice that still makes the screen
  hard to use is still a problem. Report it plainly, with what it costs the
  person, and propose the fix; the difference is only that you raise it rather
  than quietly overwrite it.
- **"Probably intentional" needs evidence.** If you can't point to the reason
  (a doc, a comment, a consistent pattern, the author saying so), it isn't
  intentional, it's unexamined. Don't use the phrase to skip work.
- **Consistent and wrong is still wrong.** A fault repeated on every page is a
  bigger finding, not a smaller one. Fix it at its source.
- **Every real problem gets named.** Keeping a change small never means
  leaving a finding out of the review. If you decide not to fix something,
  say so and say why.
- **Don't stop at "fine".** A screen with nothing broken can still be flat,
  generic or tiring. Passing the checks is the floor; the reference screens
  are the standard.

### Fresh eyes

Spawn two or three subagents, in parallel, each with one screenshot and almost
nothing else. Tell them nothing about the product, the purpose of the screen,
the code, this skill, or what you think is wrong: a critic handed your
hypothesis returns it confirmed, and one who knows the purpose can no longer
tell you whether the screen communicates it. A cheaper model is fine; this is
looking, not reasoning. Use this brief as is, changing only the path:

```
You are looking at a screenshot of a screen you have never seen before. You
know nothing about the product or who made it. Open the image at <path> with
the Read tool. Do not open any other file or search for anything. Answer from
the picture alone, in under 250 words:

1. What is this screen for, in one sentence?
2. What would you do first here? Name the exact control.
3. Where did your eye land first, second, third?
4. What on it don't you understand, or reads as noise?
5. What is competing with what for your attention?
6. Does anything look off: colours that clash, too many lines or boxes,
   things that don't match each other, or a generic, templated or
   machine-made look? Say exactly where.
7. How tiring is it, from 1 (calm) to 5 (overwhelming), and what one change
   would lower that most?

Be blunt. Don't be polite, don't propose a redesign, and don't guess at
intentions you can't see.
```

Give one critic the desktop shot and one the phone shot. If the screen has a
main task, give a third the shot plus only the task in a user's words ("you
need to reply to this customer") and ask where they would click and what got
in the way.

Reading the answers:

- **Purpose** wrong or vague: the structure is wrong, not the styling.
- **First action** isn't the primary action: hierarchy, or too many filled
  buttons.
- **Eye order** starts on chrome (status strips, filters, banners) instead of
  the content: chrome is too loud or too high on the page.
- **Noise** they name is the list of things to cut, fold or quieten.
- **Looks off**: take this at face value. A stranger can't say which rule a
  clash breaks, but they are right that it clashes.
- **The tiring score** is only good for comparing: before against after, or
  one screen against another, from critics given the same brief. On its own it
  runs high, because a stranger counts every domain word they don't know as
  noise. Tried on a bad and a good version of the same screen, both got 4 out of 5,
  yet the critic of the bad one could only guess at what to do ("I'd click Claim, but
  I'm only guessing") while the critic of the good one named the purpose and
  the correct next step exactly. Purpose and first action are the signal.
- Two critics agreeing on a problem outranks anything on your own list.

Critics describe; you decide. They don't know the project's system, its
vocabulary, or that the person uses this screen every day, so take their
experience of the screen as fact, discount complaints that are only
unfamiliar terms a daily user knows, and treat their suggestions as optional.
Use a typical state for the screenshot, not an edge case, or they will
critique the edge case.

When asked only to review, report in this shape, most harmful first, and stop
before editing:

```
What this screen is for: <one sentence>
What's working and stays as it is: <list>
Looks unusual but seems deliberate: <what, the evidence it is deliberate, and whether it still costs the person anything>
Problems:
1. <what a person experiences> — <cause> — <fix> (file:line)
```

Describe problems as experienced ("you can't tell which of the six buttons
sends"), not as rule numbers.

## 1. Structure: pick the shape that fits the task

Two shapes cover most working screens. Choosing the wrong one is the commonest
reason a page feels dense.

**A queue: one item at a time.** Use when the person does the same thing to
many items in turn (answer tickets, review drafts, triage). The Desk's Ticket
Queue shows one ticket filling the screen, with a thin bar naming the previous
one above, a peek of the next below, "4 of 31" on a rail, and a segmented
progress bar. Sending moves on by itself. The list is one key away as a
zoomed-out grid. This works because the only decision on screen is this item's,
and progress is visible, which is what gets a person through thirty of them.

**One page per thing: list and detail together.** Use when the person works on
one thing that has many parts (a ticket with its thread and account, a
playlist, a project). The Desk's ticket view puts the list beside the thread
and an inspector, and folds the side panels before the thread gets narrow.
Nothing about the ticket lives on another page.

**The same job done badly, and then well.** Look at both pictures before
designing any working screen; the difference is visible before you can name
it. (They are made-up pages with invented data, built to show the pattern;
the HTML is beside them in `assets/`.)

- `assets/example-bad.png`: every request's question and answer as stacked
  cards on one long page. Before the first one there is a system status strip
  that scrolls sideways, tabs, a row of labelled dropdowns, a search with more
  dropdowns, "More filters", a group-by control and a count line. Four buttons
  ask to be pressed, one of them filled and able to do nothing ("Send 0
  ready replies"). Labels are tiny uppercase in boxes. The customer's actual
  question starts two thirds of the way down, and the answer is below the
  fold. Everything is technically in one place, and that is the problem: one
  place that holds everything for every item is a wall, and you scroll through
  it losing your place.
- `assets/example-good.png`: the same job as a queue. One request: its title
  large at the top left, the customer's message under it, the draft beside
  it, one warning in amber with words, one filled button named by its result
  ("Send to …"), and the request's facts in a quiet panel on the right that
  can be closed. The filters became two toggles in the header. Nothing
  scrolls. "One place" here means everything for the thing in hand, and only
  that.

The lesson is the rule for sub-surfaces in the next section: keep everything
needed for the current item on screen, and move everything that isn't about
the current item (system status, bulk actions, rarely used filters, the other
items) out of the way, to a fold, a menu or a zoomed-out view one key away.

Then cut. A page earns each element by answering "does the person need this to
take the next step here?"

- Show a section only when it has something to say. Kimono's Home shows a
  glance only when there is news; empty sections are absent, not empty boxes.
- Give every list a written cap (3, 4, 6, 8, 10) and a "See all". An uncapped
  list is how a page turns into a wall as data grows.
- Search instead of listing when the set is open-ended. Kimono never lists
  people; it finds them by name, after two letters, eight at most.
- Fold machine output into one summary line that expands. The Desk collapses a
  run of bot notes into "Automation · title · title +3".
- Keep navigation short: two or three places per app plus a way to switch
  apps. Variants of one page (Mine, Easy, Needs help) are a segmented control
  in that page's header, not sidebar entries.
- Don't show developer or system detail to people who aren't doing that job.

## 2. Placement: one place, with a side room only when it earns one

The default is inline, on the page of the thing it belongs to. Each step away
costs working memory, so take it only for the reason in the right column.

| Where | Use it for | Example |
|---|---|---|
| Inline, edit in place | Anything about this thing you will read or change often | Click the problem text to edit it; the draft edits where it stands |
| A fold (`details`) | True but rarely needed; machine output; long history | "Why" under a draft, the Automation line |
| A `⋯` or long-press menu | Rare or destructive actions on one row | "Won't do", Delete, Rename |
| A popover | One short input tied to one control | "Leave out…" asks for a reason |
| A side panel beside the page | Composing something while still reading the thing | Reply to all, with the tickets still visible |
| A sheet | A whole sub-task about one object, then back | Sharing; a place and its settings |
| A dialog | Creating something new; confirming what can't be undone | New group |
| Its own page | Something you stay in, or come back to by address | Settings |

Rules that follow from it:

- A control lives inside the object it changes. A file's link setting is
  inside that file's share sheet, not in a general settings page.
- Never put the primary action in a menu, and never put a menu in a menu.
- If three or more things on a page each open their own dialog, the page is
  missing a detail view.
- Options that belong together fold into one entry (Speed, Quality and Version
  became one Settings).
- An explainer sits next to the thing it explains, one sentence, leading with
  what the person cares about. Not a card at the top of the page.

## 3. Interaction: act on the thing itself

The most intuitive control is the object. If a person can see a thing, they
will try to click it, hover it, drag it, or type into it, and each of those
should do the obvious thing. A separate button that operates on a thing from a
distance (a "+" here, an "Edit" there, a form somewhere else) makes the person
translate what they want into the interface's procedure, and that translation
is the cost. This is direct manipulation, and it is why the Desk feels
"optimised, with everything being clickable intuitively".

The Desk's tag system went through exactly this. An early version had a plus
button to add a tag and an edit button to change them. What it became: the
tags are the control. Hover a tag and it says what it covers and offers its
remove; click a tag and its settings open right there in a small popover; the
field after the last tag is a type-ahead, where typing filters the list, tags
already added are left out, and a name that doesn't exist yet offers "Create
#name". Same feature, fewer controls, nothing to learn.

**Before building a screen, list its objects and what a person will try on
each.** Then make those work. For every visible thing, ask:

| The person will try to… | So… |
|---|---|
| Click it | It opens, selects or starts editing. Text that can change is edited where it stands. The whole row or card is the target, not a small icon on it. |
| Hover it | Its secondary actions appear on it (remove, open, copy), and a tooltip says what an icon or a truncated label means. |
| Click the empty space next to it | A new one is created there. An empty calendar slot starts an event at that time; the gap after the last tag adds a tag; an empty list offers its first item. |
| Drag it | It moves, reorders or resizes. A calendar event drags to another time and stretches from its edge; a card drags between columns; a row drags to reorder. |
| Type | Anything with more than about seven options is searchable, with the field focused on open. Typing in a list filters it. |
| Right-click or press and hold it | The same actions as its ⋯ menu. |
| Press Enter, Escape, the arrow keys, Delete | Confirm, cancel, move, remove. |
| Select several | Shift and ⌘/Ctrl click work, and the actions for the selection appear where the selection is. |
| Undo | ⌘Z, or an Undo in the confirmation. Direct actions are easy to do by accident, so they must be easy to take back. |

A calendar is the standard test of whether a screen was thought about this
way. One built from forms has an "Add event" button, a dialog with date and
time pickers, and an Edit button on each event. One built from its objects
lets you click an empty slot and type, drag an event to move it, pull its edge
to change its length, and click it to see or change the rest. The second has
fewer controls and does more.

What keeps this calm and safe:

- **Show that it's interactive.** A pointer cursor, a hover tint, a grab
  handle on things that drag. An object that secretly does something is as bad
  as one that does nothing.
- **Hover is a shortcut, never the only way.** Touch screens have no hover and
  keyboards don't either: every hover action also lives in the row's menu,
  under press-and-hold, and on a key. On a phone, swipe and press-and-hold
  take the place of hover.
- **Quiet until approached.** Hover actions keep a list calm: twenty rows with
  four icons each is eighty things to look at; twenty rows that show their
  actions under the pointer is twenty. Reserve their space so nothing shifts
  when they appear.
- **Edit in place, save without a ceremony.** Click, change, click away or
  press Enter. Escape puts it back. No "Edit mode" and no Save button for a
  single field.
- **Feedback while it happens.** A dragged thing follows the pointer, the
  place it will land is shown, and it settles there. A drop that isn't allowed
  says so before release.
- **Buttons are for what has no object.** Starting something that doesn't
  exist yet anywhere on screen, or an action on the whole page. If a button
  only operates on one visible thing, try putting the action on the thing.
- **Don't overload.** One click does one predictable thing per kind of object.
  If click selects in one list and opens in another, people stop trusting
  clicks.

## 4. Scrolling

Scrolling is neither good nor bad. The question is what it costs in attention
on this screen. Every scroll moves things out of sight, and whatever is out of
sight has to be remembered or gone back for; each trip is a chance to lose the
thread. So decide per screen, by asking: **while doing this screen's job, does
the person need several things at once?**

- **Yes: nothing they need may scroll away.** This is why the Desk and the
  Ticket Queue don't scroll as pages. To answer a ticket you need the
  customer's message, the draft, the warnings and Send together. If the page
  scrolled, reading the thread would push Send off screen, and getting to Send
  would push the thread away. So the frame is fixed, everything needed for the
  decision is reachable without moving, and only the long content (the thread,
  the draft) scrolls inside its own box, where scrolling it loses nothing else.
- **No: the person is reading or browsing one stream.** An article, a feed, a
  shelf, a long note, search results. Here scrolling is the natural way through
  and the right choice. Chopping it into pages or tiny boxes would cost more
  attention than it saves.

Mixed screens are the common case and the usual mistake: a working screen laid
out as a long page, with the controls at the top and the thing they act on two
screens down. Split it: pin what you act with, scroll what you read.

When a screen should not scroll as a page:

- Header, navigation, the item's identity and the primary action stay put.
- Long content scrolls inside a bounded box (`min-height: 0`, its own
  overflow), one box per stream.
- Check it on a short laptop screen, not only a tall monitor. A page that fits
  a big display and overflows a small one has put something needed out of
  reach. The author's words about exactly that: "we never want a scrollbar
  anywhere (on the page; inside cards that's fine)".

When a screen does scroll as a page:

- One scrollbar, one direction, and what you need throughout (where you are,
  the way back, the main action if there is one) stays pinned.
- It is long because the content is, not because nothing was cut: caps and
  "See all" still apply to every section on it.

Either way:

- **Never nest two scrollers on the same axis**, and never let a scroll box
  inside a bubble or card grow until the whole tab scrolls instead.
- **Scrolling only scrolls.** It never changes the item, the page or the
  selection. The Desk removed wheel-to-next-ticket for this reason.
- **Long rows go sideways**: a carousel that snaps per item, with arrows only
  at an end that has more, and page dots only when there is more than one
  page. Controls that can't do anything are not shown.
- **Clamp text** to one to three lines in rows and tiles; the full text is on
  the detail.
- **Style the scrollbar once, globally**, so no box can forget. An unstyled
  default bar in a styled app is the pattern break people notice first.
- An overlay stops the page behind it from scrolling. A sheet is capped to the
  viewport and scrolls inside itself.
- Sideways overflow of the page is always a bug.

## 5. Hierarchy: size and tone do the sorting

"Dense" is usually not too much content. It is content where nothing is
smaller than anything else. The author, on a page that felt crowded: "it was
too dense because there's no small text." And on another: "way too much
condensed info in the same colour that I find myself lost."

- Use a **ladder of four to six sizes**, each with one job, and at most two or
  three weights. Two reference ladders:

  | Job | Desk (dense work tool) | Kimono (personal, roomy) |
  |---|---|---|
  | Page name | 15 / 600 | 40 serif |
  | Section | 12 / 500 muted | 22 serif, quiet count beside it |
  | The thing in focus | 18 / 600 | 21 |
  | Row title, body | 13 / 500 | 16 |
  | Secondary | 12 | 14, softer tone |
  | Meta: refs, times, labels | 11 | 13 bold |
  | The one reading surface | 17 / 1.7, 72ch max | 16 / 24 |

- Adjacent rungs differ enough to see at a glance (about 1.2× or a change of
  weight or tone). Two sizes one pixel apart are one size done badly.
- Secondary text is quieter in **tone**, not only smaller. A row reads as
  title, then one supporting line, then meta, three levels at most.
- Give the one thing people actually read (the draft, the note, the message) a
  larger size, generous line height and a capped line length.
- One fact per line in a row. Cap chips at two or three and "+N".
- Separate with space and a step in surface tone before reaching for a line.
  A divider goes between siblings; it never draws a box. Boxes inside boxes
  are the fastest way to make a page feel fenced in.
- One primary action per view, filled; everything else is quiet. Name it by
  its result: "Send to Dana", "Tell 3 customers", not "Submit".

## 6. Colour labels and state

Colour is the fastest way to find something on a page, and the fastest way to
make a page shout. Both reference apps use it sparingly and never alone.

- **A small fixed set of tones, each with one meaning everywhere.** The Desk
  has five: accent (selected, relevant), green (done, sent, easy), amber
  (waiting, caution), red (blocking, overdue, failed), neutral (everything
  else). If amber means "waiting" on one page it cannot mean "new" on another.
- **Always pair colour with a word, and usually an icon.** "2 days overdue"
  with a clock, in red. This is for colour-blind readers and also for anyone
  who doesn't want to memorise a legend.
- **Escalate quietly**: muted text, then a soft tinted chip (10 to 14% fill
  with coloured text), then a solid edge or fill only for what truly blocks.
  If everything is red, nothing is. A count going up is muted text, not red.
- **Labels are one consistent shape** (the Desk: 18px tall, 11px text, soft
  fill), so a glance down a list reads as a column of states.
- **Don't be scared of colour where it sorts things.** A page of options with
  no colour at all is as hard to scan as one with too much; tinted cards or
  chips for the few real categories help.
- **Follow the project's ruling.** Kimono has no semantic palette at all:
  state is a container tone, a word, or a change of form. Don't import a
  traffic-light set into a system that said no to one.
- Show that something is live with motion and words, not a hue of its own.

## 7. Look: colour, surfaces, and not looking generated

A person feels this part before they read a word, and it decides whether the
screen is restful to stay on. The aesthetic-usability effect is real in both
directions: a screen that looks careless is trusted less and tires faster,
however good its layout.

### Colours that agree

- **Give colour a budget: roughly 60 / 30 / 10.** Most of the screen is one
  quiet ground, about a third is a second neutral (panels, cards), and a
  tenth or less is the accent. When the accent covers a third of the screen
  it is no longer an accent and nothing can stand out against it.
- **One accent hue.** A second saturated hue needs a job (state, a category),
  not a mood. Beyond three hues in view, they start competing.
- **Big areas quiet, small areas strong.** Saturation goes down as area goes
  up. A full-chroma panel behind text is what "the colours are fighting" most
  often means.
- **Saturated colours don't touch.** Red on blue, red on green, bright text on
  a bright fill: the edge appears to vibrate. Put a neutral between them, or
  drop one to a tint.
- **Neutrals lean toward the accent.** Greys tinted a few degrees toward the
  brand hue sit with it; dead-neutral grey beside a warm accent looks like two
  different apps. Kimono's surfaces are all warm tints of its pink.
- **Sibling tones match in weight.** If green, amber and red chips are used
  side by side, give them the same lightness and strength so none shouts by
  accident; then red is louder only where you make it so.
- **Contrast is a floor, not a style.** Body text at least 4.5:1 against its
  ground, large text and control edges 3:1. Light grey text on white fails
  people long before it looks elegant.
- **Avoid pure black on pure white, and the reverse.** Near-black on off-white
  (and near-white on a dark grey) reads the same and glares less. In a dark
  theme, lift surfaces by getting lighter, not by adding borders, and soften
  the accent so it doesn't burn.
- **Let content's colour win.** Around photos, covers, charts and avatars the
  chrome stays neutral. Coloured chrome beside colourful content is a fight
  the content should not have to have.
- **The squint test.** Blur the screenshot or view it in greyscale. The
  hierarchy should survive: the primary action is still the strongest thing
  and the sections still read as sections. If it only works in colour, colour
  is doing a job that size, weight and space should be doing.

### Surfaces: fewer outlines

Every line drawn on a screen is something to look at. A page where each card,
row, chip, input and button has its own 1px outline has no hierarchy of
surfaces left; the author's word for it was "cheap".

- **Separate things in this order: space, then a step in tone, then a line,
  then a shadow.** Use the first one that works. Things that are close and
  alike already read as a group without a box around them (proximity,
  similarity, common region).
- **One method per level.** Cards separated by tone don't also get an outline;
  an outlined field doesn't also get a shadow. Fill plus border plus shadow on
  one element is three answers to one question.
- **Lines go between, not around.** A divider between rows; never a box inside
  a box inside a box.
- **Outlines are for things you type into**, and for focus. A visible focus
  ring is not optional, and it is the one outline that should be loud.
- **Shadows are for what floats** (menus, dialogs, popovers), soft and tinted
  toward the ground colour. A shadow under every card flattens the meaning of
  elevation.
- **Corners come from one scale**, and a shape inside another uses a smaller
  radius (roughly outer minus the padding) so the curves stay parallel.
- **One icon set, one stroke weight, one size per context.** No emoji standing
  in for icons. An icon beside every label is decoration; keep icons where
  they speed up recognition.
- **Gradients and blur are for authored art**, not for backgrounds, buttons
  and cards. Flat surfaces are calmer and age better.

### The generated look

People now recognise a default machine-made interface on sight, and it reads
as "nobody decided anything here", which costs trust. It is also usually
tiring, because the defaults are loud. The tells:

- a purple-to-blue or pink-to-orange gradient on the hero, buttons or headings,
  and gradient-filled text;
- glass panels: blur, translucent white, a faint white outline, a glow;
- every block a rounded card with a border and a shadow, in an even grid of
  identical cards, each with an icon in a tinted circle, a bold title and two
  grey lines;
- emoji as bullets, icons or section markers; sparkles for anything "smart";
- a pill badge above the headline, a centred hero, two buttons side by side;
- the stock typeface at stock sizes, everything centred, everything the same
  weight;
- coloured left borders on callouts, neon on near-black, decorative dots,
  grids and blobs in the background;
- filler: counters nobody needs ("12 items"), vague subtitles, three stats in
  a row because there was room for three;
- uniform hover lifts and fade-ins on everything.

Any one of these can be right in the right place. Several together is the
look. The cure is not a different decoration; it is decisions:

- Use the project's own system, and only it. Its type, its colours, its parts.
- Lay out from the content: unequal things get unequal space. If one item
  matters most it is bigger, not the first of six identical cards.
- Remove before adding. Take out every border, shadow, icon, badge and
  gradient, then put back only what the screen stops working without.
- Spend the personality in one place. One distinctive, well-made thing (an
  object drawn properly, a signature control) with quiet around it. The author
  on a film strip over a blurred wash: "looks AI, no personality"; on a neon
  marquee: "trying too hard"; on a plain 3D book beside ordinary type: "it
  does its purpose exactly".
- Real words and real data in every screenshot. Placeholder copy hides
  whether the design works.

## 8. Consistency: shared components

This is as much a part of calm as layout. Each hand-made variant is a small
puzzle the person has to solve again, and the author's sharpest notes are about
it: "if it's rounded then everything is rounded", "so many components and
random code everywhere, not consistent headers", "why do I always find
scrollbars that aren't ours".

- **Use the library's component before drawing anything.** On a Material 3
  Expressive app that means its sheets, menus, segmented controls, loading
  indicator, shapes and motion scheme, wrapped once in the house style and
  used through the wrapper. The library has already solved spacing, states,
  focus, touch size and motion in a way that agrees with itself.
- **One part per job, across pages and platforms.** One page header, one
  section header, one face, one share sheet, one people search, one empty
  state, one toast, one search field. When you find a second hand-made
  version, replace it with the shared one in the same change; when the shared
  one is missing, make it and move the existing uses onto it.
- **Make the right thing the default.** Kimono's scrollbar became global CSS
  "with nothing to opt into" after opt-in classes kept being forgotten.
- **One scale each** for spacing (4, 8, 12, 16, 24, 32, 48, 64), corner
  radius, and control height. Nothing between the steps.
- **Same position for the same control** on every page: back in one corner,
  the primary action in one place, search in the header.
- **Same word for the same thing** everywhere ("See all", never sometimes
  "Show all").
- A shared part does one job. When Kimono's face component grew a status ring
  it was split back out, so a face is only a face.

## 9. Visual balance

Balance is what makes a screen feel finished rather than assembled, and an
unbalanced screen keeps pulling the eye to the lopsided part.

- **Uniform gaps.** Siblings have equal space between them; space inside a
  group is smaller than space between groups. Take every value from the scale.
- **No dead areas.** A large blank region beside a small cluster reads as
  broken. Bring content toward its heading, size the content up, or centre the
  group; don't fill the hole with decoration.
- **Cap and centre.** Content stops growing at a readable width and sits in
  the middle of a wide window, not pinned to the left edge of a monitor. Size
  from the space given, not from fractions of the window.
- **Equal parts for equal things.** Bar slots share their half evenly; a
  control in a row is as tall as the field beside it.
- **Align to few edges.** Text starts on the same left edge down a page.
- **Protect the reading area.** When width runs out, fold the side panels
  first (the Desk folds the inspector, then the list, before the thread goes
  under 440px).
- **Spacing is not free on a phone.** Bottom bars and composers sit tight to
  the home indicator rather than stacking the full inset beneath them.
- **Weight needs a counterweight.** One heavy element (a cover, a chart, the
  primary button) is balanced by space or by a quiet group, not by a second
  heavy element.

## 10. Predictability

- **Nothing moves under the cursor.** Rows don't reshuffle while you work; a
  status change lands at once and stays where it is.
- **Changes happen on purpose.** No slider that moves by accident, no gesture
  that does something large.
- **Undo for routine actions, confirm only for what can't be undone**, and say
  what goes with it. The Desk holds a sent reply for five seconds with Cancel.
- **Warn, don't block.** Say what's off and let the person decide ("Send
  anyway"). A disabled control says why, beside it.
- **Remember the person's layout**: panel sizes, folds, sort order, the last
  place they were.
- **Show the shortcut on the control**, use modifier keys where someone might
  be typing, and let Escape close one layer at a time.
- **Loading keeps the shape.** Skeletons in place of a blank screen; old
  results stay, faded, until new ones arrive; a spinner only for real waiting,
  and never left spinning.
- **Motion has a cause** (a press, a navigation, a real state change), happens
  once, and respects reduced motion.
- **Every place has an address**; Back and reload keep you where you were.
- **Empty and error states** use plain words and offer one next step ("Nothing
  matches" with Clear filters; "Not sent. Your reply is still there.").

## 11. Words

- As few as do the job. Labels, fields, actions. Cut helper lines and "how it
  works" notes; if people still misread something, add one sentence next to it.
- Say what the person sees or does, not what the system is called internally.
- Literal over clever. "Welcome back", not a metaphor someone has to decode.
- Buttons say what happens. Toggles say what is true when on.

## 12. On a phone

Everything above applies harder, because there is less room and one thumb.

- Native components and native navigation: a bottom bar on a phone, a rail
  from tablet width up, chosen by width, not by device name.
- The whole control is the target, at least 44 to 48px, and a press lands on
  what is under the finger.
- The keyboard never slides the whole screen. The field and its button stay
  just above it; it leaves on its own key, a tap on empty space, or a drag.
- Sheets for sub-tasks; press-and-hold or `⋮` for a row's rare actions.
- One screen, one job. If it is "trying to cram too many things into one UI",
  move the secondary list into a drawer.
- Text that was readable on a desk needs checking at arm's length.

## Checks before calling it done

Run these on the rendered screen, at a laptop size (about 1280×720) and a
phone size (about 390×844). `scripts/audit.js` answers the countable ones.

- What already worked is still there, and nothing was changed that wasn't
  part of a problem. Anything that looked deliberate was kept or asked about.
- Whether the page scrolls was decided on purpose. On a working screen,
  nothing needed for the decision can scroll out of reach at either size; on a
  reading or browsing screen there is one scrollbar. No sideways scroll. No
  nested same-axis scrollers.
- You can say what to do next within a couple of seconds, and exactly one
  control in view is filled.
- Four to six font sizes, each with one job; the biggest is clearly bigger
  than the smallest; nothing under 12px.
- Every coloured label also has a word, and each tone means one thing.
- One accent, used on a tenth of the screen or less; no two saturated colours
  touching; text contrast at least 4.5:1; the hierarchy survives greyscale.
- Nothing has a border, a fill and a shadow at once; no boxes inside boxes;
  shadows only on things that float.
- None of the generated-look tells is present without a reason you can state.
- Every button, header, face, sheet, menu and scrollbar is the shared one. One
  radius scale; spacing on the scale.
- Gaps between siblings are equal; no large dead area; content capped and
  centred on a wide window.
- Nothing needed for the main task is more than one step away, and nothing
  rare is taking space on the page.
- Every visible object responds to the obvious gesture: click to open or
  edit, hover for its actions, drag where moving makes sense, click empty
  space to add, type to search. No "+" or "Edit" button is doing a job the
  object could do itself. Each hover action is also reachable by menu, key
  and touch, and each direct action can be undone.
- Loading, empty and error states exist and keep the layout's shape.
- Keyboard: focus is visible, Escape closes one layer, shortcuts are shown.

Then show the result: a before and after screenshot, and one line per change
saying what a person now finds easier.

## References

- `references/reference-apps.md`: the queue, the list-and-detail pages, the
  Desk and Kimono in detail, with their real numbers. Read it when building a
  queue, a list-and-detail page, a label system or a phone bar, or when you
  need a concrete value to start from.
- `references/author-notes.md`: the author's own corrections while building,
  grouped by theme. Read it when two rules pull against each other, to see
  which way they leaned.
- `references/principles.md`: the common principles this rests on (Gestalt
  grouping, Hick, Fitts, Miller, Jakob, Nielsen's heuristics, contrast and
  colour rules), each with what it means in practice and where it is applied.
  Read it when a case isn't covered here, or to explain a change to someone.
- `scripts/audit.js`: the countable checks for a rendered web page.
