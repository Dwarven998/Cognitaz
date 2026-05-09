package com.cognita.backend.core;

import java.util.ArrayList;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.cognita.backend.exam.Question;
import com.cognita.backend.exam.QuestionRepository;

@Configuration
public class DatabaseSeeder {

    @Bean
    CommandLineRunner initDatabase(QuestionRepository repo) {
        return args -> {
            // Check if the database is already seeded
            if (repo.count() == 0) {
                System.out.println("Seeding database with MAXIMUM DOST questions...");
                List<Question> questions = new ArrayList<>();

                // ==========================================
                // EXTRACTED DIRECTLY FROM DOST PDF SNIPPETS
                // ==========================================
                
                // Set C
                questions.add(createQuestion("Science", "A bus suddenly accelerates forward from rest; the water in an open cup reacts. Which way should the water surface tilt during the forward acceleration?", "Higher at the back (opposite the bus's acceleration)", "Higher at the front (same direction)", "Stays level", "Tilts randomly", 0, "Inertial (pseudo) force: in the accelerating frame, water 'feels' a backward pull, making it rise opposite to the acceleration."));
                questions.add(createQuestion("Science", "A worker uses a lever to lift a heavy rock. Where should the worker push to require the least force?", "Close to the fulcrum", "At the midpoint", "Directly above the fulcrum", "Furthest from the fulcrum", 3, "Torque is force times distance. Pushing furthest from the fulcrum maximizes the distance, minimizing the required force."));
                questions.add(createQuestion("Math", "A student's grade is 40% quizzes (85) and 60% exams (75). What is the weighted mean?", "79", "80", "78", "81", 0, "Weighted mean = (0.40 * 85) + (0.60 * 75) = 34 + 45 = 79."));
                questions.add(createQuestion("Math", "A bag contains 3 red balls and 2 blue balls. What is the probability of drawing a red ball?", "2/5", "1/2", "3/5", "3/2", 2, "Total balls = 3 + 2 = 5. Red balls = 3. Probability = 3/5."));
                questions.add(createQuestion("Math", "A coin is tossed and a die is rolled. What is the probability of getting heads and rolling a 6?", "1/3", "1/2", "1/6", "1/12", 3, "Probability of heads = 1/2. Probability of 6 = 1/6. Independent events: (1/2) * (1/6) = 1/12."));
                questions.add(createQuestion("Math", "How many ways can 5 students line up in a row?", "120", "25", "10", "60", 0, "A lineup is a permutation of 5 distinct items. 5! = 5 * 4 * 3 * 2 * 1 = 120."));
                questions.add(createQuestion("Math", "How many ways can a committee of 3 be chosen from 8 students?", "24", "48", "56", "16", 2, "Order does not matter, so use combinations: C(8,3) = (8*7*6) / (3*2*1) = 56."));
                
                // Set A
                questions.add(createQuestion("Logic", "BOOK : LIBRARY :: ARTIFACT :", "archive", "exhibit", "museum", "gallery", 2, "A book is housed and displayed in a library, just as an artifact is housed and displayed in a museum."));
                questions.add(createQuestion("Logic", "If all FLENS are DROMS, and no DROMS are KIBS, which statement must be true?", "Some FLENS are KIBS", "No FLENS are KIBS", "Some DROMS are FLENS", "All KIBS are FLENS", 1, "Since FLENS are inside DROMS, and DROMS are completely separate from KIBS, FLENS cannot be KIBS."));
                questions.add(createQuestion("Logic", "Which number completes the sequence? 2, 6, 12, 20, ___", "26", "28", "30", "32", 2, "The differences are +4, +6, +8. The next difference is +10. 20 + 10 = 30."));
                questions.add(createQuestion("Logic", "HAND : GLOVE :: FOOT :", "sock", "shoe", "sandal", "slipper", 1, "A glove is worn over the hand for protection; a shoe is the direct equivalent worn over the foot."));
                questions.add(createQuestion("Math", "A gear with 12 teeth meshes with a gear with 36 teeth. If the smaller gear makes 6 full turns, how many turns does the larger gear make?", "1", "2", "3", "4", 1, "Gear ratio is inversely proportional to teeth. 12 * 6 = 72 teeth pass. 72 / 36 = 2 turns for the larger gear."));
                questions.add(createQuestion("Math", "Simplify: (2/3) ÷ (4/5)", "5/6", "8/15", "10/12", "3/4", 0, "To divide fractions, multiply by the reciprocal: (2/3) * (5/4) = 10/12 = 5/6."));
                questions.add(createQuestion("Math", "What is the value of sin 0°?", "0", "1/2", "1", "-1", 0, "The sine of 0 degrees is 0."));
                questions.add(createQuestion("Math", "If a sequence starts at 2 and increases by 7 each term, what is the fifth term?", "23", "30", "37", "44", 1, "Terms: 2, 9, 16, 23, 30. The fifth term is 30."));
                questions.add(createQuestion("Math", "What is the value of (4^2) - (2^3)?", "4", "8", "12", "16", 1, "16 - 8 = 8."));
                questions.add(createQuestion("Math", "What is the probability of drawing a king from a standard deck of cards?", "1/52", "1/26", "1/13", "1/4", 2, "There are 4 kings in a 52-card deck. 4/52 simplifies to 1/13."));
                questions.add(createQuestion("Math", "What is the value of x if x / 4 = 6?", "18", "20", "22", "24", 3, "Multiply both sides by 4: x = 24."));
                questions.add(createQuestion("Math", "How many solutions does the equation x^2 = 9 have?", "1", "2", "3", "4", 1, "The solutions are x = 3 and x = -3. (Two solutions)."));
                questions.add(createQuestion("Math", "Simplify: 3(2x + 5) - 4x", "2x + 15", "2x + 5", "10x + 15", "6x + 15", 0, "Distribute: 6x + 15 - 4x. Combine like terms: 2x + 15."));
                
                // Set B
                questions.add(createQuestion("Logic", "BLUEPRINT : ARCHITECT :: ALGORITHM :", "computer", "data", "programmer", "software", 2, "A blueprint is a design created by an architect. An algorithm is a design/plan created by a programmer."));
                questions.add(createQuestion("Logic", "No ALFES are BRENTS. All BRENTS are CORMS. Which statement must be true?", "Some CORMS are ALFES", "No ALFES are CORMS", "All CORMS are ALFES", "Some BRENTS are ALFES", 1, "Because ALFES cannot be BRENTS, and BRENTS are inside CORMS, ALFES are excluded from the BRENT portion of CORMS."));
                questions.add(createQuestion("Logic", "Which number completes the sequence? 4, 9, 19, 39, ___", "59", "69", "79", "89", 2, "The pattern is (x * 2) + 1. (4*2)+1=9, (9*2)+1=19, (19*2)+1=39, (39*2)+1=79."));
                questions.add(createQuestion("Logic", "Choose the word most nearly opposite in meaning to TRANSIENT.", "temporary", "fleeting", "permanent", "moving", 2, "Transient means lasting only for a short time; its opposite is permanent."));
                questions.add(createQuestion("Math", "The odds against an event are 3 : 2. What is the probability of the event?", "2/3", "2/5", "3/5", "3/2", 1, "Odds against = Failures : Successes = 3 : 2. Total outcomes = 5. Probability = Successes / Total = 2/5."));
                questions.add(createQuestion("Math", "If the perimeter of a square is 32 cm, its area is:", "64 cm²", "128 cm²", "256 cm²", "512 cm²", 0, "Perimeter = 4s = 32, so s = 8. Area = s^2 = 8^2 = 64."));
                questions.add(createQuestion("Science", "The findings were ______ with the hypothesis.", "random", "consistent", "accidental", "subjective", 1, "Findings in science are evaluated based on whether they are consistent (agree) with the hypothesis."));
                questions.add(createQuestion("Math", "Which graph best represents y = -x?", "a line sloping upward", "a line sloping downward through the origin", "a horizontal line", "a curve", 1, "The equation y = -x has a negative slope (-1) and a y-intercept of 0, meaning it passes through the origin and slopes downward."));
                questions.add(createQuestion("Science", "Scientific conclusions should always be:", "accepted without question", "based on authority", "open to revision with new evidence", "treated as absolute facts", 2, "Science is provisional. New evidence can refine or overturn previous scientific conclusions."));


                // ==========================================
                // MASSIVE DOST-LEVEL EXPANSION (SCIENCE)
                // ==========================================
                questions.add(createQuestion("Science", "Which organelle is primarily responsible for cellular respiration and ATP production?", "Ribosome", "Mitochondria", "Nucleus", "Golgi Apparatus", 1, "Mitochondria generate most of the cell's supply of adenosine triphosphate (ATP)."));
                questions.add(createQuestion("Science", "During which stage of mitosis do the sister chromatids separate?", "Metaphase", "Prophase", "Anaphase", "Telophase", 2, "In Anaphase, the centromeres split and sister chromatids are pulled apart toward opposite poles."));
                questions.add(createQuestion("Science", "What is the most abundant gas in the Earth's atmosphere?", "Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen", 2, "Nitrogen makes up approximately 78% of the Earth's atmosphere."));
                questions.add(createQuestion("Science", "In physics, what is the rate of change of velocity?", "Speed", "Distance", "Momentum", "Acceleration", 3, "Acceleration is defined as the rate at which velocity changes over time (a = Δv/Δt)."));
                questions.add(createQuestion("Science", "What type of chemical bond involves the sharing of electron pairs between atoms?", "Ionic bond", "Covalent bond", "Hydrogen bond", "Metallic bond", 1, "Covalent bonds occur when nonmetal atoms share pairs of electrons to achieve stability."));
                questions.add(createQuestion("Science", "According to Newton's Third Law of Motion, for every action there is:", "An equal and opposite reaction", "A greater and opposite reaction", "A balanced net force", "A loss of kinetic energy", 0, "Newton's Third Law states that forces always occur in equal and opposite pairs."));
                questions.add(createQuestion("Science", "Which of the following blood types is considered the universal donor?", "Type A", "Type B", "Type AB", "Type O", 3, "Type O negative blood lacks A, B, and Rh antigens, making it safe for transfusion to any other blood type."));
                questions.add(createQuestion("Science", "What process do plants use to convert sunlight into chemical energy?", "Respiration", "Transpiration", "Photosynthesis", "Fermentation", 2, "Photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize foods."));
                questions.add(createQuestion("Science", "Which subatomic particle has a negative electrical charge?", "Proton", "Neutron", "Electron", "Positron", 2, "Electrons orbit the nucleus and carry a negative electrical charge."));
                questions.add(createQuestion("Science", "What is the pH level of pure water at 25°C?", "0", "7", "14", "10", 1, "Pure water is neutral, possessing a pH of exactly 7 at room temperature."));
                questions.add(createQuestion("Science", "Which scientist formulated the laws of motion and universal gravitation?", "Albert Einstein", "Galileo Galilei", "Isaac Newton", "Nikola Tesla", 2, "Sir Isaac Newton published his laws of motion and universal gravitation in 1687 in his work 'Principia'."));
                questions.add(createQuestion("Science", "What is the powerhouse of the cell?", "Nucleus", "Ribosome", "Mitochondrion", "Endoplasmic Reticulum", 2, "The mitochondrion produces ATP, the energy currency of the cell."));
                questions.add(createQuestion("Science", "What is the chemical symbol for Gold?", "Ag", "Au", "Pb", "Fe", 1, "Au comes from the Latin word 'aurum', meaning gold."));
                questions.add(createQuestion("Science", "Which planet is known as the Red Planet?", "Venus", "Mars", "Jupiter", "Saturn", 1, "Mars is called the Red Planet due to iron oxide (rust) on its surface."));
                questions.add(createQuestion("Science", "What force keeps the planets in orbit around the Sun?", "Magnetism", "Friction", "Gravity", "Inertia", 2, "Gravity is the attractive force that keeps celestial bodies in orbit."));
                questions.add(createQuestion("Science", "What is the boiling point of water in Celsius?", "0°C", "50°C", "100°C", "212°C", 2, "Under standard atmospheric pressure, water boils at 100 degrees Celsius."));
                questions.add(createQuestion("Science", "Which part of the plant conducts photosynthesis?", "Root", "Stem", "Leaf", "Flower", 2, "Leaves contain chloroplasts where photosynthesis primarily occurs."));
                questions.add(createQuestion("Science", "What is the hardest natural substance on Earth?", "Gold", "Iron", "Diamond", "Quartz", 2, "Diamond is a solid form of carbon with atoms arranged in a crystal structure, making it the hardest natural substance."));
                questions.add(createQuestion("Science", "What gas do plants absorb from the atmosphere?", "Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen", 2, "Plants take in carbon dioxide and release oxygen during photosynthesis."));
                questions.add(createQuestion("Science", "What is the primary function of red blood cells?", "Fight infection", "Carry oxygen", "Clot blood", "Digest food", 1, "Red blood cells contain hemoglobin, which binds to oxygen and carries it throughout the body."));
                questions.add(createQuestion("Science", "Which element is a liquid at room temperature?", "Iron", "Mercury", "Copper", "Aluminum", 1, "Mercury is a heavy, silvery d-block element that is liquid at standard conditions for temperature and pressure."));
                questions.add(createQuestion("Science", "What part of the brain controls balance and coordination?", "Cerebrum", "Cerebellum", "Brainstem", "Hypothalamus", 1, "The cerebellum, located at the back of the brain, is responsible for coordinating voluntary movements and balance."));
                questions.add(createQuestion("Science", "What is the main source of energy for the Earth?", "The Moon", "Geothermal heat", "The Sun", "Wind", 2, "The Sun provides the vast majority of the energy that drives Earth's climate and ecosystems."));
                questions.add(createQuestion("Science", "Which organ filters blood to produce urine?", "Liver", "Heart", "Kidney", "Stomach", 2, "The kidneys filter waste products, excess water, and other impurities from the blood."));
                questions.add(createQuestion("Science", "What type of wave is sound?", "Electromagnetic", "Transverse", "Longitudinal", "Longitudinal / Mechanical", 3, "Sound is a mechanical, longitudinal wave that requires a medium to travel through."));
                questions.add(createQuestion("Science", "What is the basic unit of life?", "Atom", "Molecule", "Cell", "Tissue", 2, "The cell is the basic structural, functional, and biological unit of all known organisms."));
                questions.add(createQuestion("Science", "What process transforms a liquid into a gas?", "Condensation", "Evaporation", "Sublimation", "Vaporization", 3, "Vaporization (or evaporation/boiling) is the phase transition from liquid to gas."));
                questions.add(createQuestion("Science", "Which planet is the largest in our solar system?", "Earth", "Saturn", "Jupiter", "Neptune", 2, "Jupiter is a gas giant and the largest planet in the solar system."));
                questions.add(createQuestion("Science", "What type of rock is formed from cooled magma?", "Sedimentary", "Metamorphic", "Igneous", "Fossil", 2, "Igneous rock is formed through the cooling and solidification of magma or lava."));
                questions.add(createQuestion("Science", "What is the chemical formula for table salt?", "CO2", "H2O", "NaCl", "HCl", 2, "Table salt is composed of sodium and chlorine (NaCl)."));

                // ==========================================
                // MASSIVE DOST-LEVEL EXPANSION (MATH)
                // ==========================================
                questions.add(createQuestion("Math", "Solve for x: 5x - 8 = 2x + 7", "3", "5", "7", "9", 1, "Subtract 2x from both sides: 3x - 8 = 7. Add 8: 3x = 15. Divide by 3: x = 5."));
                questions.add(createQuestion("Math", "What is the sum of the interior angles of a pentagon?", "360°", "540°", "720°", "900°", 1, "The formula is (n-2)*180. For a pentagon (5 sides): (5-2)*180 = 3 * 180 = 540°."));
                questions.add(createQuestion("Math", "Evaluate: 3! + 4!", "7", "12", "30", "144", 2, "3! = 6 and 4! = 24. Therefore, 6 + 24 = 30."));
                questions.add(createQuestion("Math", "What is the y-intercept of the line given by 4x - 2y = 10?", "-5", "5", "-2", "2", 0, "Set x=0 to find the y-intercept: -2y = 10, so y = -5."));
                questions.add(createQuestion("Math", "If a triangle has sides of lengths 3, 4, and 5, what type of triangle is it?", "Equilateral", "Isosceles", "Right", "Obtuse", 2, "It satisfies the Pythagorean theorem (3^2 + 4^2 = 5^2), making it a right triangle."));
                questions.add(createQuestion("Math", "Find the median of the following set: 12, 7, 9, 21, 14", "9", "12", "14", "21", 1, "Order the numbers: 7, 9, 12, 14, 21. The middle number is 12."));
                questions.add(createQuestion("Math", "What is the derivative of 3x^2?", "6x", "3x", "6", "x^2", 0, "Using the power rule: 2 * 3x^(2-1) = 6x."));
                questions.add(createQuestion("Math", "If log_2(x) = 3, what is x?", "6", "8", "9", "12", 1, "Convert to exponential form: 2^3 = x, so x = 8."));
                questions.add(createQuestion("Math", "What is the area of a circle with a radius of 5?", "10π", "25π", "50π", "100π", 1, "Area = πr^2. If r = 5, Area = π(5^2) = 25π."));
                questions.add(createQuestion("Math", "Simplify: √(50)", "5√2", "2√5", "10", "25", 0, "√(50) = √(25 * 2) = √25 * √2 = 5√2."));
                questions.add(createQuestion("Math", "What is the slope of a line parallel to y = 4x - 7?", "-1/4", "1/4", "4", "-4", 2, "Parallel lines have the exact same slope. The slope is 4."));
                questions.add(createQuestion("Math", "Solve: 2^x = 32", "3", "4", "5", "6", 2, "2^5 = 32, therefore x = 5."));
                questions.add(createQuestion("Math", "What is the volume of a cube with side length 3?", "9", "18", "27", "81", 2, "Volume = s^3 = 3^3 = 27."));
                questions.add(createQuestion("Math", "Factor completely: x^2 - 16", "(x-4)(x-4)", "(x+4)(x+4)", "(x-4)(x+4)", "(x-16)(x+1)", 2, "This is a difference of squares: a^2 - b^2 = (a-b)(a+b)."));
                questions.add(createQuestion("Math", "If a = 3 and b = -2, find the value of a^2 - ab", "3", "9", "15", "18", 2, "3^2 - (3)(-2) = 9 - (-6) = 9 + 6 = 15."));
                questions.add(createQuestion("Math", "What is 15% of 200?", "15", "30", "45", "60", 1, "0.15 * 200 = 30."));
                questions.add(createQuestion("Math", "Solve for y: x + y = 10, when x = 4", "4", "6", "10", "14", 1, "4 + y = 10 -> y = 6."));
                questions.add(createQuestion("Math", "What is the circumference of a circle with diameter 10?", "5π", "10π", "20π", "100π", 1, "Circumference = π * d = 10π."));
                questions.add(createQuestion("Math", "A shirt originally costs $40. It is on sale for 20% off. What is the sale price?", "$8", "$20", "$32", "$48", 2, "20% of 40 is 8. 40 - 8 = 32."));
                questions.add(createQuestion("Math", "What is the least common multiple (LCM) of 4 and 6?", "2", "10", "12", "24", 2, "The multiples of 4 are 4, 8, 12. The multiples of 6 are 6, 12. The smallest common is 12."));
                questions.add(createQuestion("Math", "Evaluate: |-7| + |3|", "-4", "4", "10", "-10", 2, "Absolute value is distance from zero: 7 + 3 = 10."));
                questions.add(createQuestion("Math", "If a car travels 120 miles in 2 hours, what is its average speed?", "60 mph", "120 mph", "240 mph", "30 mph", 0, "Speed = Distance / Time = 120 / 2 = 60 mph."));
                questions.add(createQuestion("Math", "Solve the inequality: -2x > 6", "x > -3", "x < -3", "x > 3", "x < 3", 1, "Divide by -2 and flip the inequality sign: x < -3."));
                questions.add(createQuestion("Math", "What is the hypotenuse of a right triangle with legs of 6 and 8?", "10", "12", "14", "100", 0, "6^2 + 8^2 = 36 + 64 = 100. √100 = 10."));
                questions.add(createQuestion("Math", "What is the value of 10^0?", "0", "1", "10", "100", 1, "Any non-zero number to the power of 0 is 1."));

                // ==========================================
                // MASSIVE DOST-LEVEL EXPANSION (LOGIC)
                // ==========================================
                questions.add(createQuestion("Logic", "Oven is to Bake as Knife is to:", "Cut", "Sharp", "Metal", "Chef", 0, "The primary function of an oven is to bake; the primary function of a knife is to cut."));
                questions.add(createQuestion("Logic", "Which word does not belong?", "Apple", "Banana", "Carrot", "Orange", 2, "Carrot is a vegetable, while the others are fruits."));
                questions.add(createQuestion("Logic", "If some A are B, and all B are C, which must be true?", "All A are C", "Some A are C", "No A are C", "All C are B", 1, "Because the overlapping part of A and B is fully contained within C, some A must be C."));
                questions.add(createQuestion("Logic", "Find the next letter in the series: A, C, F, J, ___", "M", "N", "O", "P", 2, "The gaps between letters increase by 1 each time (+2, +3, +4, +5). J + 5 = O."));
                questions.add(createQuestion("Logic", "Tree is to Forest as Soldier is to:", "Gun", "Army", "General", "Battle", 1, "A forest is a collective group of trees; an army is a collective group of soldiers."));
                questions.add(createQuestion("Logic", "If yesterday was Tuesday, what day is the day after tomorrow?", "Thursday", "Friday", "Saturday", "Sunday", 1, "If yesterday was Tuesday, today is Wednesday. Tomorrow is Thursday, and the day after is Friday."));
                questions.add(createQuestion("Logic", "Look at this series: 36, 34, 30, 28, 24, ... What number should come next?", "20", "22", "23", "26", 1, "This is an alternating subtraction series: subtract 2, then subtract 4. 24 - 2 = 22."));
                questions.add(createQuestion("Logic", "SAD is to CRY as FUNNY is to:", "Happy", "Joke", "Laugh", "Comedy", 2, "Being sad causes you to cry; something funny causes you to laugh."));
                questions.add(createQuestion("Logic", "Which number is the odd one out? 9, 16, 25, 35, 49", "9", "16", "35", "49", 2, "35 is the only number that is not a perfect square (3x3, 4x4, 5x5, 7x7)."));
                questions.add(createQuestion("Logic", "If NO CATS ARE DOGS and ALL DOGS ARE BIRDS, are SOME BIRDS NOT CATS?", "Yes", "No", "Cannot be determined", "Both Yes and No", 0, "Since the birds that are dogs cannot be cats, there are definitely some birds that are not cats."));
                questions.add(createQuestion("Logic", "PEN : WRITE :: SPADE :", "Dig", "Garden", "Dirt", "Tool", 0, "A pen is used to write; a spade is used to dig."));
                questions.add(createQuestion("Logic", "Complete the series: 8, 27, 64, 125, ___", "216", "256", "343", "512", 0, "These are cubes of integers: 2^3, 3^3, 4^3, 5^3. Next is 6^3 = 216."));
                questions.add(createQuestion("Logic", "Which word does not belong?", "Guitar", "Violin", "Flute", "Piano", 3, "Piano is a percussion/keyboard instrument, while the others are exclusively string instruments played by hand/bow."));
                questions.add(createQuestion("Logic", "If 'A' is the brother of 'B', 'B' is the sister of 'C', and 'C' is the father of 'D', how is 'D' related to 'A'?", "Nephew/Niece", "Son", "Cousin", "Uncle", 0, "C is A's brother. Therefore, C's child (D) is A's nephew or niece."));
                questions.add(createQuestion("Logic", "Look at this series: 1.5, 2.3, 3.1, 3.9, ... What number should come next?", "4.2", "4.4", "4.7", "5.1", 2, "The series increases by 0.8 each time. 3.9 + 0.8 = 4.7."));
                questions.add(createQuestion("Logic", "Marathon is to race as hibernation is to:", "Winter", "Bear", "Dream", "Sleep", 3, "A marathon is a long, extended race; hibernation is a long, extended sleep."));
                questions.add(createQuestion("Logic", "Identify the relationship: Odometer is to mileage as compass is to:", "Speed", "Hiking", "Needle", "Direction", 3, "An odometer measures mileage; a compass measures direction."));
                questions.add(createQuestion("Logic", "Look at this series: F2, ___, D8, C16, B32. What fills the blank?", "A16", "G4", "E4", "E8", 2, "The letters go backward alphabetically (F, E, D, C, B) and the numbers double (2, 4, 8, 16, 32)."));
                questions.add(createQuestion("Logic", "Window is to pane as book is to:", "Novel", "Glass", "Cover", "Page", 3, "A window is made up of panes of glass; a book is made up of pages."));
                questions.add(createQuestion("Logic", "If a man walks 3 miles North, then 4 miles East, how far is he from his starting point?", "5 miles", "7 miles", "1 mile", "12 miles", 0, "This forms a 3-4-5 right triangle. The straight-line distance is 5 miles."));

                repo.saveAll(questions);
                System.out.println("SUCCESS: DB Seeded with " + questions.size() + " DOST Questions. Exam Simulator is ready.");
            } else {
                System.out.println("Questions table is already populated. Skipping seeder.");
            }
        };
    }

    // Helper method to make creating questions cleaner
    private Question createQuestion(String domain, String stem, String a, String b, String c, String d, int correctIdx, String explanation) {
        Question q = new Question();
        q.setDomain(domain);
        q.setStem(stem);
        q.setOptionA(a);
        q.setOptionB(b);
        q.setOptionC(c);
        q.setOptionD(d);
        q.setCorrectOptionIndex(correctIdx);
        q.setExplanation(explanation);
        return q;
    }
}