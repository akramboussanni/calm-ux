# The reference apps

Two apps the author considers right, described by what they do and the numbers
they use. Take the structure; take a number only as a starting point for a
project that has none of its own.

Contents: the Ticket Queue · the long-page version (the bad example) · Groups · the Desk ticket view · the Desk's
labels, type and spacing · Kimono's scrolling and caps · Kimono's navigation ·
Kimono's shared parts · Kimono on the phone · decisions worth knowing

## The Ticket Queue (one item at a time)

The page never scrolls. From top to bottom:

- **Header** (56px): Themes button, "Theme · 4 of 31 · 12 drafts ready" over a
  segmented progress bar, an order toggle, two filters, a streak, "Next: theme
  →", Inspector, Open in Desk. Every control shows its key.
- **Previous bar** (30px): "Previous · ref and title".
- **The ticket**, in resizable panels whose sizes are remembered per person:
  thread on the left (480px default), the drafted answer in the middle, an
  optional inspector on the right (320px).
  - Thread head: title at 18/600, then one meta line (ref, theme, customer,
    tier, channel, status, "waiting 3h" in amber, owner, up to three tags).
  - The draft is unboxed, 17px on 1.7, 72ch wide, and edits in place: a faint
    outline on hover, an accent ring while editing.
  - Under it: "Why" clamped to three lines, a "Before you send" warning list,
    then one row of actions: **Send** (the only filled button), Ask, Skip.
- **Next bar** (40px): a peek at the next ticket. It and the down arrow turn
  accent only when the next step leaves the current theme, and name the theme.
- **Rail** (56px, right): up, "4 of 31" written vertically, down.

Only the thread and the answer scroll. The thread opens at its latest message.
Keys: j/k or arrows to move, G for the grid (a zoom-out of every ticket as
tiles), I for the inspector, E to edit, Escape closes grid then inspector.
Sending advances by itself. The mouse wheel only scrolls; an earlier version
that changed tickets on wheel was removed.

Hidden until asked for: the inspector, the assistant chat (a popover), the grid.
Kept out entirely: tickets waiting on the customer, tickets being investigated.

## The long-page version (what not to build)

An earlier page did the queue's job as one long page. `../assets/example-bad.png`
is a made-up page with the same faults, and `../assets/example-good.png` the
same job as a queue.

What was on screen before the first customer question: a breadcrumb in tiny
uppercase, the page title and two outlined buttons; a strip of system statuses
that scrolled sideways with its own scrollbar; a card holding tabs, four
labelled dropdowns, a search field with four more dropdowns, "More filters", a
three-way "Group by" and a count line; a group header with two more buttons,
one filled and reading "Send 0 ready replies"; then the item's own header with
three boxed uppercase labels and an ×.

Then, two thirds of the way down a 900px window, the customer's question; the
answer was below the fold, with more items under it on the same page. A blind
critic shown only a screenshot guessed the purpose roughly, could not say what
to do first, and looked at the heading, the top-right buttons and the one blue
button before any content.

What went wrong, in the skill's terms: the wrong shape (a long page of every
item for work done one item at a time); system status and bulk actions given
the best position; ten filters always open; four buttons of similar weight and
a filled one that does nothing; one type size doing most jobs, with meaning
pushed into boxed capitals; frames inside frames; the thing you came for
scrolled away from the controls that act on it.

## Groups (one page per thing)

Issues that many tickets share.

- **List**, sorted into folding stages (most urgent, fix shipped, unconfirmed,
  open, nothing open, not an issue). The last is folded by default.
- **Row**: title, a flag chip, "N to tell", the linked-issue badge, at most two
  tags; on the right the open count in bold, then "open · N all time".
- **Detail**, one column beside the list: the title as an inline input; The
  problem (click to edit); Fixed and Not-an-issue toggles whose hints end
  "nothing is sent by itself"; tags; the linked issue; then every ticket with
  small icon actions.
- **One primary button**, whose label follows the state: "Tell 3 customers"
  once a fix exists, "Reply to all" otherwise. It opens a side panel next to
  the detail, so the tickets stay in view while writing.

Secondary surfaces, and the only things they're used for: a menu for Sort; a
dialog for New group; a popover for "Leave out…" (it asks for a reason); a
`details` per row for the exact text that was sent. Native confirms only for
delete, unlink, and sending to many.

## The Desk ticket view

Three regions: list, thread, inspector. Until a ticket is opened the list has
the whole page. When the thread would go under 440px the inspector folds, then
the list, and they return only if the app was the one that folded them. The
sidebar folds to its icon rail while a ticket is open.

A run of bot notes collapses to one line: "Automation · title · title +N".
Replies from teammates are never folded into it.

The action bar holds Reply and Note as quiet buttons; status changes are under
More. The only filled button is "Send to {customer}" inside the composer. Open
to-dos warn before a send and never block it. "Won't do" is in the row's ⋯.

After Send: a toast "Sent to Dana ✓ · Cancel (5s)", then "verified". If
cancelled: "Not sent: cancelled. Your reply is still there."

Sidebar: 232px, collapsing to 52px. About ten links before the footer, in
labelled groups. Per-tag links and view variants were moved off it, into tabs
and a segmented control on the page they belong to.

Loading is skeleton rows. Empty states are a mascot with a mood, a title and
one line, and one button when there is something to do ("Clear filters").

## The Desk's labels, type and spacing

Five tones:

