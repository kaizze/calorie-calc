// DOM Elements
const bmiForm = document.getElementById("bmiForm")
const bmiResult = document.getElementById("bmiResult")
const bmiValue = document.getElementById("bmiValue")
const bmiCategory = document.getElementById("bmiCategory")
const bmiDescription = document.getElementById("bmiDescription")

// Event Listener
bmiForm.addEventListener("submit", (e) => {
  e.preventDefault()
  calculateBMI()
})

// Calculate BMI
function calculateBMI() {
  const weight = Number.parseFloat(document.getElementById("weight").value)
  const height = Number.parseFloat(document.getElementById("height").value) / 100 // Convert cm to m

  if (!weight || !height || weight <= 0 || height <= 0) {
    alert("Παρακαλώ εισάγετε έγκυρες τιμές")
    return
  }

  const bmi = (weight / (height * height)).toFixed(1)

  // Determine category
  let category, description, categoryClass

  if (bmi < 18.5) {
    category = "Υποβάρος"
    description = "Το βάρος σας είναι χαμηλότερο από το φυσιολογικό. Συμβουλευτείτε έναν ειδικό διατροφολόγο."
    categoryClass = "bmi-underweight"
  } else if (bmi >= 18.5 && bmi < 25) {
    category = "Κανονικό Βάρος"
    description = "Το βάρος σας είναι στο φυσιολογικό εύρος. Συνεχίστε τη υγιεινή διατροφή και άσκηση."
    categoryClass = "bmi-normal"
  } else if (bmi >= 25 && bmi < 30) {
    category = "Υπέρβαρος"
    description = "Το βάρος σας είναι υψηλότερο από το φυσιολογικό. Συνιστάται ισορροπημένη διατροφή και άσκηση."
    categoryClass = "bmi-overweight"
  } else {
    category = "Παχυσαρκία"
    description = "Το βάρος σας είναι σημαντικά υψηλότερο από το φυσιολογικό. Συμβουλευτείτε έναν ειδικό."
    categoryClass = "bmi-obese"
  }

  // Display results
  bmiValue.textContent = bmi
  bmiCategory.textContent = category
  bmiDescription.textContent = description
  bmiResult.style.display = "block"

  // Highlight active category
  const scaleItems = document.querySelectorAll(".bmi-scale-item")
  scaleItems.forEach((item) => item.classList.remove("active"))
  document.querySelector(`.${categoryClass}`).classList.add("active")

  // Smooth scroll to results
  bmiResult.scrollIntoView({ behavior: "smooth", block: "nearest" })
}
