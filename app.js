// Mock recipes database
const PRELOADED_RECIPES = [
  {
    id: 1,
    title: "Pasta Carbonara Italiana",
    time: "20 min",
    difficulty: "Fácil",
    ingredients: [
      "200g de pasta (spaghetti o rigatoni) [Sustituto: tallarines o plumas]",
      "100g de guanciale o panceta [Sustituto: tocino ahumado o bacon]",
      "2 huevos enteros y 2 yemas",
      "75g de queso Pecorino Romano o Parmesano rallado [Sustituto: queso curado rallado]",
      "Pimienta negra recién molida",
      "Sal para el agua de la pasta"
    ],
    steps: [
      "¡Hola chef! Vamos a preparar esta delicia de pasta. Primero, busca esa olla grande y linda que tienes guardada por ahí. Cuando la tengas lista, di 'siguiente'.",
      "¡Excelente! Ahora vierte bastante agua fresca en la olla. Tómate tu tiempo. Cuando esté llena, di 'siguiente'.",
      "¡Perfecto! Coloca la olla en la hornalla a fuego fuerte y espera a que empiece a hervir. Di 'siguiente' cuando esté burbujeando alegremente.",
      "¡Genial, ya está hirviendo! Agrégale un buen puñado de sal al agua. Cuando esté listo, di 'siguiente' para echar la pasta.",
      "Con mucho cuidado de no quemarte, echa la pasta al agua. Revuélvela un poquito para que no se pegue. Di 'siguiente' cuando la pasta esté adentro.",
      "¡Estupendo! Acabas de echar los fideos. Iniciaré automáticamente un temporizador de 1 minuto y te avisaré apenas estén listos para que no se te pasen. Mientras tanto, di 'siguiente' para empezar con la panceta.",
      "En una sartén grande a fuego medio, echa la panceta o guanciale cortado en dados. Queremos que se dore despacito y quede bien crujiente. Cuando esté dorada, di 'siguiente'.",
      "¡Uff, qué olorcito! Apaga el fuego de la sartén y déjala descansar. Ahora, busca un bol mediano. Di 'siguiente' cuando lo tengas a mano.",
      "En ese bol, bate con mucho cariño los huevos enteros, las yemas y todo el queso rallado. Añádele una buena lluvia de pimienta negra molida. Cuando tengas esa crema lista, di 'siguiente'.",
      "Volvamos a la pasta. Si ya terminó el temporizador de 1 minuto y está al dente, apaga el fuego. Pero ¡cuidado! Antes de escurrirla, guarda un vasito del agua caliente. Cuando lo hayas hecho, di 'siguiente'.",
      "Ahora sí, escurre la pasta y échala bien caliente directo en la sartén con la panceta doradita. Revuelve un poco para que se conozcan. Cuando esté lista, di 'siguiente'.",
      "Para terminar, vierte todo lo caliente de la sartén dentro del bol con la crema de huevos y queso. Revuelve rápido y con energía. Agrégale chorritos del agua caliente de la pasta que guardaste para que quede ultra cremosa. ¡Buen provecho!"
    ]
  },
  {
    id: 2,
    title: "Tarta de Manzana Casera",
    time: "60 min",
    difficulty: "Media",
    ingredients: [
      "3 manzanas grandes (reineta o golden) [Sustituto: manzanas rojas o verdes]",
      "1 lámina de masa quebrada [Sustituto: masa de hojaldre o masa casera]",
      "3 huevos medianos",
      "150g de azúcar [Sustituto: 100g de edulcorante o miel]",
      "200ml de crema de leche (nata para cocinar) [Sustituto: leche evaporada]",
      "50g de maicena (almidón de maíz) [Sustituto: harina de trigo común]",
      "Mermelada de albaricoque o melocotón para dar brillo [Sustituto: almíbar o miel]"
    ],
    steps: [
      "¡Vamos a hornear algo delicioso! Primero, precalienta tu horno a 180 grados con calor arriba y abajo para que vaya tomando temperatura.",
      "Toma un molde para tartas, fórralo con la masa quebrada adaptándola con los dedos y pincha la base unas cuantas veces con un tenedor para que no se infle en el horno.",
      "Pela dos de las manzanas con cuidado, quítales el centro, córtalas en pedacitos pequeños y llévalas directo al vaso de tu licuadora.",
      "Ahí mismo en la licuadora, agrega los huevos, la crema de leche, el azúcar y la maicena. Licúa todo muy bien hasta que veas que se formó una mezcla suave y sin ningún grumo.",
      "Vierte esta crema licuada sobre el molde donde preparaste la masa quebrada. Huele riquísimo desde ya.",
      "Pela la última manzana, córtala en láminas bien finitas y colócalas cubriendo toda la superficie en forma de espiral o abanico para que te quede preciosa.",
      "¡Al horno! Lleva la tarta adentro. Se iniciará automáticamente un temporizador de 40 minutos y yo te avisaré en cuanto esté lista. Mientras tanto, puedes ir ordenando la cocina y cuando esté lista, di 'siguiente' para sacarla.",
      "Sácala del horno y, mientras siga calientita, pinta la superficie con un poco de mermelada para que brille como de pastelería profesional. ¡Déjala enfriar antes de desmoldar y disfrutar!"
    ]
  },
  {
    id: 3,
    title: "Empanadas Criollas de Carne",
    time: "45 min",
    difficulty: "Media",
    ingredients: [
      "12 tapas para empanadas (discos de masa) [Sustituto: círculos de hojaldre o masa casera]",
      "250g de carne molida o picada a cuchillo [Sustituto: carne de pollo picada o soja texturizada]",
      "1 cebolla grande picada fina",
      "Media taza de cebolla de verdeo picada [Sustituto: puerro o cebollino]",
      "2 huevos duros (hervidos)",
      "50g de aceitunas verdes sin carozo picadas [Sustituto: pasas de uva o aceitunas negras]",
      "Comino, pimentón dulce, sal y pimienta al gusto",
      "Grasa o aceite para sofreír"
    ],
    steps: [
      "¡Hola! Empecemos con el relleno. Calienta un chorrito de aceite o grasa en una sartén grande y cocina la cebolla picadita hasta que se ponga transparente y tierna.",
      "Agrega la carne molida a la sartén. Usa una cuchara para ir separándola mientras se cocina a fuego fuerte, asegurándote de que quede bien suelta.",
      "Condimenta la carne con sal, pimienta, y dale tu toque especial con una pizca generosa de comino y pimentón dulce. Cocínala 5 minutos más y retírala del fuego.",
      "Deja enfriar la carne un poco. Después, agrégale los huevos duros picados, las aceitunas y la cebolla de verdeo cruda. Revuelve todo para unificar los sabores.",
      "Precalienta tu horno a 200 grados y pon un poquito de aceite en una bandeja para que las empanadas no se peguen.",
      "¡Es hora del repulgue! Coloca una cucharada del relleno en el centro de cada disco de masa. Moja apenas el borde con agua, dobla a la mitad y ciérrala haciendo pliegues con los dedos o un tenedor.",
      "¡Al horno con ellas! Coloca las empanadas en la bandeja. Se iniciará automáticamente un temporizador de 15 minutos y yo te avisaré cuando estén doraditas, crocantes y listas para compartir."
    ]
  }
];