| Tone | Means |
|---|---|
| accent (indigo) | selected, relevant, the thing you're on |
| success (green) | done, sent, told, fix shipped, easy |
| warning (amber) | waiting, due soon, needs an engineer, before you send |
| danger (red) | blocking, overdue, failed, needs approval |
| neutral | everything else, including minor severities |

A badge is 18px tall, 6px radius, 11px/500 text, a 10 to 14% fill of its tone
with the text in the tone. A tag is a 20px pill; a chip is a 24px pill. A due
date is plain text until it is urgent, then a pill. A blocking card gets a 3px
red left edge. Severities carry an icon and a hover description as well as a
colour.

Type: Inter 13 on 1.45 as the base; 11 for refs, times and badges; 12 for meta
and section heads; 13/500 for row titles; 15/600 for page titles; 18/600 for
the ticket title; 24 and 28 for a grid title and dashboard numbers; 17/1.7 for
the draft. Weights 500 and 600 only.

Space: 4, 8, 12, 16, 20, 24, 32, 40, 48. Hairlines, not shadows. Controls 28
and 24px tall. A ticket row is four lines: who and time, title, a two-line
preview, a meta row. Reading widths 760 and 880px; chat bubbles at most
min(78%, 680px); dialogs 480px; popovers 280px.

This is a dense tool for people who use it all day, and it stays readable
because of the ladder and the caps, not because it is sparse.

## Kimono's scrolling and caps

Kimono scrolls where you are browsing one stream (a shelf, a library, Home)
and holds still where you are doing something that needs several things in
view at once. Its browsing pages scroll under one house-styled scrollbar
applied globally. What it avoids is a page that is long because nothing was
decided, and a working screen where the controls and their subject scroll
apart.

- Screens that are tools are fixed to the viewport with panes that scroll
  inside: the AI workspace (`height: calc(100vh - 120px); overflow: clip`),
  prayer times, the music player (which also stops the page behind it).
- The navigation rail is the height of the window: Home fixed at the top, You
  at the foot, and only the apps between them scroll, with no bar and a fade.
- Long rows are a shared `Carousel`: snaps per item, no bar, arrows only at an
  end with more, no arrows on touch.
- On the phone, a grid of recents is a pager of two rows, with the next page
  peeking and dots only past one page.
- Sheets are capped at the viewport and scroll inside.
- Caps in use: Home shows 4 activity items and 3 lines per glance; Music a
  chart of 10, 5 top songs with "more", 6 per genre; Books 6 in progress;
  people search 8; a "hand" of recents 8.
- Clamps: 1 to 2 lines on tiles, 2 on rail labels and card titles, 3 on notes.
- Every section starts with the same header: a name, a quiet count, "See all".

## Kimono's navigation

- Phone: a bottom bar with the app's rooms either side of a centre button that
  opens every app. Two rooms is typical, three the most. Each side's rooms
  share their half evenly. Search is not in the bar; it is in each app's Home
  header.
- Tablet and up (600dp): one rail for every app; inside an app it is icons
  only, with names on hover or press.
- Web: a rail of Home, your apps, You; ⌘K for everything. On narrow screens
  the rail becomes a bottom bar.
- Every place has a real address, and Back, Forward and reload keep it.

## Kimono's shared parts

One of each, used by every app: PageHeader, BackButton, SectionHeader, Carousel,
Toast, SearchField, EmptyState, Portrait (every face), FriendFace (a face plus
what they're on), ShareSheet, PeopleSearch, and the button (239 call sites on
the web, 173 on the phone). Several were introduced by a commit that also moved
every existing hand-made version onto the new part, app by app.

Type: a serif for names (page 40, section 22, large title 21), a rounded sans
for everything read or pressed (16 body, 14 secondary, 13/12/11 bold labels).

Spacing 4, 8, 12, 16, 24, 32, 48, 64. Radii 4, 8, 12, 16, 28, full. Controls
48px, or 40 padded to a 48 hit area. Depth is a step in surface tone: no
borders around containers, a divider only between rows, a shadow only on
things that float.

## Kimono on the phone

Built on Material 3 Expressive (`MaterialExpressiveTheme` with the expressive
motion scheme, the loading indicator, the shape library) with thin house
wrappers: a sheet, a dialog, a menu, a top bar, a group, a button, a face.
Screens use the wrappers, never the raw component and never a hand-drawn one.

- Keyboard: nothing slides the whole window; what you're typing and its button
  stay just above the keys; it leaves on its own key, a tap on empty space, or
  a drag of the list.
- Bottom chrome reaches into the home-indicator area, leaving about 14pt,
  rather than stacking the whole inset under a 64dp bar.
- A row's rare actions are on press-and-hold; the one that can't be undone is
  tinted.
- Layout switches on width class, and content is capped (a 620dp column in the
  middle of a tablet), never stretched.

## Decisions worth knowing

Each of these replaced something that looked reasonable.

- A "Required" switch became a "Minimum version" dropdown that shows which
  version is the minimum: the control states the fact instead of hiding it.
- A slider that set your place was replaced by an explicit Update, because the
  slider moved by accident.
- An × on a tile became a ⋮ menu, and removal asks first and says what goes
  with it.
- A settings dialog became a page of its own.
- Big cards with a lone poster each became one grouped list with a row per
  friend.
- A separate "Now playing" deck was removed; the bar already did the job.
- Two lists of actions became one; a mode picker was removed because the
  assistant could work out the mode.
- Profile widgets stopped dimming to mean "problem" and warn in words instead.
- A count that rises is shown in muted text, not red.
- Ornament that did no structural work (bands, plaques, themed scenes around
  content) was cut. A real object drawn well beside plain words stayed.
