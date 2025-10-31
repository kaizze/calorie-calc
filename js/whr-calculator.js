// DOM Elements
const whrForm = document.getElementById("whrForm")
const whrResult = document.getElementById("whrResult")
const whrValue = document.getElementById("whrValue")
const whrCategory = document.getElementById("whrCategory")
const whrDescription = document.getElementById("whrDescription")

// Gender Selection
function selectGender(gender) {
  document.querySelectorAll(".gender-option").forEach((option) => {
    option.classList.remove("selected")
  })
  event.currentTarget.classList.add("selected")
  document.getElementById(gender).checked = true
}

// Make function globally accessible
window.selectGender = selectGender

// Event Listener
whrForm.addEventListener("submit", (e) => {
  e.preventDefault()
  calculateWHR()
})

// Calculate WHR
function calculateWHR() {
  const waist = Number.parseFloat(document.getElementById("waist").value)
  const hip = Number.parseFloat(document.getElementById("hip").value)
  const gender = document.querySelector('input[name="gender"]:checked')?.value

  if (!waist || !hip || !gender || waist <= 0 || hip <= 0) {
    alert("Παρακαλώ συμπληρώστε όλα τα πεδία με έγκυρες τιμές")
    return
  }

  const whr = (waist / hip).toFixed(2)

  // Determine category based on gender
  let category, description

  if (gender === "male") {
    if (whr < 0.9) {
      category = "Χαμηλός Κίνδυνος"
      description = "Η αναλογία μέσης-ισχίου σας υποδηλώνει χαμηλό κίνδυνο για καρδιαγγειακά προβλήματα."
    } else if (whr >= 0.9 && whr < 1.0) {
      category = "Μέτριος Κίνδυνος"
      description = "Η αναλογία μέσης-ισχίου σας υποδηλώνει μέτριο κίνδυνο. Συνιστάται προσοχή στη διατροφή."
    } else {
      category = "Υψηλός Κίνδυνος"
      description = "Η αναλογία μέσης-ισχίου σας υποδηλώνει υψηλό κίνδυνο. Συμβουλευτείτε έναν ειδικό."
    }
  } else {
    if (whr < 0.8) {
      category = "Χαμηλός Κίνδυνος"
      description = "Η αναλογία μέσης-ισχίου σας υποδηλώνει χαμηλό κίνδυνο για καρδιαγγειακά προβλήματα."
    } else if (whr >= 0.8 && whr < 0.85) {
      category = "Μέτριος Κίνδυνος"
      description = "Η αναλογία μέσης-ισχίου σας υποδηλώνει μέτριο κίνδυνο. Συνιστάται προσοχή στη διατροφή."
    } else {
      category = "Υψηλός Κίνδυνος"
      description = "Η αναλογία μέσης-ισχίου σας υποδηλώνει υψηλό κίνδυνο. Συμβουλευτείτε έναν ειδικό."
    }
  }

  // Display results
  whrValue.textContent = whr
  whrCategory.textContent = category
  whrDescription.textContent = description
  whrResult.style.display = "block"

  // Smooth scroll to results
  whrResult.scrollIntoView({ behavior: "smooth", block: "nearest" })
}
