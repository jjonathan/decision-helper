/**
 * Decision Sandbox - Main Script
 * Handles i18n, form logic, rendering, and localStorage persistence
 */

// ============================================
// Translations (i18n)
// ============================================
const translations = {
    en: {
        title: "Decision Sandbox",
        langToggle: "PT-BR",
        modeToggleEdit: "View Mode",
        modeToggleView: "Edit Mode",
        resetBtn: "Reset",
        questionLabel: "What's your question?",
        questionPlaceholder: "e.g., What should I have for lunch?",
        choicesTitle: "Your Choices",
        addChoice: "+ Add Choice",
        removeChoice: "×",
        prosLabel: "Pros",
        consLabel: "Cons",
        addPro: "+ Add Pro",
        addCon: "+ Add Con",
        removeItem: "×",
        prosTitle: "✓ Pros",
        consTitle: "✗ Cons",
        footer: "Decision Sandbox - A tool to help you visualize and compare your options",
        emptyQuestion: "Enter your question above to get started",
        emptyChoices: "Add at least one choice to see the comparison",
        choicePlaceholder: "Choice name",
        proPlaceholder: "Add a pro...",
        conPlaceholder: "Add a con...",
        maxChoices: "Maximum 4 choices reached",
        confirmReset: "Are you sure you want to reset all data?",
        resetTitle: "Reset",
        noChoices: "No choices yet. Add one above!",
        viewModeTitle: "Your Choices"
    },
    "pt-BR": {
        title: "Sandbox de Decisão",
        langToggle: "EN",
        modeToggleEdit: "Modo Visualização",
        modeToggleView: "Modo Edição",
        resetBtn: "Limpar",
        questionLabel: "Qual é sua pergunta?",
        questionPlaceholder: "ex., O que eu deveria comer no almoço?",
        choicesTitle: "Suas Opções",
        addChoice: "+ Adicionar Opção",
        removeChoice: "×",
        prosLabel: "Prós",
        consLabel: "Contras",
        addPro: "+ Adicionar Pró",
        addCon: "+ Adicionar Con",
        removeItem: "×",
        prosTitle: "✓ Prós",
        consTitle: "✗ Contras",
        footer: "Sandbox de Decisão - Uma ferramenta para ajudar você a visualizar e comparar suas opções",
        emptyQuestion: "Digite sua pergunta acima para começar",
        emptyChoices: "Adicione pelo menos uma opção para ver a comparação",
        choicePlaceholder: "Nome da opção",
        proPlaceholder: "Adicionar um pró...",
        conPlaceholder: "Adicionar um contra...",
        maxChoices: "Máximo de 4 opções atingido",
        confirmReset: "Tem certeza que deseja limpar todos os dados?",
        resetTitle: "Limpar",
        noChoices: "Nenhuma opção ainda. Adicione uma acima!",
        viewModeTitle: "Suas Opções"
    }
};

// ============================================
// State Management
// ============================================
let state = {
    question: "",
    choices: [],
    lang: "en",
    mode: "edit"
};

const MAX_CHOICES = 4;

// ============================================
// DOM Elements
// ============================================
const elements = {
    langToggle: document.getElementById("langToggle"),
    modeToggle: document.getElementById("modeToggle"),
    resetBtn: document.getElementById("resetBtn"),
    questionInput: document.getElementById("questionInput"),
    choiceCount: document.getElementById("choiceCount"),
    choicesContainer: document.getElementById("choicesContainer"),
    addChoiceBtn: document.getElementById("addChoiceBtn"),
    editMode: document.getElementById("editMode"),
    viewMode: document.getElementById("viewMode"),
    viewQuestion: document.getElementById("viewQuestion"),
    viewChoicesContainer: document.getElementById("viewChoicesContainer")
};

// ============================================
// Utility Functions
// ============================================
function t(key) {
    return translations[state.lang][key] || key;
}

function saveState() {
    localStorage.setItem("decisionSandbox", JSON.stringify(state));
}

function loadState() {
    const saved = localStorage.getItem("decisionSandbox");
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            state = { ...state, ...parsed };
        } catch (e) {
            console.warn("Failed to parse saved state:", e);
        }
    }

    // Detect browser language if no saved state
    if (!localStorage.getItem("decisionSandbox")) {
        const browserLang = navigator.language || navigator.userLanguage;
        if (browserLang.startsWith("pt")) {
            state.lang = "pt-BR";
        }
    }
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// ============================================
// Language Toggle
// ============================================
function toggleLanguage() {
    state.lang = state.lang === "en" ? "pt-BR" : "en";
    elements.langToggle.textContent = t("langToggle");
    elements.resetBtn.title = t("resetTitle");
    document.documentElement.lang = state.lang;
    updateI18nElements();
    render();
    saveState();
}