// Recipe Timers Config: Maps recipe ID -> { stepIndex: durationInMinutes }
const RECIPE_TIMERS = {
  1: { 5: 9 },  // Carbonara: Step 6 (index 5) -> 9 minutes
  2: { 6: 40 }, // Tarta de Manzana: Step 7 (index 6) -> 40 minutes
  3: { 6: 15 }  // Empanadas: Step 7 (index 6) -> 15 minutes
};

// App State
let currentRecipe = null;
let currentStepIndex = 0;
let recognition = null;
let isListening = false;
let isSpeaking = false;
let synth = window.speechSynthesis;
let utterance = null;
let wakeLock = null;
let selectedVoice = null;

// Timer State
let timerInterval = null;
let timerDuration = 0;
let timerSecondsRemaining = 0;
let isTimerRunning = false;

// Sound Synthesizer (Web Audio API)
let audioCtx = null;
function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function playAudioFeedback(type) {
  try {
    initAudio();
    if (!audioCtx) return;
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    const now = audioCtx.currentTime;
    
    if (type === 'success') {
      // Gentle double high pitch beep
      osc.frequency.setValueAtTime(600, now);
      gainNode.gain.setValueAtTime(0.08, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
      
      setTimeout(() => {
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        osc2.connect(gain2);
        gain2.connect(audioCtx.destination);
        osc2.frequency.setValueAtTime(800, now + 0.1);
        gain2.gain.setValueAtTime(0.08, now + 0.1);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc2.start(now + 0.1);
        osc2.stop(now + 0.22);
      }, 100);
    } else if (type === 'error') {
      // Lower warning buzzer sound
      osc.frequency.setValueAtTime(180, now);
      gainNode.gain.setValueAtTime(0.12, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'start') {
      // Light rising beep
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.25);
      gainNode.gain.setValueAtTime(0.08, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'alarm') {
      // Classic Digital Alarm Clock "BEEP BEEP" (Mechanical/Electronic Kitchen Buzzer)
      osc.type = 'square';
      osc.frequency.setValueAtTime(880, now); // A5 note
      gainNode.gain.setValueAtTime(0.12, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
      
      setTimeout(() => {
        try {
          if (!audioCtx) return;
          const osc2 = audioCtx.createOscillator();
          const gain2 = audioCtx.createGain();
          osc2.connect(gain2);
          gain2.connect(audioCtx.destination);
          osc2.type = 'square';
          osc2.frequency.setValueAtTime(880, audioCtx.currentTime);
          gain2.gain.setValueAtTime(0.12, audioCtx.currentTime);
          gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
          osc2.start(audioCtx.currentTime);
          osc2.stop(audioCtx.currentTime + 0.08);
        } catch(err){}
      }, 120);
    }
  } catch (e) {
    console.warn("Web Audio API failed or blocked by autoplay policy", e);
  }
}

// DOM Elements
const selectionScreen = document.getElementById("selection-screen");
const cookingScreen = document.getElementById("cooking-screen");
const recipesGrid = document.getElementById("recipes-grid");
const cookingRecipeTitle = document.getElementById("cooking-recipe-title");
const cookingIngredientsList = document.getElementById("cooking-ingredients-list");
const stepNumberBadge = document.getElementById("step-number");
const stepTextBox = document.getElementById("step-text");
const stepCard = document.getElementById("step-card");
const recipeProgressBar = document.getElementById("recipe-progress");
const voiceStatusBadge = document.getElementById("voice-status");
const speechFeedbackText = document.getElementById("speech-feedback");
const micContainer = document.getElementById("mic-container");
const btnToggleMic = document.getElementById("btn-toggle-mic");
const btnPlayPauseRecipe = document.getElementById("btn-play-pause-recipe");
const btnPrevStep = document.getElementById("btn-prev-step");
const btnNextStep = document.getElementById("btn-next-step");
const btnReadAloud = document.getElementById("btn-read-aloud");
const btnBackToCatalog = document.getElementById("btn-back-to-catalog");
const btnWakeLock = document.getElementById("btn-wake-lock");
const customTitleInput = document.getElementById("custom-title");
const customIngredientsInput = document.getElementById("custom-ingredients");
const customStepsInput = document.getElementById("custom-steps");
const btnLoadCustom = document.getElementById("btn-load-custom");
const compatibilityAlert = document.getElementById("compatibility-alert");
const themeToggleBtn = document.getElementById("theme-toggle");

// Checklist DOM Elements
const checklistScreen = document.getElementById("checklist-screen");
const checklistRecipeTitle = document.getElementById("checklist-recipe-title");
const supermarketIngredientsList = document.getElementById("supermarket-ingredients-list");
const btnChecklistBack = document.getElementById("btn-checklist-back");
const btnStartCookingFlow = document.getElementById("btn-start-cooking-flow");
const pantryProgressText = document.getElementById("pantry-progress-text");
const pantryProgressBar = document.getElementById("pantry-progress-bar");

// Timer DOM Elements
const timerCard = document.getElementById("recipe-timer-card");
const timerTimeText = document.getElementById("timer-time");
const timerProgressFill = document.getElementById("timer-progress-fill");
const btnControlTimer = document.getElementById("btn-control-timer");
const btnResetTimer = document.getElementById("btn-reset-timer");
const selectVoiceDropdown = document.getElementById("select-voice");

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
  renderRecipeCatalog();
  setupSpeechRecognition();
  setupEventListeners();
  checkSavedTheme();
  
  loadVoices();
  if (synth && synth.onvoiceschanged !== undefined) {
    synth.onvoiceschanged = loadVoices;
  }
});

// Render Recipe Catalog cards
function renderRecipeCatalog() {
  recipesGrid.innerHTML = "";
  PRELOADED_RECIPES.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";
    card.innerHTML = `
      <div>
        <h4>${recipe.title}</h4>
        <div class="recipe-meta">
          <span><i data-lucide="clock" style="width:14px;height:14px;"></i> ${recipe.time}</span>
          <span><i data-lucide="bar-chart-2" style="width:14px;height:14px;"></i> ${recipe.difficulty}</span>
        </div>
      </div>
      <button class="btn btn-primary btn-sm btn-start-recipe">
        <i data-lucide="play" style="width:12px;height:12px;"></i> Cocinar
      </button>
    `;
    card.addEventListener("click", () => startCooking(recipe));
    recipesGrid.appendChild(card);
  });
  // Refresh newly injected Lucide icons
  if (window.lucide) window.lucide.createIcons();
}

