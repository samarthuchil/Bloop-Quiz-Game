# Daily question refresh: rules

This is the spec for the daily 4am refresh of the ROUNDS array in `index.html`.
It describes how the board is built. The checks in `validate.js` enforce most of it.

## Structure (fixed, do not change)

5 rounds, 5 topics per round, 5 questions per topic (10/20/30/40/50 points), 125 questions total.
Each question is `{ q, a, e }`: question, answer, explanation shown after the reveal. No `img` field.
No topic repeats within a round. 13 topics, all India-focused. Topics per round (columns, in this order):

- Round 1: Indian History, Bollywood Trivia, Guess the Brand, Guess the Movie, Indian Sports
- Round 2: Hindi Music, Indian Culture & Food, Who is X, Indian Mythology, Women of India
- Round 3: Indian History, Bollywood Trivia, Origins of English Words, Indian Geography & Monuments, Indian Science & Space
- Round 4: Guess the Brand, Guess the Movie, Indian Sports, Hindi Music, Indian Culture & Food
- Round 5: Who is X, Indian Mythology, Women of India, Indian Geography & Monuments, Indian Science & Space

Every topic appears in two rounds except Origins of English Words, which appears once (5 questions).
The refresh replaces questions only. Keep these topics and this schedule.

## Rules for every question

1. The answer must be a real, well-known person, thing or concept that people recognise once revealed. The route to it can be hard.
2. Never put an answer word or a giveaway hint in the question text. No category hints either (do not write "which Indian paint company" for a tagline question).
3. No duplicate answers anywhere on the board, and none that appeared in the last 14 days (`history.json`). A person must not be the answer in two different topics.
4. Explanations add one useful fact, shown after the reveal. Never leave a placeholder.
5. Accuracy first. Prefer stable, well-documented facts. Avoid shaky recent records and "still the record" claims that can go stale. If unsure, pick a different fact.
6. No em dashes anywhere in content or code. Use a hyphen or rewrite the sentence.
7. Song lyrics must never be quoted, in any language. Hindi Music questions use facts about composers, singers, films and awards only.

## Difficulty

Keep the same difficulty as the existing board. Clues are indirect and need real knowledge or a connection of two facts, and the answer is still a name people know. Points rise from easy (10) to hard (50) within each topic. Mix the eras and regions: not only north India, not only the Mughal period, not only cricket.

## Per-topic format

- Indian History: a distinctive fact about a recognisable ruler, battle, place or movement. Cover ancient, medieval, colonial and freedom-struggle periods.
- Bollywood Trivia: facts about well-known films and film-makers, from the silent era to now. Do not name the answer film or person.
- Guess the Brand: Indian-market taglines only, written as `Which brand's tagline is '...'?` with no industry hint. Hindi or English taglines. Never use a tagline that contains the brand name.
- Guess the Movie: a short famous film dialogue (one line, a few words, roughly under 12) written as `Which film features the dialogue '...'?`. The line must not contain the film's title words. Give the speaker and context only in the explanation. Never use song lyrics.
- Indian Sports: records and lesser-known facts about famous Indian athletes and moments, across cricket, hockey, athletics, badminton, boxing, chess and more.
- Hindi Music: composers, singers, lyricists and film-music history. Facts only, never lyrics.
- Indian Culture & Food: festivals, dances, crafts, regional dishes, their origins and GI tags.
- Who is X: written as `X ... Who is X?` or `What is X?`, 2 or 3 clues about an Indian person, company or institution. Do not name X.
- Indian Mythology: Ramayana, Mahabharata and Puranic figures and episodes, described without naming the figure.
- Women of India: famous women, identified through a lesser-known fact.
- Indian Geography & Monuments: monuments, rivers, deserts, islands, wildlife areas and cities, described without naming them.
- Indian Science & Space: ISRO missions, scientists and institutions.
- Origins of English Words: English words borrowed from Hindi, Sanskrit, Tamil and other Indian languages. Describe the source word and meaning without naming the English word.

## Procedure

1. Read the current `ROUNDS` in `index.html` and `history.json` so nothing repeats.
2. Write 125 new questions following the rules above.
3. Replace only the `ROUNDS` block. Change the storage key in `index.html` (`quiz-dashboard-state-vNN`) by adding 1, so saved boards reset.
4. Run `node automation/validate.js`. Fix every reported problem and run it again until it prints OK.
5. Run `node automation/validate.js --record`, then commit and push to `main`.
6. If validation cannot be made to pass, restore `index.html` with `git checkout index.html`, push nothing, and stop.
