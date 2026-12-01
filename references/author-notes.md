# The author's notes

Corrections the author made while building Kimono, the Desk and other projects,
lightly trimmed and with typos fixed. Use them to calibrate: these are the
things that actually bothered a real person on a real screen. Where two rules in the
skill pull against each other, the way these lean decides.

## Density and hierarchy

- "It's way too much condensed info in the same colour that I find myself lost.
  If the typing bar could take more horizontal and we optimise vertical space
  this can be great."
- "In general this is super hard to use and just super dense."
- "Better spacing please, everything is so crammed."
- "Too many buttons and stuff going on."
- "It was too dense because there's no small text, if that makes sense." (Said
  after rejecting a fix that shrank the heading: the heading was meant to stay
  important and the supporting text to step down.)
- "Look at how optimised the Desk is, with everything being clickable
  intuitively. The UI is not too dense, unless you want it to be dense and know
  what you're doing."
- On a dashboard: "info should be mostly submenus: what's it doing right now,
  ok I can see this test, ok I can see this case." (Overview first, detail one
  step in, when the detail is a tree of runs and cases.)
- On a phone screen: "it's just trying to cram too many things in one UI" —
  the fix was a drawer for the secondary list.
- On a home screen: "it should not just be my apps, spam of random info, the
  rest of the apps. Make a proper split."
- Of someone else's site: "this UI is extremely overwhelming."

## Scrolling

- "We never want a scrollbar anywhere (on the page; inside cards that's fine)."
  Said about short monitors, where a page that fit a big screen overflowed.
- "Scrollbar should be inside the text bubble, not the whole tab."
- "The scrolling is extremely weirdly inconsistent, it is locked depending on
  where I scroll."
- "There shouldn't be a scrollbar here?" / "Why is there a scrollbar on the
  right" / "Fix this second scrollbar on mobile."
- "So why do I always find scrollbars that aren't Kimono?" — which led to the
  styled bar being applied globally rather than by opt-in.

## Colour

- "We can use colours though, don't be scared. Recent and Try don't seem like
  options, so the pills were nice, and the most asked could get more spacing
  with maybe coloured cards."
- "Can we make the colouring consistent."
- Don't turn something green to mean live; show live with motion and words.

## Consistency and shared components

- "Can we stop with this inconsistency: if it's rounded then everything is
  rounded."
- "Can we make this consistent? We have so many components and so much random
  code everywhere in the app, and not consistent headers, sometimes re-rendered
  stuff. The UI just has so much slop."
- "Use a consistent profile picture component that is shared between multiple
  apps."
- "The share menu should be the same as chats."
- "Reusing shared components is most definitely useful, for example Material 3
  Expressive. So it's not just loading and stuff, it's also visual balance and
  consistency."
- The website "feels super cheap" next to the phone app, which has "a great mix
  of personality and Material 3": keep the library's foundations, keep the
  house personality on top.

## Balance

- "Look how much blank space there is, it feels super unbalanced."
- "Can't we bring everything a bit higher, closer to the logo? It's unbalanced
  because there's too much space here."
- "The spacing here needs to be uniform."
- "Titles can also have different spacing. Just think a little."
- A three-item bottom bar with a large inset under it: "this ridiculous amount
  of spacing."
- "That search isn't the best: it's more central here, so it needs to be in the
  centre." (Placement follows importance.)
- "Zoom out the profiles, they're way too small."

## Placement and controls

- On the Desk's tag system, which began as a plus button and an edit button:
  it should be "just being able to click on it, and having hover actions plus
  search". And the general form: "for a calendar that means being able to drag
  and drop events, being able to click on an empty spot. Better thinking about
  how we build stuff."

- "All notes should not be a dropdown; the two sidebars should always show and
  the first one gets collapsed when you're on a note."
- "It's pointless to have keybinds like E if I'm typing already. When can they
  trigger? Don't we want mod keys?"
- "Files and Changes shouldn't show up unless it's that" (a developer panel on
  a chat for the whole household).
- An explainer card at the top of a page was rejected; one sentence beside the
  number it explains was accepted.
- A "where it shows" preview section: "totally unnecessary."
- "Can we add more markers in the thread, like marked as X by Y, and sent by
  who." (State changes should be visible where they happened.)

## Personality

- Pages that were "purely functional" were "lame and ugly": each app should
  feel like your space, with something tactile in it.
- A film strip on a blurred wash: "ugly, looks AI, no personality." A cinema
  marquee: "trying too hard to be different." What's right: "books being 3D is
  good, it does its purpose exactly." Draw the real object well, next to plain
  words; don't dress content in a costume.
- Buttons that were plain rounded rectangles "look super generic."
- "Hard to read" is said as often as "ugly": when contrast, depth or size make
  something unreadable, that comes before any styling.