// Start Cooking flow (Supermarket / Pantry Checklist mode)
function startCooking(recipe) {
  currentRecipe = recipe;
  currentStepIndex = 0;
  
  checklistRecipeTitle.textContent = recipe.title;
  supermarketIngredientsList.innerHTML = "";
  
  recipe.ingredients.forEach((ing, index) => {
    const li = document.createElement("li");
    const checkboxId = `super-${index}`;
    
    let displayName = ing;
    let substituteHTML = "";
    if (ing.includes("[Sustituto:")) {
      const parts = ing.split("[Sustituto:");
      displayName = parts[0].trim();
      const subText = parts[1].replace("]", "").trim();
      substituteHTML = `<span class="ingredient-substitute">Sustituto: ${subText}</span>`;
    }
    
    li.innerHTML = `
      <input type="checkbox" id="${checkboxId}">
      <div style="display: flex; flex-direction: column; width: 100%;">
        <label for="${checkboxId}">${displayName}</label>
        ${substituteHTML}
      </div>
    `;
    
    const checkbox = li.querySelector('input');
    const label = li.querySelector('label');
    
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        label.classList.add('checked');
      } else {
        label.classList.remove('checked');
      }
      updatePantryProgress();
    });
    
    li.addEventListener('click', (e) => {
      if (e.target !== checkbox && e.target !== label && !e.target.classList.contains('ingredient-substitute')) {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
      }
    });
    
    supermarketIngredientsList.appendChild(li);
  });
  
  updatePantryProgress();
  
  // Reset collapsible state to collapsed by default
  const supermarketWrapper = document.getElementById("supermarket-ingredients-wrapper");
  if (supermarketWrapper) {
    supermarketWrapper.classList.add("collapsed");
  }
  const checklistChevron = document.getElementById("checklist-chevron");
  if (checklistChevron) {
    checklistChevron.style.transform = "rotate(-90deg)";
  }
  
  selectionScreen.classList.remove("active");
  checklistScreen.classList.add("active");

  // Configurar banner de bienvenida y saludo de voz
  const introBannerText = document.getElementById("checklist-intro-text");
  if (introBannerText) {
    introBannerText.innerHTML = `¡Excelente elección! Veo que has elegido la receta de <strong>${recipe.title}</strong>.`;
  }

  const welcomeText = `Excelente elección. Veo que has elegido la receta de ${recipe.title}.`;
  stopSpeaking();
  const greetingUtterance = new SpeechSynthesisUtterance(welcomeText);
  greetingUtterance.lang = 'es-ES';
  if (selectedVoice) {
    greetingUtterance.voice = selectedVoice;
  } else {
    const voices = synth.getVoices();
    const esVoice = voices.find(v => v.lang.startsWith('es'));
    if (esVoice) greetingUtterance.voice = esVoice;
  }
  synth.speak(greetingUtterance);
  
  playAudioFeedback('start');
}

