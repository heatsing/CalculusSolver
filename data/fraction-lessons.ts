// Each pair answers two different questions about the same value.
type Lesson = readonly [question: string, reasoning: string, check: string];
type Pair = { equivalent: Lesson; percent: Lesson };

export const fractionLessons: Readonly<Partial<Record<string, Pair>>> = {
  "1/2": {
    equivalent: [
      "Can half a carton mean six eggs or nine?",
      "A dozen eggs comes in two rows of six. Take one row and you have 6/12. A carton of 18 holds two rows of nine, so half of that carton is 9/18.",
      "Both fractions reduce to 1/2. To compare the number of eggs, you also need the size of each carton."
    ],
    percent: [
      "Does a 50% increase undo a half-price sale?",
      "A jacket marked down from $80 to $40 has lost half its price. Increasing the sale price by 50% adds half of $40, which is $20. The new price is $60.",
      "Getting back to $80 takes a $40 increase on a $40 base. That is a 100% increase."
    ]
  },
  "1/3": {
    equivalent: [
      "How do you share eight slices among three people?",
      "Two slices each would leave two slices on the plate. Cut every slice into thirds and you have 24 small pieces. Each person can take eight, so one share is 8/24 of the pizza.",
      "Leave six slices intact and cut just the two spare slices into thirds. Each person gets two whole slices and two thirds of a slice."
    ],
    percent: [
      "Why do three equal shares add up to 99.99%?",
      "One third of a $30 bill comes to exactly $10. A receipt that prints each share as 33.33% drops every 3 after the second decimal place. Adding the printed numbers gives 99.99%.",
      "Divide the bill by three first. Using the rounded percentage to split the money introduces an error before you even start."
    ]
  },
  "2/3": {
    equivalent: [
      "Where is two thirds of an hour on a clock?",
      "Start at noon. Split the hour into three 20-minute stretches and count two. You land at 12:40. Now count four 10-minute stretches from noon. The minute hand stops at exactly the same place.",
      "The clock shows 2/3 = 4/6 = 40/60. Another five minutes would take you to 45/60, or 3/4 of the hour."
    ],
    percent: [
      "Would 2 out of 3 meet a 67% cutoff?",
      "A scoreboard set to whole percentages displays 67%. The exact score is 66⅔%. If the rule uses the unrounded score, two wins in three games fall short.",
      "Compare 2/3 with 67/100 directly. The cross-products are 200 and 201, so the gap is just 1/300 of the total, or one third of a percentage point."
    ]
  },
  "1/4": {
    equivalent: [
      "Which line on a measuring cup marks a quarter cup?",
      "A cup marked in eighths has eight equal intervals. Count two from the bottom to reach 2/8 cup. If you only have a tablespoon, four US tablespoons fill the same volume because a US cup holds sixteen.",
      "The three labels 1/4, 2/8 and 4/16 all describe the same fill line."
    ],
    percent: [
      "How do you take 25% off $36 in your head?",
      "Halve $36 to get $18 and halve it again to get $9. That second step gives one quarter of the original price, which is the discount.",
      "Pay $36 − $9 = $27. Three of the four $9 parts remain, so the price you pay is 75% of the original."
    ]
  },
  "1/5": {
    equivalent: [
      "How much space does one fifth take on a 12-inch ruler?",
      "The ruler has no whole-inch mark at one fifth of its length. Divide 12 by 5 to get 2.4 inches. In tenths of an inch the same ruler spans 120 units, and one fifth spans 24.",
      "Check 24/120 by dividing both counts by 24. You get one of five equal lengths."
    ],
    percent: [
      "Is one missed day always 20% of a week?",
      "For a five-day class schedule, missing one session means missing 1/5 of the classes, or 20%. For a daily habit tracked over all seven days, one missed day is 1/7, about 14.29%.",
      "Use the number of scheduled sessions as the denominator when reporting attendance."
    ]
  },
  "3/5": {
    equivalent: [
      "How can you measure three fifths of a liter in milliliters?",
      "A liter contains 1,000 milliliters. Mark five equal intervals of 200 mL on a bottle. The third line is at 600 mL, so 600/1,000 and 3/5 name the same amount of a liter.",
      "A second bottle marked every 100 mL reaches the same level at the sixth mark. That gives 6/10."
    ],
    percent: [
      "How many more correct answers would raise 60% to 80%?",
      "Three correct answers on a five-question quiz give 60%. If you can correct an existing answer, one change makes the score 4/5, or 80%.",
      "Adding a new question changes the denominator. Even a correct answer brings the score only to 4/6, about 66.67%."
    ]
  },
  "4/5": {
    equivalent: [
      "Can you mark four fifths on a strip with 15 squares?",
      "Group the squares in fives at first and you will see three groups. To make fifths instead, draw a line after every three squares. Four of those five groups cover twelve squares.",
      "The three blank squares give a quick check. The remaining 3/15 reduces to 1/5."
    ],
    percent: [
      "How much charge is missing at 80%?",
      "A device with four of five equal battery segments lit has 4/5 of the gauge filled. Each segment stands for 20 percentage points. There is one segment left to fill.",
      "The gap to full is 20% of capacity. Measured against the current charge, the same gap is one quarter of what you already have."
    ]
  },
  "1/8": {
    equivalent: [
      "Which mark shows one eighth of an inch?",
      "On a ruler with 16 equal spaces per inch, the first short mark is 1/16. The next mark is 2/16, or 1/8. Count spaces starting at zero to avoid moving one mark too far.",
      "On a scale divided into thirty-seconds, the same distance covers four spaces."
    ],
    percent: [
      "Can you find 12.5% without long division?",
      "Start with 100%. Three successive halvings give 50%, 25% and then 12.5%. Each halving doubles the denominator, taking you from one whole to 1/8.",
      "For a group of 48 people, halve 48 three times. The result is 6, exactly 12.5% of the group."
    ]
  },
  "3/8": {
    equivalent: [
      "Is a 5/16-inch bolt as wide as a 3/8-inch opening?",
      "Convert the opening to sixteenths. Each eighth takes up two sixteenths, so the opening measures 6/16 inch. The bolt measures 5/16 inch.",
      "The difference in the two widths is exactly 1/16 inch. Comparing the numerators works once both measurements use the same unit."
    ],
    percent: [
      "Why does a three-vote result display as 38%?",
      "With eight votes in total, each vote contributes 12.5 percentage points. Three votes give 37.5%, which rounds to 38% on a display that only shows whole percentages.",
      "Use 0.375 to recover the vote count. Multiplying 0.38 by 8 gives 3.04, a clue that the display was rounded."
    ]
  },
  "5/8": {
    equivalent: [
      "How far past half an inch is 5/8?",
      "Half an inch is 4/8 inch. Moving one eighth farther reaches 5/8. On a ruler marked in sixteenths, the same move takes you from 8/16 to 10/16.",
      "Subtract 8/16 from 10/16. The two small spaces together measure 2/16, exactly 1/8 inch."
    ],
    percent: [
      "What percentage of an eight-hour shift has passed after five hours?",
      "Five hours account for 5/8 of the shift. Divide 5 by 8 to get 0.625, then multiply by 100 to get 62.5%.",
      "The three remaining hours account for 37.5%. Together the two percentages cover the full shift."
    ]
  },
  "7/8": {
    equivalent: [
      "How do you mark 7/8 cup with a tablespoon?",
      "Fill a US cup and remove one eighth. A cup holds 16 tablespoons, so remove two. The 14 tablespoons left in the cup represent 14/16 of its volume.",
      "You can also combine 1/2 cup, 1/4 cup and 1/8 cup. In eighths that is 4 + 2 + 1 parts."
    ],
    percent: [
      "Can you use the missing part to find 7/8 as a percent?",
      "An eight-piece puzzle with one piece missing is 1/8 incomplete. One eighth is 12.5%, so the completed portion is 100% − 12.5% = 87.5%.",
      "If a progress bar reads 88%, check its precision. The exact value sits halfway between 87% and 88%."
    ]
  },
  "7/10": {
    equivalent: [
      "Which score out of 30 matches seven out of ten?",
      "Imagine three rounds, each with seven correct answers and three misses. You finish with 21 correct answers in 30 tries. Tripling both counts keeps the score at 7/10.",
      "You can check using the misses. Nine misses in 30 tries reduce to 3/10, exactly the share left over."
    ],
    percent: [
      "Is 0.70 different from 0.7 on a grade report?",
      "Seven tenths and seventy hundredths occupy the same point on the number line. A report formatted to two decimal places prints 0.70. A percentage display prints 70%.",
      "Watch the position of the zero. The value 0.07 means seven hundredths and gives 7%, one tenth of the original score."
    ]
  },
  "5/6": {
    equivalent: [
      "What is five sixths of a half-hour lesson?",
      "Six equal blocks fit into 30 minutes when each lasts five minutes. Finishing the fifth block puts you 25 minutes into the lesson, so 25/30 of the lesson has passed.",
      "Five minutes remain. The unused fraction is 5/30, which reduces to 1/6."
    ],
    percent: [
      "Why does five sixths round to 83.33%?",
      "The division gives 0.8333… . Multiply by 100 before rounding and the rate is 83.333…%. The third decimal digit is 3, so the hundredths digit stays at 3.",
      "Rounding the decimal first to 0.83 would give 83%. That loses a third of a percentage point."
    ]
  },
  "1/7": {
    equivalent: [
      "How many hours make up one seventh of a week?",
      "A seven-day week contains 168 hours. A single day lasts 24 hours, so 24/168 of the week passes in one day. Dividing both numbers by 24 gives 1/7.",
      "Count in half-days and the same duration is two of fourteen blocks. All three descriptions cover exactly one day."
    ],
    percent: [
      "Why do the digits 142857 keep coming back?",
      "Dividing 1 by 7 produces remainders 3, 2, 6, 4, 5 and then 1. Once you return to 1, the next six digits have to follow the same path.",
      "The percentage starts 14.285714…%. For two decimal places the next digit is 5, followed by more nonzero digits, so round up to 14.29%."
    ]
  }
};
