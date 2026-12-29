(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const passwordInput = $("password");
  const strengthLabel = $("strength-label");
  const strengthFill = $("strength-fill");
  const strengthMeter = $("strength-meter");
  const strengthHint = $("strength-hint");
  const requirementsCount = $("requirements-count");
  const requirementItems = [...document.querySelectorAll("[data-rule]")];
  const rules = {
    length: (value) => value.length >= 12,
    lower: (value) => /[a-z]/.test(value),
    upper: (value) => /[A-Z]/.test(value),
    number: (value) => /[0-9]/.test(value),
    symbol: (value) => /[^A-Za-z0-9]/.test(value)
  };

  function assessPassword(value) {
    const results = Object.fromEntries(Object.entries(rules).map(([key, test]) => [key, test(value)]));
    const passed = Object.values(results).filter(Boolean).length;
    let score = passed;
    if (value.length >= 16) score = Math.min(5, score + 0.5);
    if (/(.)\1{2,}/.test(value)) score = Math.max(0, score - 1);
    if (/^(password|qwerty|letmein|admin|welcome|123456)/i.test(value)) score = 0;
    return { results, passed, score: Math.max(0, Math.min(5, score)) };
  }

  function updateStrength() {
    const value = passwordInput.value;
    if (!value) {
      strengthLabel.textContent = "Waiting for input";
      strengthLabel.dataset.level = "";
      strengthFill.style.width = "0%";
      strengthMeter.setAttribute("aria-valuenow", "0");
      strengthHint.textContent = "Enter a password to see how it measures up.";
      requirementItems.forEach((item) => item.classList.remove("passed"));
      requirementsCount.textContent = "0 / 5 complete";
      return;
    }

    const { results, passed, score } = assessPassword(value);
    requirementItems.forEach((item) => item.classList.toggle("passed", results[item.dataset.rule]));
    requirementsCount.textContent = passed + " / 5 complete";
    const percent = Math.round(score / 5 * 100);
    strengthFill.style.width = percent + "%";
    strengthMeter.setAttribute("aria-valuenow", String(Math.round(score)));
    let level, hint;
    if (score < 2) {
      level = "weak";
      hint = "Too easy to guess. Add length and variety.";
    } else if (score < 4.5) {
      level = "medium";
      hint = "Getting there. Complete more checklist items to improve it.";
    } else {
      level = "strong";
      hint = "Nice work. This password meets the core security checks.";
    }
    strengthLabel.textContent = level.charAt(0).toUpperCase() + level.slice(1);
    strengthLabel.dataset.level = level;
    strengthHint.textContent = hint;
  }

  passwordInput.addEventListener("input", updateStrength);
  $("toggle-password").addEventListener("click", () => {
    const reveal = passwordInput.type === "password";
    passwordInput.type = reveal ? "text" : "password";
    $("toggle-password").setAttribute("aria-label", reveal ? "Hide password" : "Show password");
    $("toggle-password").setAttribute("aria-pressed", String(reveal));
  });

  const lengthInput = $("length");
  lengthInput.addEventListener("input", () => $("length-value").textContent = lengthInput.value);

  function secureRandomInt(max) {
    if (!Number.isInteger(max) || max < 1 || max > 256) throw new Error("Invalid random range.");
    const limit = Math.floor(256 / max) * max;
    const bytes = new Uint8Array(1);
    let value;
    do {
      crypto.getRandomValues(bytes);
      value = bytes[0];
    } while (value >= limit);
    return value % max;
  }

  function shuffle(values) {
    for (let i = values.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      [values[i], values[j]] = [values[j], values[i]];
    }
    return values;
  }

  function generatePassword() {
    if (!window.crypto || typeof crypto.getRandomValues !== "function") {
      throw new Error("Secure password generation is not supported by this browser.");
    }
    const groups = [];
    if ($("include-uppercase").checked) groups.push("ABCDEFGHJKLMNPQRSTUVWXYZ");
    if ($("include-lowercase").checked) groups.push("abcdefghijkmnopqrstuvwxyz");
    if ($("include-numbers").checked) groups.push("23456789");
    if ($("include-symbols").checked) groups.push("!@#$%^&*()-_=+[]{}?");
    if (!groups.length) throw new Error("Select at least one character type.");

    const length = Number(lengthInput.value);
    if (length < groups.length) throw new Error("Increase the length to fit each selected character type.");
    const allCharacters = groups.join("");
    const result = groups.map((group) => group[secureRandomInt(group.length)]);
    while (result.length < length) result.push(allCharacters[secureRandomInt(allCharacters.length)]);
    return shuffle(result).join("");
  }

  $("generate").addEventListener("click", () => {
    const feedback = $("feedback");
    try {
      const generated = generatePassword();
      $("generated-password").textContent = generated;
      $("generated-wrap").hidden = false;
      feedback.textContent = "A new password was generated on this device.";
      feedback.style.color = "var(--green)";
    } catch (error) {
      feedback.textContent = error.message;
      feedback.style.color = "var(--red)";
    }
  });

  $("copy-password").addEventListener("click", async () => {
    const value = $("generated-password").textContent;
    const feedback = $("feedback");
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      feedback.textContent = "Copied to clipboard.";
      feedback.style.color = "var(--green)";
    } catch {
      feedback.textContent = "Clipboard access unavailable. Select and copy the password manually.";
      feedback.style.color = "var(--red)";
    }
  });

  updateStrength();
})();