function updatePantryProgress() {
  if (!currentRecipe) return;
  const total = currentRecipe.ingredients.length;
  const checkboxes = supermarketIngredientsList.querySelectorAll('input[type="checkbox"]');
  let checkedCount = 0;
  checkboxes.forEach(cb => {
    if (cb.checked) checkedCount++;
  });
  
  pantryProgressText.textContent = `Tienes ${checkedCount} de ${total} ingredientes`;
  const percentage = (checkedCount / total) * 100;
  pantryProgressBar.style.width = `${percentage}%`;
}

// Proceed to cooking step-by-step assistant
function startCookingSteps() {
  if (!currentRecipe) return;
  
  cookingRecipeTitle.textContent = currentRecipe.title;
  
  cookingIngredientsList.innerHTML = "";
  const checklistCbs = supermarketIngredientsList.querySelectorAll('input[type="checkbox"]');
  
  currentRecipe.ingredients.forEach((ing, index) => {
    const li = document.createElement("li");
    const checkboxId = `ing-${index}`;
    const isChecked = checklistCbs[index] ? checklistCbs[index].checked : false;
    
    let displayName = ing;
    let substituteHTML = "";
    if (ing.includes("[Sustituto:")) {
      const parts = ing.split("[Sustituto:");
      displayName = parts[0].trim();
      const subText = parts[1].replace("]", "").trim();
      substituteHTML = `<span class="ingredient-substitute">Sustituto: ${subText}</span>`;
    }
    
    li.innerHTML = `
      <input type="checkbox" id="${checkboxId}" ${isChecked ? 'checked' : ''}>
      <div style="display: flex; flex-direction: column; width: 100%;">
        <label for="${checkboxId}" class="${isChecked ? 'checked' : ''}">${displayName}</label>
        ${substituteHTML}
      </div>
    `;
    
    const checkbox = li.querySelector('input');
    const label = li.querySelector('label');
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        label.classList.add('checked');
      } else {
        label.classList.remove('checked');
      }
    });
    
    li.addEventListener('click', (e) => {
      if (e.target !== checkbox && e.target !== label && !e.target.classList.contains('ingredient-substitute')) {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
      }
    });
    
    cookingIngredientsList.appendChild(li);
  });
  
  // Reset collapsible state to collapsed by default
  const cookingIngredientsWrapper = document.getElementById("cooking-ingredients-wrapper");
  if (cookingIngredientsWrapper) {
    cookingIngredientsWrapper.classList.add("collapsed");
  }
  const cookingChevron = document.getElementById("cooking-ingredients-chevron");
  if (cookingChevron) {
    cookingChevron.style.transform = "rotate(-90deg)";
  }
  
  checklistScreen.classList.remove("active");
  cookingScreen.classList.add("active");
  
  updateStepUI();
  playAudioFeedback('start');
  requestWakeLock();
  startListening();
}

