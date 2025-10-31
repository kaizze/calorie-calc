// Greek Alphabet
const GREEK_ALPHABET = [
  "Α",
  "Β",
  "Γ",
  "Δ",
  "Ε",
  "Ζ",
  "Η",
  "Θ",
  "Ι",
  "Κ",
  "Λ",
  "Μ",
  "Ν",
  "Ξ",
  "Ο",
  "Π",
  "Ρ",
  "Σ",
  "Τ",
  "Υ",
  "Φ",
  "Χ",
  "Ψ",
  "Ω",
]

// State
let foodData = []
let displayedFoods = []
let selectedFoods = []
let searchTerm = ""
let selectedLetter = "Α"

// DOM Elements
const searchInput = document.getElementById("searchInput")
const alphabetFilter = document.getElementById("alphabetFilter")
const foodList = document.getElementById("foodList")
const selectedFoodsList = document.getElementById("selectedFoodsList")
const totalCalories = document.getElementById("totalCalories")
const totalSection = document.getElementById("totalSection")
const clearBtn = document.getElementById("clearBtn")

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initializeAlphabetFilter()
  loadFoodData()
  setupEventListeners()
})

// Setup Event Listeners
function setupEventListeners() {
  searchInput.addEventListener("input", (e) => handleSearch(e.target.value))
  clearBtn.addEventListener("click", clearAllSelections)
}

// Initialize Alphabet Filter
function initializeAlphabetFilter() {
  GREEK_ALPHABET.forEach((letter) => {
    const btn = document.createElement("button")
    btn.className = `alphabet-btn ${letter === selectedLetter ? "active" : ""}`
    btn.textContent = letter
    btn.addEventListener("click", () => handleLetterClick(letter))
    alphabetFilter.appendChild(btn)
  })
}

// Load Food Data
async function loadFoodData() {
  try {
    const response = await fetch("calories.json")
    const data = await response.json()
    foodData = data.data

    // Display default letter foods
    const defaultItems = foodData.find((item) => item.lt === selectedLetter)?.items || []
    displayedFoods = defaultItems
    renderFoodList()
  } catch (error) {
    console.error("Error loading food data:", error)
    foodList.innerHTML = '<p class="empty-text">Σφάλμα φόρτωσης δεδομένων</p>'
  }
}

// Remove Diacritics for Search
function removeDiacritics(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
}

// Handle Letter Click
function handleLetterClick(letter) {
  selectedLetter = letter
  searchTerm = ""
  searchInput.value = ""

  // Update active button
  const buttons = alphabetFilter.querySelectorAll(".alphabet-btn")
  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.textContent === letter)
  })

  // Filter foods
  const items = foodData.find((item) => item.lt === letter)?.items || []
  displayedFoods = items
  renderFoodList()
}

// Handle Search
function handleSearch(term) {
  searchTerm = term

  if (term.trim() === "") {
    const items = foodData.find((item) => item.lt === selectedLetter)?.items || []
    displayedFoods = items
  } else {
    const searchTermNormalized = removeDiacritics(term.toLowerCase())
    displayedFoods = foodData.flatMap((item) =>
      item.items.filter((food) => removeDiacritics(food.food.toLowerCase()).includes(searchTermNormalized)),
    )
  }

  renderFoodList()
}

// Get Unique Food ID
function getFoodId(food) {
  return `${food.food}-${food.quantity}`
}

// Handle Food Toggle
function handleFoodToggle(food, checked) {
  const uniqueId = getFoodId(food)

  if (checked) {
    selectedFoods.push({
      ...food,
      selectedQuantity: 1,
      uniqueId: uniqueId,
    })
  } else {
    selectedFoods = selectedFoods.filter((f) => f.uniqueId !== uniqueId)
  }

  renderFoodList()
  renderSelectedFoods()
  updateTotal()
}

// Handle Quantity Change
function handleQuantityChange(uniqueId, quantity) {
  selectedFoods = selectedFoods.map((f) =>
    f.uniqueId === uniqueId ? { ...f, selectedQuantity: Math.max(1, quantity) } : f,
  )

  renderSelectedFoods()
  updateTotal()
}

// Remove Food
function removeFood(uniqueId) {
  selectedFoods = selectedFoods.filter((f) => f.uniqueId !== uniqueId)
  renderFoodList()
  renderSelectedFoods()
  updateTotal()
}

// Clear All Selections
function clearAllSelections() {
  selectedFoods = []
  renderFoodList()
  renderSelectedFoods()
  updateTotal()
}

// Render Food List
function renderFoodList() {
  if (displayedFoods.length === 0) {
    foodList.innerHTML = `<p class="empty-text">${searchTerm ? "Δεν βρέθηκαν τρόφιμα" : "Φόρτωση..."}</p>`
    return
  }

  foodList.innerHTML = displayedFoods
    .map((food) => {
      const uniqueId = getFoodId(food)
      const isSelected = selectedFoods.some((f) => f.uniqueId === uniqueId)
      const selectedFood = selectedFoods.find((f) => f.uniqueId === uniqueId)

      return `
            <div class="food-item">
                <input 
                    type="checkbox" 
                    class="food-checkbox" 
                    ${isSelected ? "checked" : ""}
                    onchange="handleFoodToggle(${JSON.stringify(food).replace(/"/g, "&quot;")}, this.checked)"
                >
                <div class="food-info">
                    <p class="food-name">${food.food}</p>
                    <p class="food-details">${food.calories} cal / ${food.quantity}</p>
                </div>
                ${
                  isSelected
                    ? `
                    <input 
                        type="number" 
                        class="quantity-input" 
                        min="1" 
                        value="${selectedFood.selectedQuantity}"
                        onchange="handleQuantityChange('${uniqueId}', parseInt(this.value) || 1)"
                    >
                `
                    : ""
                }
            </div>
        `
    })
    .join("")
}

// Render Selected Foods
function renderSelectedFoods() {
  if (selectedFoods.length === 0) {
    selectedFoodsList.className = "selected-foods-empty"
    selectedFoodsList.innerHTML = '<p class="empty-text">Δεν έχετε επιλέξει τρόφιμα</p>'
    clearBtn.style.display = "none"
    return
  }

  selectedFoodsList.className = "selected-foods-list"
  clearBtn.style.display = "block"

  selectedFoodsList.innerHTML = selectedFoods
    .map(
      (food) => `
        <div class="selected-food-item">
            <div class="selected-food-info">
                <p class="selected-food-name">${food.food}</p>
                <p class="selected-food-details">${food.selectedQuantity} x ${food.calories} cal</p>
            </div>
            <button class="remove-btn" onclick="removeFood('${food.uniqueId}')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `,
    )
    .join("")
}

// Update Total
function updateTotal() {
  const total = selectedFoods.reduce((sum, food) => sum + food.calories * food.selectedQuantity, 0)
  totalCalories.textContent = total
  totalSection.style.display = selectedFoods.length > 0 ? "block" : "none"
}

// Make functions globally accessible
window.handleFoodToggle = handleFoodToggle
window.handleQuantityChange = handleQuantityChange
window.removeFood = removeFood