// Update all elements with data-i18n attributes
function updateI18nElements() {
    // Update elements with data-i18n
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[state.lang][key]) {
            el.textContent = t(key);
        }
    });

    // Update elements with data-i18n-placeholder
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (translations[state.lang][key]) {
            el.placeholder = t(key);
        }
    });
}

// ============================================
// Mode Toggle
// ============================================
function toggleMode() {
    state.mode = state.mode === "edit" ? "view" : "edit";
    elements.modeToggle.textContent = t(state.mode === "edit" ? "modeToggleEdit" : "modeToggleView");
    render();
    saveState();
}

// ============================================
// Reset
// ============================================
function resetData() {
    if (confirm(t("confirmReset"))) {
        state = {
            question: "",
            choices: [],
            lang: state.lang,
            mode: "edit"
        };
        elements.questionInput.value = "";
        render();
        saveState();
    }
}

// ============================================
// Choice Management
// ============================================
function addChoice() {
    if (state.choices.length >= MAX_CHOICES) {
        alert(t("maxChoices"));
        return;
    }

    const newChoice = {
        id: generateId(),
        name: "",
        pros: [],
        cons: []
    };

    state.choices.push(newChoice);
    render();
    saveState();
}

function removeChoice(id) {
    state.choices = state.choices.filter(c => c.id !== id);
    render();
    saveState();
}

function updateChoiceName(id, name) {
    const choice = state.choices.find(c => c.id === id);
    if (choice) {
        choice.name = name;
        saveState();
    }
}

// ============================================
// Pros & Cons Management
// ============================================
function addItem(choiceId, type) {
    const choice = state.choices.find(c => c.id === choiceId);
    if (choice) {
        choice[type].push({ id: generateId(), text: "" });
        render();
        saveState();
    }
}

function removeItem(choiceId, type, itemId) {
    const choice = state.choices.find(c => c.id === choiceId);
    if (choice) {
        choice[type] = choice[type].filter(item => item.id !== itemId);
        render();
        saveState();
    }
}

function updateItemText(choiceId, type, itemId, text) {
    const choice = state.choices.find(c => c.id === choiceId);
    if (choice) {
        const item = choice[type].find(i => i.id === itemId);
        if (item) {
            item.text = text;
            saveState();
        }
    }
}

// ============================================
// Question Update
// ============================================
function updateQuestion(value) {
    state.question = value;
    saveState();
}

// ============================================
// Rendering
// ============================================
function render() {
    // Update choice count
    elements.choiceCount.textContent = `${state.choices.length}/${MAX_CHOICES}`;

    // Update question input
    elements.questionInput.value = state.question;
    elements.questionInput.placeholder = t("questionPlaceholder");

    // Update view question
    elements.viewQuestion.textContent = state.question || t("emptyQuestion");

    // Toggle mode visibility
    if (state.mode === "edit") {
        elements.editMode.classList.remove("hidden");
        elements.viewMode.classList.add("hidden");
    } else {
        elements.editMode.classList.add("hidden");
        elements.viewMode.classList.remove("hidden");
        renderViewMode();
    }

    // Render edit mode choices
    renderEditModeChoices();

    // Update add button state
    elements.addChoiceBtn.disabled = state.choices.length >= MAX_CHOICES;
    elements.addChoiceBtn.style.opacity = state.choices.length >= MAX_CHOICES ? "0.5" : "1";
}

