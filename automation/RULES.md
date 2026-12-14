# Daily question refresh: rules

This is the spec for the daily 4am refresh of the ROUNDS array in `index.html`.
It describes how the board is built. The checks in `validate.js` enforce most of it.

## Structure (fixed, do not change)

5 rounds, 5 topics per round, 5 questions per topic (10/20/30/40/50 points), 125 questions total.
Each question is `{ q, a, e }`: question, answer, explanation shown after the reveal. No `img` field.
No topic repeats within a round. Topics per round (columns, in this order):

- Round 1: Origins of English Words, Bollywood Theme, Indian Sports, Guess the Actor, Guess the Brand
- Round 2: Indian History, Women of India, F.R.I.E.N.D.S, Guess the Sportsman, Game of Thrones
- Round 3: Origins of English Words, Indian Brands, Indian Sports, F.R.I.E.N.D.S, Guess the Singer
- Round 4: Bollywood Theme, Who is X, Game of Thrones, Guess the Actor, Guess the Sportsman
- Round 5: Indian History, Women of India, Cars & Racing, Guess the Brand, Guess the Singer

The refresh replaces questions only. Keep these topics and this schedule.

## Rules for every question

1. The answer must be a real, well-known person, thing or concept that people recognise once revealed. The route to it can be hard.
2. Never put an answer word or a giveaway hint in the question text. No category hints either (do not write "which Indian paint company" for a tagline question).
3. No duplicate answers anywhere on the board, and none that appeared in the last 14 days (`history.json`).
4. Explanations add one useful fact, shown after the reveal. Never leave a placeholder.
5. Accuracy first. Prefer stable, well-documented facts. Avoid shaky recent records and superlatives. If unsure, pick a different fact.
6. No em dashes anywhere in content or code. Use a hyphen or rewrite the sentence.
7. Song lyrics must never be quoted, in any language. Guess the Singer uses detailed paraphrase of a song's content only.

## Difficulty

Keep the same difficulty as the existing board. Clues are indirect and need real knowledge or a connection of two facts, and the answer is still a name people know. Points rise from easy (10) to hard (50) within each topic.

## Per-category format

- Origins of English Words: describe the foreign word's meaning and route into English, without naming the English word.
- Bollywood Theme: describe a film's premise and a distinctive detail, without naming the film.
- Indian Sports: a lesser-known fact about a well-known Indian athlete or sports moment.
- Guess the Actor: Bollywood actors, identified by a lesser-known but interesting fact.
- Guess the Brand: taglines only, written as `Which brand's tagline is '...'?` with no industry hint. Do not use taglines that contain the brand name.
- Indian History: a distinctive fact about a recognisable person, battle or place.
- Women of India: famous women, with a lesser-known fact as the clue.
- F.R.I.E.N.D.S: hard cast, production and episode trivia. Not "guess the character".
- Guess the Sportsman: global athletes identified by records.
- Game of Thrones: plot and character facts. Describe, do not name, the character.
- Indian Brands: origin stories and brand history, no category giveaways.
- Guess the Singer: paraphrase of a song's lyrics and context, English and Bollywood. Never quote lyrics.
- Who is X: origin stories of products and companies, with a surprising fact.
- Cars & Racing: car brands, F1 and motorsport history.

## Procedure

1. Read the current `ROUNDS` in `index.html` and `history.json` so nothing repeats.
2. Write 125 new questions following the rules above.
3. Replace only the `ROUNDS` block. Change the storage key in `index.html` (`quiz-dashboard-state-vNN`) by adding 1, so saved boards reset.
4. Run `node automation/validate.js`. Fix every reported problem and run it again until it prints OK.
5. Run `node automation/validate.js --record`, then commit and push to `main`.
6. If validation cannot be made to pass, restore `index.html` with `git checkout index.html`, push nothing, and stop.
