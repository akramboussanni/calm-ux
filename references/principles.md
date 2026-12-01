# The common principles underneath

None of the skill's rules are private taste. Each rests on a principle that
designers have relied on for decades. Use this file when a case isn't covered
by the skill, or to explain a change in terms someone can look up.

Contents: perception (Gestalt) · attention and choice · memory · movement and
targets · expectation · visual design · colour · Nielsen's ten heuristics ·
accessibility floor

## Perception: how people group what they see (Gestalt)

| Principle | What it says | In practice |
|---|---|---|
| Proximity | Things close together are seen as one group | Space inside a group is smaller than space between groups. Most boxes can be replaced by a gap. |
| Similarity | Things that look alike are assumed to do alike | Every button of one kind looks the same; a different look means a different job. This is why inconsistency is a UX bug, not a polish item. |
| Common region | Things on a shared background belong together | One tonal container per group. Don't also outline it. |
| Continuity and alignment | The eye follows lines and edges | Few, strong alignment edges. Ragged starts read as disorder. |
| Figure and ground | People separate a subject from a background | One ground, content on it, floating things clearly above. If everything is a card, nothing is the figure. |
| Closure | The mind completes an implied shape | A row of items implies its own container; a carousel item cut off at the edge implies more. |
| Common fate | Things that move together are grouped | Animate related things as one; never animate unrelated things at once. |
| Prägnanz (simplicity) | People read the simplest form available | Fewer shapes, fewer angles, fewer variants. |

## Attention and choice

| Principle | What it says | In practice |
|---|---|---|
| Visual hierarchy | Size, weight, contrast and position decide reading order | Decide the order on purpose: one first thing, a few second things, the rest quiet. |
| Von Restorff (isolation) | The thing that differs is the thing remembered | Exactly one filled primary action; one accent. Each extra "special" thing halves the effect. |
| Hick's law | Time to decide grows with the number and complexity of choices | Fewer options visible at once; a recommended default; rare actions in a menu. |
| Selective attention and banner blindness | People tune out what looks like chrome or ads | Status strips, banners and tips at the top of a page get ignored, then resented. Put a message beside the thing it concerns. |
| Signal to noise | Every element either carries information or competes with what does | Remove a border, icon, label or colour unless the screen works worse without it. |
| Progressive disclosure | Show what's needed now; reveal the rest on request | Folds, "See all", details one step in. The first view is the common case. |
| Tesler's law | Complexity can't be removed, only moved | Move it into the system (defaults, inference) rather than onto the person. A mode picker the app could have worked out is complexity handed back. |
| Goal gradient and Zeigarnik | People speed up near a visible end, and unfinished tasks nag | Show progress ("4 of 31", a progress bar). Let a task be finished or parked on purpose. |

## Memory

| Principle | What it says | In practice |
|---|---|---|
| Miller, and chunking | Working memory holds only a few items | Group into chunks of about three to five. Cap lists. Don't make anyone remember something across a navigation. |
| Recognition over recall | Recognising is far easier than remembering | Show the options, the current state and the shortcut on the control. Don't rely on a legend. |
| Serial position | First and last items are remembered best | Most important at the start, the action at the end, the least important in the middle. |
| Cognitive load | Effort spent on the interface is taken from the task | Every extraneous thing (decoration, jargon, inconsistency) is a tax. This is the general form of most rules in the skill. |

## Movement and targets

| Principle | What it says | In practice |
|---|---|---|
| Direct manipulation | People understand acting on a visible object far more readily than issuing a command about it | Click the thing to edit it, drag it to move it, click empty space to make one. Continuous feedback, and easy undo. Buttons are for actions with no object. |
| Fitts's law | Time to hit a target depends on its size and distance | Big targets (44 to 48px), the whole row pressable, related actions near what they act on, edges and corners for frequent things. |
| Doherty threshold | Under about 400ms a response feels immediate | Respond to the press at once, even if the work continues: optimistic updates, skeletons. |
| Motion with purpose | Movement draws the eye whether or not it should | Animate only cause and effect. Nothing loops. Honour reduced-motion. |

## Expectation

