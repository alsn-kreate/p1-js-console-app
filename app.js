
const readline = require("readline-sync");


let symptoms = [
  { name: "Cramps", severity: 5 },
  { name: "Back pain", severity: 4 },
  { name: "Bloating", severity: 3 }
];

let medications = [
  { name: "Ibuprofen", purpose: "Pain relief", dose: "200-400mg" },
  { name: "Paracetamol", purpose: "General pain", dose: "500mg" }
];

let pcosSymptoms = [
  { name: "Irregular periods", severity: 7 },
  { name: "Acne", severity: 4 },
  { name: "Hair thinning", severity: 5 }
];

let emotionalChanges = [
  { name: "Mood swings", intensity: 6 },
  { name: "Irritability", intensity: 5 },
  { name: "Fatigue", intensity: 4 }
];

// ---------------- Functions ----------------
function showMainMenu() {
  console.log("\n=== Educare for Women App ===");
  console.log("1. Symptoms Management");
  console.log("2. Medications Management");
  console.log("3. PCOS Symptoms Management");
  console.log("4. Emotional Changes Management");
  console.log("5. Exit");

  let choice = readline.question("Choose a number (1-5): ").trim();

  switch (choice) {
    case "1":
      manageData(symptoms, "Symptom", "severity");
      break;
    case "2":
      manageMedication();
      break;
    case "3":
      manageData(pcosSymptoms, "PCOS symptom", "severity");
      break;
    case "4":
      manageData(emotionalChanges, "Emotional change", "intensity");
      break;
    case "5":
      console.log("Goodbye! Stay healthy ❤️");
      return;
    default:
      console.log("Invalid input. Please enter 1-5.");
  }

  showMainMenu(); 
}

function manageData(array, label, numericProp) {
  console.log(`\n--- ${label} Management ---`);
  console.log("1. View all");
  console.log("2. Add");
  console.log("3. Update");
  console.log("4. Remove");
  console.log("5. Search");
  console.log("6. Back to Main Menu");

  let choice = readline.question("Enter a number (1-6): ").trim();

  switch (choice) {
    case "1":
      if (array.length === 0) console.log(`No ${label.toLowerCase()}s found.`);
      else array.forEach((item, index) =>
        console.log(`${index + 1}. ${item.name} ${numericProp ? `(${numericProp}: ${item[numericProp]})` : ""}`)
      );
      break;

    case "2":
      let name = readline.question(`Enter ${label} name: `).trim();
      if (!name) { console.log("Invalid input. Try again."); break; }
      if (numericProp) {
        let value = readline.questionInt(`Enter ${numericProp} (1-10): `);
        if (value >= 1 && value <= 10) array.push({ name, [numericProp]: value });
        else console.log("Invalid numeric input. Try again.");
      } else {
        array.push({ name });
      }
      break;

    case "3":
      if (array.length === 0) { console.log("Nothing to update."); break; }
      let updateIndex = readline.questionInt(`Enter number of ${label} to update: `);
      if (updateIndex >= 1 && updateIndex <= array.length) {
        let newName = readline.question("Enter new name: ").trim();
        if (!newName) { console.log("Invalid input. Update canceled."); break; }
        if (numericProp) {
          let newValue = readline.questionInt(`Enter new ${numericProp} (1-10): `);
          if (newValue >= 1 && newValue <= 10) array[updateIndex - 1] = { name: newName, [numericProp]: newValue };
          else console.log("Invalid numeric value. Update canceled.");
        } else {
          array[updateIndex - 1].name = newName;
        }
      } else console.log("Invalid number.");
      break;

    case "4":
      if (array.length === 0) { console.log("Nothing to remove."); break; }
      let removeIndex = readline.questionInt(`Enter number of ${label} to remove: `);
      if (removeIndex >= 1 && removeIndex <= array.length) {
        console.log(`${array[removeIndex - 1].name} removed.`);
        array.splice(removeIndex - 1, 1);
      } else console.log("Invalid number.");
      break;

    case "5":
      let term = readline.question("Enter keyword to search: ").trim().toLowerCase();
      if (!term) { console.log("Invalid input."); break; }
      let found = array.filter(item => item.name.toLowerCase().includes(term));
      if (found.length > 0) {
        console.log("Found items:");
        found.forEach(item => console.log(`- ${item.name} ${numericProp ? `(${numericProp}: ${item[numericProp]})` : ""}`));
      } else console.log("No matching items found.");
      break;

    case "6":
      return;
    default:
      console.log("Invalid input. Try again.");
  }

  manageData(array, label, numericProp);
}

function manageMedication() {
  console.log("\n--- Medications Management ---");
  console.log("1. View all");
  console.log("2. Add");
  console.log("3. Update");
  console.log("4. Remove");
  console.log("5. Search");
  console.log("6. Back to Main Menu");

  let choice = readline.question("Enter a number (1-6): ").trim();

  switch (choice) {
    case "1":
      if (medications.length === 0) console.log("No medications found.");
      else medications.forEach((m, i) => console.log(`${i + 1}. ${m.name} - Purpose: ${m.purpose}, Dose: ${m.dose}`));
      break;
    case "2":
      let name = readline.question("Enter medication name: ").trim();
      let purpose = readline.question("Enter purpose: ").trim();
      let dose = readline.question("Enter dose: ").trim();
      if (name && purpose && dose) medications.push({ name, purpose, dose });
      else console.log("Invalid input. Try again.");
      break;
    case "3":
      if (medications.length === 0) { console.log("Nothing to update."); break; }
      let updateIndex = readline.questionInt("Enter number of medication to update: ");
      if (updateIndex >= 1 && updateIndex <= medications.length) {
        let newName = readline.question("Enter new name: ").trim();
        let newPurpose = readline.question("Enter new purpose: ").trim();
        let newDose = readline.question("Enter new dose: ").trim();
        if (newName && newPurpose && newDose) medications[updateIndex - 1] = { name: newName, purpose: newPurpose, dose: newDose };
        else console.log("Invalid input. Update canceled.");
      } else console.log("Invalid number.");
      break;
    case "4":
      if (medications.length === 0) { console.log("Nothing to remove."); break; }
      let removeIndex = readline.questionInt("Enter number of medication to remove: ");
      if (removeIndex >= 1 && removeIndex <= medications.length) {
        console.log(`${medications[removeIndex - 1].name} removed.`);
        medications.splice(removeIndex - 1, 1);
      } else console.log("Invalid number.");
      break;
    case "5":
      let term = readline.question("Enter keyword to search: ").trim().toLowerCase();
      if (!term) { console.log("Invalid input."); break; }
      let found = medications.filter(m => m.name.toLowerCase().includes(term) || (m.purpose && m.purpose.toLowerCase().includes(term)));
      if (found.length > 0) found.forEach(m => console.log(`- ${m.name} - Purpose: ${m.purpose}, Dose: ${m.dose}`));
      else console.log("No matching medications found.");
      break;
    case "6":
      return;
    default:
      console.log("Invalid input. Try again.");
  }

  manageMedication();
}


showMainMenu();
