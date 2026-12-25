# Why it feels easy

[SKILL.md](SKILL.md) says what the page looks like. This file says why it works
that way. Use it when no rule covers your case, when two rules pull apart, or
when a note explains why such an interface feels smooth.

## The belief

Machine time is cheap, and a person's attention is not. So the page does the
sorting, the waiting and the remembering, and leaves the person the decisions.
It looks calm because of that. Calm is not the aim.

Smooth is not the same as fast. The measured page took 4 to 9 seconds to
reload. It still feels smooth, because every press is answered at once and
nobody loses their place.

## Six habits

Each one takes a job off the person.

### 1. It sorts the work

*The job: finding out what needs me.*

A person who comes back asks one thing first: what needs me? A list by time
answers another question, what happened last. A thread that waits has stopped,
so it makes no news and sinks.

- Group by who has to move next, with what waits for the person on top. A
  failed thread waits too: it will not move again by itself.
- The second line says what is needed, "Pick a date format", and not the
  state, "Waiting".
- **Check:** in a grey screenshot, the row that waits is still found first.

### 2. It keeps quiet, so that one mark is enough

*The job: telling signal from noise.*

Colour, movement, size and boxes all say "look at me". When everything says it,
nothing does.

- What goes well is grey. The person can do nothing about it now, and good news
  must not look like a request.
- Only what is at work moves. The start of a movement pulls the eye, so it
  should carry news.
- A tool for one row waits until that row is pointed at.
- **Check:** for each coloured or moving thing, say what it tells the reader.
  If you can't, take it out.

### 3. It answers the hand at once

*The job: wondering whether the press worked.*

Up to 0.1 seconds, a change feels like one's own doing. After a second the
train of thought breaks. With no answer at all, people press again.

- The pressed control changes at once, with no fade, whatever the work behind
  it takes.
- What is there already shows first, from the newest on. The rest fills in, in
  place.
- What is still loading has its final size.
- **Check:** in a mock that reacts, the pressed thing changes first and nothing
  below it jumps.

### 4. It keeps the place

*The job: finding the way back.*

After an interruption, the first step takes about twice as long as a normal
one. If a look around costs the place, people look around less.

- New text is added out of sight. The line being read stays still.
- A window leaves a strip of the page in sight. Closing it leads back to the
  same spot, for the keyboard too.
- Text that is not sent yet is never lost.
- **Check:** open and close. The scroll position and the focus are what they
  were.

### 5. It shows enough to trust, not everything

*The job: reading a log to know what happened.*

Nobody can check every step, and nobody hands work to one they can't check.

- A reply opens with its result. The steps fold away, one click from it.
- Progress is a sentence about this moment, never a percentage. Nobody can know
  that it is 62% done.
- A result hangs under the thread that made it and opens beside it.
- **Check:** read only the first line of everything. The story is there.

### 6. Every end has a way on

*The job: working out what to do next.*

Where a page stops without a next step, people give up or start again.

- A closed thread opens again when someone writes in it. When closing costs
  nothing, people close things, and the list stays short.
- An empty page says how to begin. An error says which step failed and what can
  be done.
- What can be undone comes first. What can't says so beside the button, before
  the press.
- **Check:** each empty, failed or finished state in the mock shows one thing to
  do.

## When two rules pull apart

1. What waits for the person is seen. Quiet comes after that.
2. The line being read stays still. The newest text comes after that.
3. An answer comes at once. A complete one comes after that.
4. The words are clear. Fewer words come after that.

## Do not copy these

The page breaks its own habits in a few places. Draw the better version.

| On the page | Better |
|---|---|
| "Ready for review" above "Waiting on you", in an older screenshot and in the public docs | Waiting first |
| The shelf of files above every group | Below the groups, or folded |
| A finished report that ends in a question, filed under "Idle"; seen once | Under "Waiting on you", with the question in its second line |
| Nothing to see for seconds after a reload | The last known list at once, marked as updating |
| After going back, the keyboard on the page title | On the row it came from |
| Two reply boxes that look alike | The receiver's name in sight while someone types |

## How sure

- **Said in public:** splitting and merging the work is taken off the person
  (habit 1), no notification while the project is in view (2), final sizes while
  loading (3), a summary that opens into the full account (5).
- **Measured** on the live page on 2026-12-25, in a background window, with few
  repeats: a press shows in 16 to 72ms, a thread opens in 0.3 to 0.8s, nothing
  jumps while it loads, and new text does not move the line being read.
- **Inferred:** every other reason, and the order when two rules pull apart.
  Nobody at Anthropic has confirmed them. A note that uses one says that it is a
  reading, not a fact.

Not tested: errors, a lost connection, a phone, real people.

Sources: [Projects, redesigned](https://claude.com/blog/projects-redesigned),
[Projects documentation](https://code.claude.com/docs/en/claude-projects),
[design guidelines for apps inside Claude](https://claude.com/docs/connectors/building/mcp-apps/design-guidelines),
[an interview with one of Claude's designers](https://fastcompany.com/91424728/anthropic-openai-sam-altman-claude-joel-lewenstein-chatgpt),
[three limits for a wait](https://www.nngroup.com/articles/website-response-times/),
[picking up a task after an interruption](https://escholarship.org/content/qt18b4r661/qt18b4r661.pdf),
[movement and attention](https://pubmed.ncbi.nlm.nih.gov/12930472/).
