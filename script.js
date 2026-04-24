function calculateCalories() {
  let activity = document.getElementById("activity").value;
  let time = document.getElementById("time").value;
  let weight = document.getElementById("weight").value;

  if (time === "" || weight === "") {
    document.getElementById("result").innerText = "Please enter all fields!";
    return;
  }

  // Formula: Calories = MET × weight × time / 60
  let calories = (activity * weight * time) / 60;

  document.getElementById("result").innerText =
    "🔥 Calories Burned: " + calories.toFixed(2);
}
