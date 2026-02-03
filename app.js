const tagInput = document.querySelector("#tag-input");
const tagPills = document.querySelector("#tag-pills");
const tags = new Set();

const normalizeTag = (value) => value.trim().replace(/\s+/g, " ");

const renderTag = (tag) => {
  const pill = document.createElement("span");
  pill.className = "tag-pill";
  pill.dataset.tag = tag.toLowerCase();
  pill.textContent = tag;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.setAttribute("aria-label", `Remove ${tag}`);
  removeButton.textContent = "×";
  removeButton.addEventListener("click", () => {
    tags.delete(tag.toLowerCase());
    pill.remove();
  });

  pill.appendChild(removeButton);
  tagPills.appendChild(pill);
};

const addTag = (rawTag) => {
  const tag = normalizeTag(rawTag);
  if (!tag) {
    return;
  }

  const key = tag.toLowerCase();
  if (tags.has(key)) {
    return;
  }

  tags.add(key);
  renderTag(tag);
};

tagInput.addEventListener("keydown", (event) => {
  if (event.key === ",") {
    event.preventDefault();
    addTag(tagInput.value);
    tagInput.value = "";
  }
});

tagInput.addEventListener("blur", () => {
  if (tagInput.value.includes(",")) {
    const parts = tagInput.value.split(",");
    parts.forEach((part) => addTag(part));
    tagInput.value = "";
  }
});

const form = document.querySelector(".food-pair-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (tagInput.value.trim()) {
    addTag(tagInput.value);
    tagInput.value = "";
  }
});