// Helper to retrieve the current step text dynamically (handles lock message overrides)
function getCurrentStepText() {
  if (!currentRecipe) return "";
  let text = currentRecipe.steps[currentStepIndex];
  
  // Custom dynamic lock description for Pasta Carbonara step 10 (index 9)
  if (currentRecipe.title.includes("Carbonara") && currentStepIndex === 9 && timerSecondsRemaining > 0) {
    const mins = Math.floor(timerSecondsRemaining / 60);
    const secs = timerSecondsRemaining % 60;
    const timeStr = mins > 0 ? `${mins} minutos y ${secs} segundos` : `${secs} segundos`;
    text = `¡Espera chef! Todavía faltan ${timeStr} para que se cocinen los fideos. Te sugiero esperar a que estén listos antes de seguir. Mientras tanto, puedes limpiar o desocupar la cocina, lavar los trastes o mirar un poco de televisión. ¡Yo te avisaré apenas esté lista la pasta para continuar!`;
  }
  return text;
}

// Update Step Card UI
function updateStepUI() {
  if (!currentRecipe) return;
  
  const stepCount = currentRecipe.steps.length;
  const currentStepText = getCurrentStepText();
  
  stepNumberBadge.textContent = `Paso ${currentStepIndex + 1} de ${stepCount}`;
  stepTextBox.textContent = currentStepText;
  
  // Progress Bar
  const progressPercent = ((currentStepIndex + 1) / stepCount) * 100;
  recipeProgressBar.style.width = `${progressPercent}%`;
  
  // Update control button text
  if (currentStepIndex === 0) {
    btnPrevStep.disabled = true;
    btnPlayPauseRecipe.innerHTML = `<i data-lucide="play"></i> Iniciar`;
  } else {
    btnPrevStep.disabled = false;
    btnPlayPauseRecipe.innerHTML = `<i data-lucide="volume-2"></i> Escuchar`;
  }
  
  const isLocked = isStepLocked();
  btnNextStep.disabled = isLocked;
  
  if (isLocked) {
    btnNextStep.innerHTML = `Bloqueado <i data-lucide="lock"></i>`;
    stepNumberBadge.style.display = "none";
    stepCard.classList.add("waiting-lock-state");
  } else {
    stepNumberBadge.style.display = "inline-block";
    stepCard.classList.remove("waiting-lock-state");
    if (currentStepIndex === stepCount - 1) {
      btnNextStep.innerHTML = `Finalizar <i data-lucide="check"></i>`;
    } else {
      btnNextStep.innerHTML = `Siguiente <i data-lucide="skip-forward"></i>`;
    }
  }
  
  checkForTimer();
  
  if (window.lucide) window.lucide.createIcons();
}

// Speak the current step aloud
function speakCurrentStep() {
  if (!currentRecipe) return;
  
  stopSpeaking();
  
  const textToSpeak = `Paso ${currentStepIndex + 1}. ${getCurrentStepText()}`;
  
  utterance = new SpeechSynthesisUtterance(textToSpeak);
  utterance.lang = 'es-ES';
  
  if (selectedVoice) {
    utterance.voice = selectedVoice;
  } else {
    const voices = synth.getVoices();
    const esVoice = voices.find(v => v.lang.startsWith('es'));
    if (esVoice) utterance.voice = esVoice;
  }
  
  utterance.rate = 1.05; // Slightly faster to feel active
  
  utterance.onstart = () => {
    isSpeaking = true;
    stepCard.classList.add("active-reading");
  };
  
  utterance.onend = () => {
    isSpeaking = false;
    stepCard.classList.remove("active-reading");
  };
  
  utterance.onerror = (e) => {
    console.error("Speech Synthesis Error", e);
    isSpeaking = false;
    stepCard.classList.remove("active-reading");
  };
  
  synth.speak(utterance);
}

function stopSpeaking() {
  if (synth.speaking) {
    synth.cancel();
  }
  isSpeaking = false;
  stepCard.classList.remove("active-reading");
}

// Voice commands logic
function parseVoiceCommand(transcript) {
  const cleanText = transcript.toLowerCase().trim();
  speechFeedbackText.textContent = `Escuché: "${transcript}"`;
  
  if (cleanText.includes("iniciar tiempo") || cleanText.includes("iniciar temporizador") || cleanText.includes("poner tiempo") || cleanText.includes("poner temporizador")) {
    startTimer();
  } else if (cleanText.includes("reiniciar tiempo") || cleanText.includes("reiniciar temporizador")) {
    resetTimer();
  } else if (cleanText.includes("siguiente") || cleanText.includes("avanzar") || cleanText.includes("próximo")) {
    playAudioFeedback('success');
    navigateStep(1);
  } else if (cleanText.includes("anterior") || cleanText.includes("atrás") || cleanText.includes("regresar")) {
    playAudioFeedback('success');
    navigateStep(-1);
  } else if (cleanText.includes("repite") || cleanText.includes("repetir") || cleanText.includes("cómo era")) {
    playAudioFeedback('success');
    speakCurrentStep();
  } else if (cleanText.includes("iniciar") || cleanText.includes("comenzar") || cleanText.includes("leer")) {
    playAudioFeedback('success');
    speakCurrentStep();
  } else if (cleanText.includes("pausa") || cleanText.includes("detener") || cleanText.includes("parar") || cleanText.includes("silencio")) {
    playAudioFeedback('success');
    stopSpeaking();
  } else {
    // Unknown command feedback
    console.log("Comando no reconocido:", cleanText);
  }
}

