const lines = [
  "Kabhi kabhi thoda rukna bhi zaroori hota hai 🤍",
  "Tumhari smile ka wait hai duniya ko 🌸",
  "Sab theek ho jayega, dheere dheere ✨",
  "Aaj nahi toh kal, sukoon zaroor milega 🌙",
  "Old songs jaise – feel hamesha pure hoti hai 🎧"
];

function refreshMood(){
  const random = Math.floor(Math.random() * lines.length);
  document.getElementById("text").innerText = lines[random];
}
