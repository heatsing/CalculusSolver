import type { FractionFamily } from "@/data/fraction-pages";

export const fractionExamplesRevision = "2026-12-09";

type Question = { question: string; answer: string };
type Example = {
  label: string;
  description: string;
  heading: string;
  setup: string;
  steps: [string, string, string];
  check: string;
  questions: [Question, Question];
};

export const fractionExamples: Record<FractionFamily, Record<string, Example>> = {
  "equivalent-fractions": {
    "1/6": {
      label: "1/6 of an hour on a clock",
      description: "1/6 equals 2/12 and 10/60. Count five-minute intervals on a clock to see why all three fractions mark the same ten minutes.",
      heading: "How many minutes make one sixth of an hour?",
      setup: "A rehearsal starts at 3:00. The conductor gives the strings one sixth of an hour to tune. Where should the minute hand be when they finish?",
      steps: [
        "Count the spaces between the numbers on a clock. There are 12. Divide those spaces into six equal groups and each group covers two spaces.",
        "Starting at 12, move the minute hand past 1 and stop at 2. It has traveled 2/12 of a turn.",
        "Each space lasts five minutes. Two spaces take ten minutes, so 1/6 = 2/12 = 10/60. Rehearsal resumes at 3:10."
      ],
      check: "Walk around the dial in ten-minute jumps. The hand lands on 2, 4, 6, 8, 10 and finally 12. Six jumps use the full hour.",
      questions: [
        { question: "Why is 1/6 of an hour longer than six minutes?", answer: "Six minutes is 6/60 of an hour, which reduces to 1/10. For one sixth, divide the 60 minutes into six equal groups of ten." },
        { question: "Can I express one sixth in quarter-hour units?", answer: "Ten minutes is two thirds of a 15-minute interval. You would need a fractional count of quarters, so no whole number over 4 equals 1/6." }
      ]
    },
    "5/4": {
      label: "5/4 cup with two measuring scoops",
      description: "5/4 cup equals 10/8 cup or 1¼ cups. Count scoops and separate the first whole cup to see how improper fractions work.",
      heading: "How do you measure 5/4 cup with an eighth-cup scoop?",
      setup: "You have already poured three quarter-cup scoops into a bowl when someone takes the scoop away. An eighth-cup measure is still on the counter. How many more scoops do you need?",
      steps: [
        "Subtract the amount in the bowl from the recipe amount. The gap is 5/4 − 3/4 = 2/4 cup.",
        "Each quarter cup takes two eighth-cup scoops. Fill the smaller scoop four times to add the missing 4/8 cup.",
        "Count everything in eighths. The first three scoops gave you 6/8 cup. The final four bring the total to 10/8 cup, exactly 5/4 cup."
      ],
      check: "Set aside 8/8 for the first full cup. That leaves 2/8, or another quarter cup. The recipe calls for 1¼ cups in all.",
      questions: [
        { question: "How many eighth-cup scoops would I need starting with an empty bowl?", answer: "Ten. Five quarter cups each hold two eighths. Four scoops only cover the amount missing after you have measured 3/4 cup." },
        { question: "Why would five eighth-cup scoops give only half the recipe amount?", answer: "Each scoop is half as large. Keeping the count at five gives 5/8 cup, exactly half of 10/8 cup." }
      ]
    },
    "9/10": {
      label: "9/10, 18/20 and 27/30 on one scale",
      description: "9/10, 18/20 and 27/30 mark the same point. Compare three quiz scores by measuring how far each one falls short of a full score.",
      heading: "Which quiz score is higher, 18/20 or 27/30?",
      setup: "One student missed two questions and another missed three. Compare their scores on a line from zero to one, with a full score at the right end.",
      steps: [
        "Divide the line into ten equal intervals. Mark the point one interval short of the end. That mark is 9/10.",
        "Split each interval in half. Two small intervals now sit to the right of the mark, leaving 18 of 20 on the left.",
        "Go back to the tenths and split each one into three. The same mark now has 27 of 30 intervals on its left. Both students earned the same share."
      ],
      check: "Look at what each student missed. The gaps are 2/20 and 3/30. Both reduce to 1/10, so the scores land the same distance from one.",
      questions: [
        { question: "Can a 25-question quiz give a score of exactly 9/10?", answer: "With equally weighted questions and no partial credit, it would take 22.5 correct answers. The neighboring scores are 22/25 and 23/25." },
        { question: "What fraction out of 50 gives the same score as 18/20?", answer: "First divide both terms by 2 to get 9/10. Five copies of each tenth give 45/50, leaving five questions missed." }
      ]
    }
  },
  "percent-decimal": {
    "1/6": {
      label: "1/6 as a percent when splitting a $100 bill",
      description: "1/6 is 0.1666… or exactly 16⅔%. See why six payments of $16.67 overshoot a $100 bill and how to split the last four cents.",
      heading: "Why does a $100 bill split six ways come to $100.02?",
      setup: "Six friends agree to split the bill equally. They each round their share to $16.67. The extra two cents come from rounding the same repeating decimal six times.",
      steps: [
        "Keep the exact share through the division. Each friend owes 1/6 of the bill, or 16⅔% of the total.",
        "Work in cents. Dividing 10,000 by 6 gives 1,666 cents each with four cents left over.",
        "Give one extra cent to four of the six shares. Four people pay $16.67 and two pay $16.66."
      ],
      check: "Add the two groups. $66.68 + $33.32 = $100.00. With whole cents, the smallest possible difference between the largest and smallest payments is one cent.",
      questions: [
        { question: "Is 16.67% exactly one sixth?", answer: "No. Six copies of 16.67% add to 100.02%. Six copies of 16⅔% add to exactly 100%." },
        { question: "Which digit repeats when I divide 1 by 6?", answer: "Only the 6 repeats. After the first digit, the remainder is 4. Dividing 40 by 6 produces another 6 and leaves that same remainder." }
      ]
    },
    "5/4": {
      label: "5/4 as a percent and a price increase",
      description: "5/4 equals 1.25 or 125%. Follow an $80 price up to $100 and back to see why the increase is 25% and the decrease is 20%.",
      heading: "How can a 25% increase take only a 20% discount to undo?",
      setup: "A jacket rises from $80 to $100. A week later the store cuts the price back to $80. The dollar amounts match in both directions, but the starting price changes.",
      steps: [
        "Divide the new price by the old price. $100 ÷ $80 = 5/4 = 1.25, so the new price is 125% of the old one.",
        "One whole accounts for the original 100%. The extra quarter is the increase. The $20 rise divided by $80 gives 25%.",
        "For the discount, start from $100. The same $20 divided by $100 gives 20%. The return multiplier is 4/5."
      ],
      check: "Multiply the two price factors. (5/4) × (4/5) = 1. A 25% discount on $100 would take the jacket down to $75.",
      questions: [
        { question: "What would a 125% increase on $80 cost?", answer: "The increase alone would be $100. Adding it to the original $80 gives $180. A final price of 125% of $80 is $100." },
        { question: "How do I recover the original price from 125%?", answer: "Divide the final price by 1.25. For $100, that gives $80. Multiplying by the reciprocal 4/5 gives the same answer." }
      ]
    },
    "9/10": {
      label: "9/10 as a percent on a 37-question test",
      description: "9/10 equals 0.9 or 90%. Find the minimum number of correct answers on a 37-question test and check the scores on either side of the cutoff.",
      heading: "How many questions can you miss and still earn 90%?",
      setup: "The test has 37 questions worth one point each. You need at least 90% before rounding, and the teacher gives no partial credit.",
      steps: [
        "Convert the target to a fraction. Nine out of every ten points means 9/10 = 0.9 = 90%.",
        "Multiply by the number of questions. 37 × 0.9 = 33.3 points. Rounding to the nearest whole number would leave you below the cutoff.",
        "Use the next whole point. You need 34 correct answers and can miss 37 − 34 = 3 questions."
      ],
      check: "Test the two scores around the cutoff. 33/37 is about 89.19%, while 34/37 is about 91.89%. Only the second score reaches the target.",
      questions: [
        { question: "Can I get exactly 90% on 37 equally weighted questions?", answer: "Each correct answer adds one point. Exactly 90% requires 33.3 points, so a whole-number score cannot land there." },
        { question: "Why can I miss four questions on a 40-question test?", answer: "One tenth of 40 is exactly 4. That leaves 36 correct answers, and 36/40 simplifies to 9/10." }
      ]
    }
  }
};