// Navigate recipe step (direction: 1 = forward, -1 = backward)
function navigateStep(direction) {
  if (!currentRecipe) return;
  
  if (direction === 1 && isStepLocked()) {
    playAudioFeedback('error');
    stopSpeaking();
    const lockWarning = `¡Espera chef! Todavía faltan unos momentos para que se cocinen los fideos. Te sugiero esperar a que estén listos antes de seguir. Mientras tanto, puedes limpiar o desocupar la cocina, lavar los trastes o mirar un poco de televisión. ¡Yo te avisaré apenas esté lista la pasta para continuar!`;
    const lockUtterance = new SpeechSynthesisUtterance(lockWarning);
    lockUtterance.lang = 'es-ES';
    if (selectedVoice) lockUtterance.voice = selectedVoice;
    synth.speak(lockUtterance);
    return;
  }
  
  const nextIndex = currentStepIndex + direction;
  
  if (nextIndex >= 0 && nextIndex < currentRecipe.steps.length) {
    currentStepIndex = nextIndex;
    updateStepUI();
    speakCurrentStep();
  } else if (nextIndex >= currentRecipe.steps.length) {
    // Finished recipe
    stopSpeaking();
    playAudioFeedback('success');
    
    if (typeof confetti === 'function') {
      lanzarConfetti();
    }
    
    setTimeout(() => {
      alert("¡Felicidades! Has completado todos los pasos de la receta. ¡Buen provecho!");
      exitCooking();
    }, 300);
  }
}

function lanzarConfetti() {
  var duration = 3 * 1000;
  var end = Date.now() + duration;
  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.85 }
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.85 }
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());
}

// Exit Cooking mode
function exitCooking() {
  stopSpeaking();
  stopListening();
  releaseWakeLock();
  resetTimerState();
  
  currentRecipe = null;
  cookingScreen.classList.remove("active");
  selectionScreen.classList.add("active");
}

// TIMER MANAGEMENT FUNCTIONS
function checkForTimer() {
  if (!currentRecipe) return;
  
  // Check if this specific recipe and step index has a configured timer
  const recipeTimers = RECIPE_TIMERS[currentRecipe.id];
  if (recipeTimers && recipeTimers[currentStepIndex] !== undefined) {
    const minutes = recipeTimers[currentStepIndex];
    
    // Only setup the timer if it's not already running/active for this step
    // to avoid resetting it if we navigate back and forth.
    if (timerSecondsRemaining === 0 && !isTimerRunning) {
      setupTimer(minutes);
    } else {
      timerCard.classList.remove("hidden");
    }
  } else {
    // If a timer is running from a previous step, keep it visible and running!
    if (isTimerRunning || timerSecondsRemaining > 0) {
      timerCard.classList.remove("hidden");
    } else {
      timerCard.classList.add("hidden");
    }
  }
}

function setupTimer(minutes) {
  timerDuration = minutes * 60;
  timerSecondsRemaining = timerDuration;
  isTimerRunning = false;
  
  updateTimerUI();
  timerCard.classList.remove("hidden");
  startTimer();
}

function updateTimerUI() {
  const mins = Math.floor(timerSecondsRemaining / 60);
  const secs = timerSecondsRemaining % 60;
  
  timerTimeText.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  
  const percentage = (timerSecondsRemaining / timerDuration) * 100;
  timerProgressFill.style.width = `${percentage}%`;
  
  btnControlTimer.innerHTML = isTimerRunning 
    ? `<i data-lucide="pause" style="width:14px;height:14px;"></i> Pausar`
    : `<i data-lucide="play" style="width:14px;height:14px;"></i> Iniciar`;
    
  if (window.lucide) window.lucide.createIcons();
}

function startTimer() {
  if (isTimerRunning) return;
  initAudio();
  
  isTimerRunning = true;
  timerCard.classList.remove("alarm-active");
  updateTimerUI();
  playAudioFeedback('start');
  
  updateStepUI(); // Refresh UI to disable next button if locked
  
  timerInterval = setInterval(() => {
    if (timerSecondsRemaining > 0) {
      timerSecondsRemaining--;
      updateTimerUI();
      
      // Warning beeps on last 5 seconds
      if (timerSecondsRemaining <= 5 && timerSecondsRemaining > 0) {
        playAudioFeedback('success');
      }
    } else {
      triggerTimerAlarm();
    }
  }, 1000);
}

function pauseTimer() {
  if (!isTimerRunning) return;
  clearInterval(timerInterval);
  isTimerRunning = false;
  updateTimerUI();
  playAudioFeedback('error');
}

