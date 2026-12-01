# CSIS 1570 Assignment 5 & 6 Report

1. **What feature did you build, and what does it do?**  
   I built a Spider-Man Villains Quiz on the home page. It asks five multiple-choice questions about Spider-Man, Green Goblin, and Doctor Octopus. The user receives feedback after each answer, sees the score update, and can restart the quiz.

2. **Which line of your JavaScript was hardest to get working, and how did you figure it out?**  
   The part I had to pay the most attention to was creating the answer choices from the question array. I used a `for...of` loop to create an option element for each answer and append it to the select menu. I checked that the menu was cleared before the next question so that old choices would not remain.

3. **How many accessibility errors did your audit find, and what were the most common?**  
   **Complete this after running WAVE or axe DevTools on all five pages.** Record the actual number of errors and the most common issues reported by your audit. Do not estimate this number.

4. **What did you change about your site that you would not have thought to change without running the audit?**  
   I added a visible keyboard-focus outline so users can see which link, button, or input is selected while navigating with the keyboard. I also added a properly associated label and a live status area to the quiz so its controls and feedback are easier to understand with assistive technology.

## Final audit checklist

- [ ] Run WAVE or axe DevTools on all five pages and record the actual results in answer 3.
- [ ] Fix any remaining accessibility errors and re-run the audit.
- [ ] Tab through every page and test the quiz using only the keyboard.
- [ ] Check the browser console on every page.
- [ ] Validate all five HTML pages with the Nu HTML Checker.
- [ ] Test the pages at mobile width.
