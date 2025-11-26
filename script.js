function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function analyzeItem() {
  const itemType = document.getElementById("itemType").value;
  const material = document.getElementById("material").value;
  const condition = document.getElementById("condition").value;
  const fileInput = document.getElementById("itemImage");

  const resultDiv = document.getElementById("analyzerResult");

  if (!fileInput.files.length || !itemType || !material || !condition) {
    resultDiv.innerHTML = `
      <h3>Recommendations</h3>
      <p>Please upload an image and select item type, material, and condition.</p>
    `;
    return;
  }

  let action = "";
  let diyIdeas = [];

  if (condition === "like-new" || condition === "good") {
    action = "Donate to NGO or give to someone in need.";
  } else if (condition === "average") {
    action = "Consider upcycling or donating to centers that accept slightly used clothes.";
  } else {
    action = "Recycle or upcycle – not ideal for direct donation.";
  }

  if (material === "denim") {
    diyIdeas = [
      "Turn into a tote bag or small backpack.",
      "Make patchwork for jackets or bags.",
      "Create coasters or storage organizers."
    ];
  } else if (material === "cotton") {
    diyIdeas = [
      "Convert into reusable cleaning cloths.",
      "Make pillow covers or cushion cases.",
      "Transform into scrunchies or small pouches."
    ];
  } else if (material === "wool") {
    diyIdeas = [
      "Reuse as warm inner lining for jackets.",
      "Make beanies, mittens, or leg warmers.",
      "Convert into pet blankets."
    ];
  } else if (material === "polyester" || material === "mix") {
    diyIdeas = [
      "Use for DIY bags or organizers.",
      "Cut into strips for braids or decorative elements.",
      "Check specialized recycling centers for synthetics."
    ];
  }

  resultDiv.innerHTML = `
    <h3>Recommendations for your item</h3>
    <p><strong>Item:</strong> ${itemType.toUpperCase()} | <strong>Material:</strong> ${material.toUpperCase()} | <strong>Condition:</strong> ${condition.replace("-", " ")}</p>
    <p><strong>Suggested Action:</strong> ${action}</p>
    <p><strong>DIY / Upcycling Ideas:</strong></p>
    <ul>
      ${diyIdeas.map((idea) => `<li>${idea}</li>`).join("")}
    </ul>
    <p><strong>Donation Tip:</strong> For clothes in good condition, explore NGOs listed below in the “NGOs & Map” section.</p>
  `;
}

const chatWindow = document.getElementById("chatWindow");
const chatInput = document.getElementById("chatInput");

function appendMessage(text, sender = "bot") {
  const div = document.createElement("div");
  div.classList.add("message", sender);
  div.textContent = text;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  appendMessage(text, "user");
  chatInput.value = "";

  setTimeout(() => {
    const reply = generateBotReply(text);
    appendMessage(reply, "bot");
  }, 400);
}

function generateBotReply(question) {
  const q = question.toLowerCase();

  if (q.includes("jeans") || q.includes("denim")) {
    return "Denim is great for upcycling! You can turn old jeans into tote bags, shorts, patchwork jackets, or organizers. If the condition is good, consider donating through an NGO near you.";
  }

  if (q.includes("t-shirt") || q.includes("tshirt") || q.includes("shirt")) {
    return "Old t-shirts can become cleaning cloths, pillow covers, crop tops, or reusable shopping bags. If the fabric is still strong and clean, donation is also a good option.";
  }

  if (q.includes("wool") || q.includes("sweater") || q.includes("hoodie")) {
    return "Woolens can be reused as inner linings, made into beanies and gloves, or donated to NGOs that support people in cold regions.";
  }

  if (q.includes("where") && (q.includes("ngo") || q.includes("donate") || q.includes("recycle"))) {
    return "You can scroll down to the 'NGOs & Map' section to see sample NGOs and recycling centers, and use the map to locate nearby places around Gurugram.";
  }

  if (q.includes("how") && q.includes("stylecycle")) {
    return "StyleCycle helps you upload clothing items, analyze their material and condition, and then suggests whether to recycle, donate, or upcycle them with DIY ideas.";
  }

  return "You can ask me things like: 'How can I upcycle old jeans?', 'What to do with a torn t-shirt?', or 'Where can I donate clothes near Gurugram?'.";
}

chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});
