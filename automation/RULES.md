# Daily question refresh: rules

This is the spec for the daily 4am refresh of the ROUNDS array in `index.html`.
It describes how the board is built. The checks in `validate.js` enforce most of it.

## Structure (fixed, do not change)

5 rounds, 5 topics per round, 5 questions per topic (10/20/30/40/50 points), 125 questions total.
Each question is `{ q, a, e }`: question, answer, explanation shown after the reveal. No `img` field.
No topic repeats within a round. 10 topics, all India-focused. Topics per round (columns, in this order):

- Round 1: Guess the Actor, Sports Trivia, Origins of English Words, Tech Trivia, Trade Trivia
- Round 2: Guess the Movie, Guess the Singer, Cricket Records, Who is X, Cars & Racing
- Round 3: Guess the Actor, Guess the Movie, Sports Trivia, Tech Trivia, Cars & Racing
- Round 4: Guess the Singer, Cricket Records, Origins of English Words, Who is X, Trade Trivia
- Round 5: Guess the Actor, Guess the Movie, Cricket Records, Who is X, Tech Trivia

Guess the Actor, Guess the Movie, Cricket Records, Who is X and Tech Trivia appear in three rounds. The other five appear in two.
The refresh replaces questions only. Keep these topics and this schedule. Do not edit the team setup or rules screens.

## Rules for every question

1. The answer must be a real, well-known person, thing or concept that people recognise once revealed. The route to it can be hard.
2. Never put an answer word or a giveaway hint in the question text. No category hints either (do not write "which Indian paint company" for a tagline question).
3. No duplicate answers anywhere on the board, and none used on any of the last 5 boards (`history.json`). Anything older may be reused. A person must not be the answer in two different topics.
4. Explanations add one useful fact, shown after the reveal. Never leave a placeholder.
5. Accuracy first. Prefer stable, well-documented facts. Avoid shaky recent records and "still the record" claims that can go stale. If unsure, pick a different fact.
6. No em dashes anywhere in content or code. Use a hyphen or rewrite the sentence.
7. Song lyrics must never be quoted, in any language. Guess the Singer uses facts about careers, lives and awards only.

## Difficulty

Keep the same difficulty as the existing board. Clues are indirect and need real knowledge or a connection of two facts, and the answer is still a name people know. Points rise from easy (10) to hard (50) within each topic. Mix the eras and regions, and do not lean only on north India. The players are a new group, so classic facts older than the last 5 boards are welcome.

## Per-topic format

- Guess the Actor: Indian actors, identified through a lesser-known but true fact about their life before or outside films.
- Guess the Movie: a short famous Indian film dialogue (one line) written as `Which film features the dialogue "..."?`. The line must not contain the film's title words. Give the speaker and context only in the explanation. Never use song lyrics.
- Guess the Singer: Indian singers, identified through facts. Never lyrics.
- Sports Trivia: Indian athletes and moments outside cricket (athletics, hockey, chess, badminton, shooting, football and more).
- Cricket Records: Indian cricket records, men and women. Prefer records that cannot change ("first to"), and date any that could.
- Origins of English Words: English words borrowed from Hindi, Sanskrit, Tamil, Marathi and other Indian languages. Do not name the English word.
- Who is X: written as `X ... Who is X?` or `What is X?`, about an Indian person, company or product. Do not name X.
- Tech Trivia: Indian technology companies, founders, inventors and public digital systems.
- Cars & Racing: cars made or owned in India, Indian drivers, riders, teams and circuits.
- Trade Trivia: India's trade history and trade centres, ancient ports to modern export towns.

## Procedure

1. Read the current `ROUNDS` in `index.html` and `history.json` so nothing repeats.
2. Write 125 new questions following the rules above.
3. Replace only the `ROUNDS` block. Change the storage key in `index.html` (`quiz-dashboard-state-vNN`) by adding 1, so saved boards reset.
4. Run `node automation/validate.js`. Fix every reported problem and run it again until it prints OK.
5. Run `node automation/validate.js --record`, then commit and push to `main`.
6. If validation cannot be made to pass, restore `index.html` with `git checkout index.html`, push nothing, and stop.
