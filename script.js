// Use 'El' for Element, and keep selectors organized
const birthdayInputEl = document.getElementById("birthday");
const calculateBtnEl = document.getElementById("btn");
const resultDisplayEl = document.getElementById("result");

/**
 * Logic Component: Pure function to calculate age.
 * Solves: The 'Time Gap' problem.
 */
function calculatePreciseAge(birthDateString) {
   const today = new Date();
   const birthDate = new Date(birthDateString);

   let age = today.getFullYear() - birthDate.getFullYear();
   const monthDifference = today.getMonth() - birthDate.getMonth();
   const dayDifference = today.getDate() - birthDate.getDate();

  // Logic Gate: If the birthday hasn't happened yet this year, decrement age.
   const hasNotHadBirthdayYet = monthDifference < 0 || (monthDifference === 0 && dayDifference < 0);

   return hasNotHadBirthdayYet ? age - 1 : age;
}
/**
 * UI Component: Handles interaction.
 */
function handleCalculation() {
   const rawValue = birthdayInputEl.value;

  if (!rawValue) {
   alert("Please select a valid date.");
  return;
  }

   const age = calculatePreciseAge(rawValue);
   const unit = age === 1 ? "year" : "years";

   resultDisplayEl.innerText = `Your age is ${age} ${unit} old`;
}

calculateBtnEl.addEventListener("click", handleCalculation); 