function renderEditModeChoices() {
    elements.choicesContainer.innerHTML = "";

    if (state.choices.length === 0) {
        elements.choicesContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <p class="empty-state-text">${t("noChoices")}</p>
            </div>
        `;
        return;
    }

    state.choices.forEach(choice => {
        const card = document.createElement("div");
        card.className = "choice-card";
        card.dataset.id = choice.id;

        card.innerHTML = `
            <div class="choice-header">
                <input type="text"
                       class="choice-input"
                       placeholder="${t("choicePlaceholder")}"
                       value="${escapeHtml(choice.name)}"
                       data-id="${choice.id}"
                       data-field="name">
                <button class="remove-choice-btn"
                        title="${t("removeChoice")}"
                        data-id="${choice.id}">
                    ${t("removeChoice")}
                </button>
            </div>

            <div class="pros-cons-section">
                <h4 class="pros-cons-title">${t("prosLabel")}</h4>
                <ul class="pros-list" data-choice-id="${choice.id}" data-type="pros">
                    ${choice.pros.map(pro => renderEditItem(pro, choice.id, "pros")).join("")}
                </ul>
                <button class="btn btn-success btn-small add-item-btn add-item-btn-small"
                        data-choice-id="${choice.id}"
                        data-type="pro">
                    ${t("addPro")}
                </button>
            </div>

            <div class="pros-cons-section">
                <h4 class="pros-cons-title">${t("consLabel")}</h4>
                <ul class="cons-list" data-choice-id="${choice.id}" data-type="cons">
                    ${choice.cons.map(con => renderEditItem(con, choice.id, "cons")).join("")}
                </ul>
                <button class="btn btn-success btn-small add-item-btn add-item-btn-small"
                        data-choice-id="${choice.id}"
                        data-type="con">
                    ${t("addCon")}
                </button>
            </div>
        `;

        elements.choicesContainer.appendChild(card);
    });
}

function renderEditItem(item, choiceId, type) {
    return `
        <li>
            <input type="text"
                   placeholder="${type === "pro" ? t("proPlaceholder") : t("conPlaceholder")}"
                   value="${escapeHtml(item.text)}"
                   data-id="${item.id}"
                   data-choice-id="${choiceId}"
                   data-type="${type}"
                   data-field="text">
            <button class="remove-item-btn"
                    title="${t("removeItem")}"
                    data-id="${item.id}"
                    data-choice-id="${choiceId}"
                    data-type="${type}">
                ${t("removeItem")}
            </button>
        </li>
    `;
}

function renderViewMode() {
    elements.viewChoicesContainer.innerHTML = "";

    if (state.choices.length === 0) {
        elements.viewChoicesContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🤔</div>
                <p class="empty-state-text">${t("emptyChoices")}</p>
            </div>
        `;
        return;
    }

    state.choices.forEach(choice => {
        const card = document.createElement("div");
        card.className = "view-choice-card";

        card.innerHTML = `
            <h3 class="view-choice-title">${escapeHtml(choice.name) || t("emptyQuestion")}</h3>

            ${choice.pros.length > 0 ? `
                <div class="view-section">
                    <h4 class="view-section-title pros">${t("prosTitle")}</h4>
                    <ul class="view-list">
                        ${choice.pros.map(pro => `
                            <li class="pro-item">
                                <span class="pro-icon">✓</span>
                                <span>${escapeHtml(pro.text)}</span>
                            </li>
                        `).join("")}
                    </ul>
                </div>
            ` : ""}

            ${choice.cons.length > 0 ? `
                <div class="view-section">
                    <h4 class="view-section-title cons">${t("consTitle")}</h4>
                    <ul class="view-list">
                        ${choice.cons.map(con => `
                            <li class="con-item">
                                <span class="con-icon">✗</span>
                                <span>${escapeHtml(con.text)}</span>
                            </li>
                        `).join("")}
                    </ul>
                </div>
            ` : ""}
        `;

        elements.viewChoicesContainer.appendChild(card);
    });
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// Event Listeners
// ============================================
function initEventListeners() {
    // Language toggle
    elements.langToggle.addEventListener("click", toggleLanguage);

    // Mode toggle
    elements.modeToggle.addEventListener("click", toggleMode);

    // Reset
    elements.resetBtn.addEventListener("click", resetData);
    elements.resetBtn.title = t("resetTitle");

    // Question input
    elements.questionInput.addEventListener("input", (e) => {
        updateQuestion(e.target.value);
    });

    // Add choice
    elements.addChoiceBtn.addEventListener("click", addChoice);

    // Delegate events for choice cards
    elements.choicesContainer.addEventListener("click", (e) => {
        // Remove choice button
        if (e.target.classList.contains("remove-choice-btn")) {
            const id = e.target.dataset.id;
            removeChoice(id);
        }

        // Add pro/con button
        if (e.target.classList.contains("add-item-btn")) {
            const choiceId = e.target.dataset.choiceId;
            const type = e.target.dataset.type;
            addItem(choiceId, type === "pro" ? "pros" : "cons");
        }

        // Remove item button
        if (e.target.classList.contains("remove-item-btn")) {
            const id = e.target.dataset.id;
            const choiceId = e.target.dataset.choiceId;
            const type = e.target.dataset.type;
            removeItem(choiceId, type, id);
        }
    });

    // Delegate input changes
    elements.choicesContainer.addEventListener("input", (e) => {
        if (e.target.tagName === "INPUT") {
            const id = e.target.dataset.id;
            const choiceId = e.target.dataset.choiceId;
            const type = e.target.dataset.type;
            const field = e.target.dataset.field;
            const value = e.target.value;

            if (field === "name") {
                updateChoiceName(id, value);
            } else if (field === "text") {
                updateItemText(choiceId, type, id, value);
            }
        }
    });
}

// ============================================
// Initialization
// ============================================
function init() {
    loadState();
    document.documentElement.lang = state.lang;
    elements.langToggle.textContent = t("langToggle");
    elements.modeToggle.textContent = t("modeToggleEdit");
    elements.resetBtn.title = t("resetTitle");
    updateI18nElements();
    initEventListeners();
    render();
}

// Start the app
document.addEventListener("DOMContentLoaded", init);