# Brainstorm: interaction models for booking an appointment, same data and same goal

Fixed part: 3 services, 3 stylists, 3 days x 4 times, 4 open slots per
stylist. Goal: one booking = a service, a stylist and a time.

## A) Who takes the initiative
- The user answers one question after another
- The user says it in words and the system replies
- The user types one line and a draft booking fills in around it
- The system proposes complete bookings and the user accepts one **[picked: Proposals]**
- The user holds a button and speaks; the system reads the booking back

## B) Where the choice lives in space
- A week calendar: tap an empty cell, then say what for
- Drag a service onto a stylist x time board
- A timeline per stylist with a marker that snaps to open times
- A seat map: stylists as columns, times as rows, open cells lit **[picked: Seat map]**
- A dial or wheel for the time of day

## C) How much is on screen at once
- One question per screen
- Everything on one page, in sections
- One page where each answered part folds into a summary and the next opens
- One option at a time as a card
- A sentence with blanks the user fills by tapping each one **[picked: Sentence]**

## D) What the user decides first
- The time: "who is free at 9?"
- The person: browse stylist profiles, then their openings
- The service: the usual first question
- "Soonest available": one tap, then adjust
- Every open slot as a flat board, narrowed by filter chips **[picked: Open-slots board]**

## E) The physical gesture
- Swipe right to take, left to skip
- A slider for a time window
- Drag pieces together into a ticket
- A command box: type to filter, Enter to run **[picked: Command line]**
- Add items to a basket, then choose a slot at checkout

## Bonus: A -> B -> C chains
1. **booking** -> airline seat -> seat map -> a grid where position is the choice and open cells are lit
2. **booking** -> train station -> departures board -> a flat list of every opening, filtered, one tap to take it
3. **booking** -> restaurant reservation -> "the usual" -> the system proposes the booking that fits and the user only approves
4. **booking** -> doctor's waiting room -> take-a-number ticket -> tap one button and the earliest slot is yours, adjust after
5. **booking** -> a form letter -> Mad Libs -> a sentence with blanks that fills as you tap

## Picks

Five models that differ in what the user does, chosen for a good fit to a
three-choice task and a spread of hands: reading a sentence and tapping
blanks (Sentence), typing one line (Command line), scanning a grid by
position (Seat map), filtering a flat board (Open-slots board), and
approving a ready-made booking (Proposals). Left out: step-by-step wizard,
chat, drag canvas, one-page list and card swipe. They are ordinary
answers to this feature, and the brainstorm did not rank them above these
five for it.