function resetTimer() {
  pauseTimer();
  timerSecondsRemaining = timerDuration;
  timerCard.classList.remove("alarm-active");
  updateTimerUI();
  updateStepUI();
}

function resetTimerState() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerDuration = 0;
  timerSecondsRemaining = 0;
  isTimerRunning = false;
  timerCard.classList.add("hidden");
  timerCard.classList.remove("alarm-active");
}

function triggerTimerAlarm() {
  clearInterval(timerInterval);
  isTimerRunning = false;
  updateTimerUI();
  
  // Instantly unlock buttons when timer runs out!
  updateStepUI();
  
  timerCard.classList.add("alarm-active");
  
  let alarmBeeps = 0;
  const alarmInterval = setInterval(() => {
    if (alarmBeeps < 5) {
      playAudioFeedback('alarm');
      alarmBeeps++;
    } else {
      clearInterval(alarmInterval);
    }
  }, 700);
  
  stopSpeaking();
  const alertText = `¡Atención chef! El tiempo ha terminado. Revisa la comida para que no se te pase.`;
  const alarmUtterance = new SpeechSynthesisUtterance(alertText);
  alarmUtterance.lang = 'es-ES';
  if (selectedVoice) alarmUtterance.voice = selectedVoice;
  synth.speak(alarmUtterance);
}

// SAFETY STEP LOCK
function isStepLocked() {
  if (!currentRecipe) return false;
  // Step 10 (index 9) for Carbonara is: "Volvamos a la pasta..."
  if (currentRecipe.title.includes("Carbonara") && currentStepIndex === 9 && timerSecondsRemaining > 0) {
    return true;
  }
  return false;
}

// SETUP SPEECH RECOGNITION (Web Speech API)
function setupSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    compatibilityAlert.classList.remove("hidden");
    console.warn("Speech Recognition not supported in this browser");
    return;
  }
  
  recognition = new SpeechRecognition();
  recognition.lang = 'es-ES';
  recognition.continuous = true;
  recognition.interimResults = false;
  
  recognition.onstart = () => {
    isListening = true;
    voiceStatusBadge.textContent = "Escuchando voz...";
    micContainer.classList.add("listening");
  };
  
  recognition.onresult = (event) => {
    const resultIndex = event.resultIndex;
    const transcript = event.results[resultIndex][0].transcript;
    parseVoiceCommand(transcript);
  };
  
  recognition.onerror = (event) => {
    console.error("Speech Recognition Error:", event.error);
    if (event.error === 'not-allowed') {
      voiceStatusBadge.textContent = "Permiso denegado";
      isListening = false;
      micContainer.classList.remove("listening");
      playAudioFeedback('error');
    }
  };
  
  recognition.onend = () => {
    // Auto-restart if we are still cooking and listening should be active
    if (isListening && currentRecipe) {
      console.log("Restarting speech recognition...");
      try {
        recognition.start();
      } catch (err) {
        console.warn("Failed to restart recognition:", err);
      }
    } else {
      isListening = false;
      voiceStatusBadge.textContent = "Micrófono inactivo";
      micContainer.classList.remove("listening");
    }
  };
}

function startListening() {
  if (!recognition) return;
  initAudio(); // Initialize audio context on user interaction
  
  isListening = true;
  try {
    recognition.start();
  } catch (err) {
    console.log("Already listening or error restarting:", err);
  }
}

function stopListening() {
  if (!recognition) return;
  isListening = false;
  try {
    recognition.stop();
  } catch (err) {
    console.log("Error stopping recognition:", err);
  }
}

function toggleMic() {
  if (isListening) {
    stopListening();
    playAudioFeedback('error');
  } else {
    startListening();
    playAudioFeedback('start');
  }
}

// SCREEN WAKE LOCK API
async function requestWakeLock() {
  if ('wakeLock' in navigator) {
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      btnWakeLock.classList.add("active");
      btnWakeLock.querySelector("span").textContent = "Pantalla Fija Activa";
      console.log("Screen Wake Lock is active");
      
      wakeLock.addEventListener('release', () => {
        console.log('Screen Wake Lock was released');
      });
    } catch (err) {
      console.error(`${err.name}, ${err.message}`);
    }
  } else {
    console.warn("Wake lock API not supported on this browser.");
  }
}

function releaseWakeLock() {
  if (wakeLock !== null) {
    wakeLock.release();
    wakeLock = null;
    btnWakeLock.classList.remove("active");
    btnWakeLock.querySelector("span").textContent = "Mantener Encendido";
  }
}

function toggleWakeLock() {
  if (wakeLock) {
    releaseWakeLock();
  } else {
    requestWakeLock();
  }
}