| Principle | What it says | In practice |
|---|---|---|
| Jakob's law | People spend most of their time in other apps and expect yours to work the same | Use the platform's and the library's conventions (Material 3, the OS). Novelty goes in one signature place, not in how a menu works. |
| Consistency (internal) | The same thing should look and behave the same everywhere | Shared components, one word per concept, one position per control. |
| Affordance and signifiers | A thing should look like what it does | Buttons look pressable, text doesn't; links are distinguishable; disabled looks disabled and says why. |
| Mapping | Controls should sit with, and resemble, what they change | A setting lives inside the object it affects. |
| Feedback | Every action gets a visible response | Pressed state, result, and a way to undo. |
| Postel's law | Be liberal in what you accept, strict in what you produce | Forgive input formats; never punish a near-miss. |
| Peak-end rule | An experience is judged by its best or worst moment and its end | Make the finish good (a clear "done", the next item ready) and remove the one worst moment before polishing the rest. |

## Visual design

| Principle | What it says | In practice |
|---|---|---|
| Contrast, repetition, alignment, proximity | The four basics of layout | Make different things clearly different, repeat styles for like things, align everything to something, group by distance. |
| Aesthetic-usability effect | People find better-looking interfaces easier to use and forgive them more | Looks are not separate from UX. A careless-looking screen is trusted less. |
| Whitespace | Empty space is what makes grouping and emphasis possible | Space is a tool, not waste; but uneven or stranded space reads as a mistake. |
| Balance | Visual weight should be distributed, symmetrically or not | A heavy element needs a counterweight of space or mass. |
| Scale and rhythm | Sizes and gaps from a consistent scale feel related | One type scale, one spacing scale, one radius scale. |
| Occam's razor | Of two designs that work, the simpler is better | Before adding an element to solve a problem, try removing one. |
| Form follows function | Appearance comes from purpose | An object drawn because it is the content is good; a costume around content is not. |

## Colour

| Principle | What it says | In practice |
|---|---|---|
| 60 / 30 / 10 | A dominant, a secondary and an accent in roughly those shares | Ground, panels, accent. The accent stays small. |
| Limited palette | Few hues, many tints | One accent hue plus neutrals; state colours only where state exists. |
| Simultaneous contrast and vibration | Adjacent saturated colours change and fight each other | Never put two saturated colours edge to edge or one as text on the other. |
| Saturation by area | Strong colour tires in large areas | Large surfaces low in chroma; small marks can be strong. |
| Tinted neutrals | Greys with a little of the accent's hue harmonise with it | No dead grey beside a warm accent. |
| Even lightness across a set | Colours of matching lightness read as equals | Sibling chips and categories share lightness and strength. |
| Colour is redundant, never sole | About one in twelve men has a colour-vision difference | Always a word, icon or shape as well. |
| Greyscale test | Hierarchy should not depend on hue | Check the screenshot desaturated. |

## Nielsen's ten usability heuristics

A checklist worth running on any working screen.

1. **Visibility of system status.** The person can always see what is happening
   and where they are.
2. **Match with the real world.** The person's words, not the system's.
3. **User control and freedom.** Undo, cancel, a clear way back.
4. **Consistency and standards.** Same things look and act the same; follow the
   platform.
5. **Error prevention.** Make the wrong thing hard to do by accident.
6. **Recognition rather than recall.** Show, don't make them remember.
7. **Flexibility and efficiency.** Shortcuts for the practised, without getting
   in a newcomer's way.
8. **Aesthetic and minimalist design.** Nothing that isn't needed; every extra
   element competes with the needed ones.
9. **Help people recover from errors.** Plain words, the cause, the next step.
10. **Help where it's needed.** A sentence beside the thing, not a manual.

## Accessibility floor (WCAG, in short)

- Text contrast 4.5:1; large text and the edges of controls 3:1.
- Targets at least 24px, 44 to 48px for touch.
- Visible keyboard focus, logical focus order, everything reachable by keys.
- No meaning by colour alone.
- Text can be enlarged to 200% without loss; nothing below about 12px.
- Reduced-motion and higher-contrast preferences honoured.
- Nothing flashes; nothing times out without warning.

The items in the skill's first table (predictability, low sensory load, one
clear next step, nothing to hold in memory) go beyond this floor. W3C's
guidance on cognitive accessibility ("Making Content Usable") says the same
things in more detail.