// EVENT LISTENERS SETUP
function setupEventListeners() {
  // Catalog navigation
  btnBackToCatalog.addEventListener("click", exitCooking);
  
  // Checklist navigation
  btnChecklistBack.addEventListener("click", () => {
    checklistScreen.classList.remove("active");
    selectionScreen.classList.add("active");
  });
  
  btnStartCookingFlow.addEventListener("click", startCookingSteps);
  
  // Collapsible Ingredients list logic
  const supermarketToggle = document.getElementById("supermarket-header-toggle");
  if (supermarketToggle) {
    supermarketToggle.addEventListener("click", () => {
      const wrapper = document.getElementById("supermarket-ingredients-wrapper");
      const chevron = document.getElementById("checklist-chevron");
      
      const isCollapsed = wrapper.classList.toggle("collapsed");
      
      if (isCollapsed) {
        chevron.style.transform = "rotate(-90deg)";
      } else {
        chevron.style.transform = "rotate(0deg)";
      }
    });
  }
  
  const cookingIngredientsToggle = document.getElementById("cooking-ingredients-toggle");
  if (cookingIngredientsToggle) {
    cookingIngredientsToggle.addEventListener("click", () => {
      const wrapper = document.getElementById("cooking-ingredients-wrapper");
      const chevron = document.getElementById("cooking-ingredients-chevron");
      
      const isCollapsed = wrapper.classList.toggle("collapsed");
      
      if (isCollapsed) {
        chevron.style.transform = "rotate(-90deg)";
      } else {
        chevron.style.transform = "rotate(0deg)";
      }
    });
  }
  
  // Voice selection dropdown change
  selectVoiceDropdown.addEventListener("change", (e) => {
    const voices = synth.getVoices();
    selectedVoice = voices.find(v => v.name === e.target.value);
  });
  
  // Manual Voice Mic controls
  btnToggleMic.addEventListener("click", toggleMic);
  
  // Manual Cooking controls
  btnPrevStep.addEventListener("click", () => {
    initAudio();
    navigateStep(-1);
  });
  btnNextStep.addEventListener("click", () => {
    initAudio();
    navigateStep(1);
  });
  btnPlayPauseRecipe.addEventListener("click", () => {
    initAudio();
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakCurrentStep();
    }
  });
  btnReadAloud.addEventListener("click", () => {
    initAudio();
    speakCurrentStep();
  });
  
  // Screen Wake lock toggle button
  btnWakeLock.addEventListener("click", toggleWakeLock);
  
  // Timer Manual Controls
  btnControlTimer.addEventListener("click", () => {
    if (isTimerRunning) {
      pauseTimer();
    } else {
      startTimer();
    }
  });
  btnResetTimer.addEventListener("click", resetTimer);
  
  // Theme toggle click
  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    let newTheme = "light";
    if (currentTheme === "light") {
      newTheme = "dark";
      themeToggleBtn.innerHTML = `<i data-lucide="sun"></i>`;
    } else {
      themeToggleBtn.innerHTML = `<i data-lucide="moon"></i>`;
    }
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("chefvoz-theme", newTheme);
    if (window.lucide) window.lucide.createIcons();
  });
}

// Theme storage settings
function checkSavedTheme() {
  const savedTheme = localStorage.getItem("chefvoz-theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (savedTheme === "light") {
    themeToggleBtn.innerHTML = `<i data-lucide="moon"></i>`;
  } else {
    themeToggleBtn.innerHTML = `<i data-lucide="sun"></i>`;
  }
  if (window.lucide) window.lucide.createIcons();
}

function loadVoices() {
  if (!synth) return;
  
  const voices = synth.getVoices();
  let esVoices = voices.filter(voice => voice.lang.startsWith('es'));
  
  if (esVoices.length === 0) {
    esVoices = voices;
  }
  
  selectVoiceDropdown.innerHTML = "";
  
  if (esVoices.length === 0) {
    const opt = document.createElement("option");
    opt.textContent = "No se encontraron voces en tu sistema";
    selectVoiceDropdown.appendChild(opt);
    return;
  }
  
  esVoices.forEach((voice, index) => {
    const opt = document.createElement("option");
    opt.value = voice.name;
    
    let gender = "";
    const nameLower = voice.name.toLowerCase();
    if (nameLower.includes("sabina") || nameLower.includes("helena") || nameLower.includes("lucia") || nameLower.includes("maria") || nameLower.includes("zira") || nameLower.includes("female") || nameLower.includes("mujer") || nameLower.includes("yolanda") || nameLower.includes("monica")) {
      gender = " (Mujer)";
    } else if (nameLower.includes("raul") || nameLower.includes("pablo") || nameLower.includes("david") || nameLower.includes("male") || nameLower.includes("hombre") || nameLower.includes("julio")) {
      gender = " (Hombre)";
    }
    
    opt.textContent = `${voice.name}${gender} [${voice.lang}]`;
    
    if (selectedVoice && selectedVoice.name === voice.name) {
      opt.selected = true;
    } else if (!selectedVoice && (nameLower.includes("helena") || nameLower.includes("google") || nameLower.includes("siri") || index === 0)) {
      opt.selected = true;
      selectedVoice = voice;
    }
    
    selectVoiceDropdown.appendChild(opt);
  });
}
