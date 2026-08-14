/**
 * Anka Shastra — App Controller
 *
 * Binds UI inputs to the calculator engine.
 * Real-time updates on every keystroke / date change.
 */

import { computeFullProfile, getRulingPlanet } from './calculator.js';
import {
  PREDICTIONS,
  PERSONAL_YEAR_THEMES,
  MISSING_NUMBER_MEANINGS,
  YEAR_FORECASTS,
  getCombinationReading,
} from './predictions.js';
import { saveProfile, getAllProfiles, deleteProfile } from './db.js';

// ─── DOM References ─────────────────────────────────────────────────────────

const nameInput = document.getElementById('input-name');
const dayInput = document.getElementById('input-day');
const monthInput = document.getElementById('input-month');
const yearInput = document.getElementById('input-year');
const forecastYearInput = document.getElementById('input-forecast-year');

const sectionResults = document.getElementById('section-results');
const sectionEmpty = document.getElementById('section-empty');

// Core numbers
const elMoolank = document.getElementById('val-moolank');
const elMoolankCompound = document.getElementById('val-moolank-compound');
const elBhagyank = document.getElementById('val-bhagyank');
const elBhagyankCompound = document.getElementById('val-bhagyank-compound');
const elNaamank = document.getElementById('val-naamank');
const elNaamankCompound = document.getElementById('val-naamank-compound');
const elNaamankSystem = document.getElementById('val-naamank-system');

// Planet card
const elPlanetName = document.getElementById('planet-name');
const elPlanetEnglish = document.getElementById('planet-english');
const elPlanetMeaning = document.getElementById('planet-meaning');
const elPlanetDay = document.getElementById('planet-day');
const elPlanetElement = document.getElementById('planet-element');
const elPlanetColor = document.getElementById('planet-color');
const elPlanetGemstone = document.getElementById('planet-gemstone');
const elPlanetMantra = document.getElementById('planet-mantra');

// Predictions
const elPredTitle = document.getElementById('pred-title');
const elPredPersonality = document.getElementById('pred-personality');
const elPredStrengths = document.getElementById('pred-strengths');
const elPredShadows = document.getElementById('pred-shadows');
const elPredCareer = document.getElementById('pred-career');
const elPredHealth = document.getElementById('pred-health');
const elPredRelationships = document.getElementById('pred-relationships');
const elPredSpiritual = document.getElementById('pred-spiritual');

// Combination
const elCombination = document.getElementById('combination-reading');

// Karmic
const elKarmicSection = document.getElementById('karmic-section');
const elKarmicContent = document.getElementById('karmic-content');

// Cycles
const elPersonalYear = document.getElementById('val-personal-year');
const elPersonalYearTheme = document.getElementById('val-personal-year-theme');
const elPersonalYearDesc = document.getElementById('val-personal-year-desc');
const elPersonalMonth = document.getElementById('val-personal-month');
const elPersonalDay = document.getElementById('val-personal-day');

// Forecast
const elForecastYearLabel = document.getElementById('forecast-year-label');
const elForecastRuling = document.getElementById('forecast-ruling');
const elForecastNumber = document.getElementById('forecast-number');
const elForecastOverview = document.getElementById('forecast-overview');
const elForecastCareer = document.getElementById('forecast-career');
const elForecastRelationships = document.getElementById('forecast-relationships');
const elForecastHealth = document.getElementById('forecast-health');
const elForecastCounsel = document.getElementById('forecast-counsel');
const elForecastSection = document.getElementById('section-forecast');

// Grid
const elGrid = document.getElementById('number-grid');
const elMissingNumbers = document.getElementById('missing-numbers');

// Harmony
const elHarmonyMB = document.getElementById('harmony-mb');
const elHarmonyMN = document.getElementById('harmony-mn');
const elHarmonyBN = document.getElementById('harmony-bn');

// Profiles
const btnSave = document.getElementById('btn-save');
const elProfiles = document.getElementById('profiles-list');

// ─── Event Listeners ────────────────────────────────────────────────────────

nameInput.addEventListener('input', recalculate);
dayInput.addEventListener('input', recalculate);
monthInput.addEventListener('input', recalculate);
yearInput.addEventListener('input', recalculate);
forecastYearInput.addEventListener('input', recalculate);

btnSave.addEventListener('click', handleSave);

// Load saved profiles on start
loadProfiles();

// Run initial calculation if inputs have values
recalculate();

// ─── Core Recalculation ─────────────────────────────────────────────────────

function recalculate() {
  const name = nameInput.value.trim();
  const day = parseInt(dayInput.value, 10);
  const month = parseInt(monthInput.value, 10);
  const year = parseInt(yearInput.value, 10);

  // Need at least a valid date to compute
  if (!day || !month || !year || day < 1 || day > 31 || month < 1 || month > 12 || year < 1) {
    sectionResults.classList.add('hidden');
    sectionEmpty.classList.remove('hidden');
    return;
  }

  sectionResults.classList.remove('hidden');
  sectionEmpty.classList.add('hidden');

  try {
    const forecastYear = parseInt(forecastYearInput.value, 10) || null;
    const profile = computeFullProfile(name, day, month, year, forecastYear);
    renderProfile(profile);
  } catch (e) {
    console.error('Calculation error:', e);
  }
}

// ─── Rendering ──────────────────────────────────────────────────────────────

function renderProfile(p) {
  // Core numbers
  elMoolank.textContent = p.moolank.root;
  elMoolankCompound.textContent = p.moolank.compound ? `(${p.moolank.compound})` : '';
  elBhagyank.textContent = p.bhagyank.root;
  elBhagyankCompound.textContent = p.bhagyank.compound ? `(${p.bhagyank.compound})` : '';

  if (p.naamank.root !== 0) {
    elNaamank.textContent = p.naamank.root;
    elNaamankCompound.textContent = p.naamank.compound ? `(${p.naamank.compound})` : '';
    elNaamankSystem.textContent = p.naamank.system === 'katapayadi' ? 'Kaṭapayādi' : 'Chaldean';
  } else {
    elNaamank.textContent = '—';
    elNaamankCompound.textContent = '';
    elNaamankSystem.textContent = 'Enter name';
  }

  // Ruling planet (from Moolank)
  const planet = p.moolankPlanet;
  if (planet) {
    elPlanetName.textContent = planet.sanskrit;
    elPlanetEnglish.textContent = `${planet.transliteration} — ${planet.english}`;
    elPlanetMeaning.textContent = planet.rootMeaning;
    elPlanetDay.textContent = planet.day;
    elPlanetElement.textContent = planet.element;
    elPlanetColor.textContent = planet.color;
    elPlanetGemstone.textContent = planet.gemstone;
    elPlanetMantra.textContent = planet.mantra;
  }

  // Predictions (based on Moolank)
  const pred = PREDICTIONS[p.moolank.root];
  if (pred) {
    elPredTitle.textContent = pred.title;
    elPredPersonality.textContent = pred.personality;
    renderList(elPredStrengths, pred.strengths);
    renderList(elPredShadows, pred.shadows);
    elPredCareer.textContent = pred.career;
    elPredHealth.textContent = pred.health;
    elPredRelationships.textContent = pred.relationships;
    elPredSpiritual.textContent = pred.spiritual;
  }

  // Combination reading
  const combo = getCombinationReading(p.moolank.root, p.bhagyank.root);
  elCombination.textContent = combo || '';
  elCombination.parentElement.style.display = combo ? 'block' : 'none';

  // Karmic debt
  const hasKarma = p.moolankKarmic.hasDebt || p.bhagyankKarmic.hasDebt;
  elKarmicSection.style.display = hasKarma ? 'block' : 'none';
  if (hasKarma) {
    let karmicText = '';
    if (p.moolankKarmic.hasDebt) {
      karmicText += `Moolank Karmic Debt (${p.moolankKarmic.number}): ${p.moolankKarmic.meaning}`;
    }
    if (p.bhagyankKarmic.hasDebt) {
      if (karmicText) karmicText += '\n\n';
      karmicText += `Bhagyank Karmic Debt (${p.bhagyankKarmic.number}): ${p.bhagyankKarmic.meaning}`;
    }
    elKarmicContent.textContent = karmicText;
  }

  // Personal cycles
  elPersonalYear.textContent = p.personalYear.root;
  const yearTheme = PERSONAL_YEAR_THEMES[p.personalYear.root];
  if (yearTheme) {
    elPersonalYearTheme.textContent = yearTheme.theme;
    elPersonalYearDesc.textContent = yearTheme.description;
  }
  elPersonalMonth.textContent = p.personalMonth.root;
  elPersonalDay.textContent = p.personalDay.root;

  // Year forecast
  renderForecast(p);

  // Number grid
  renderGrid(p.grid);

  // Harmony
  renderHarmony(p.harmony);
}

function renderList(el, items) {
  el.innerHTML = '';
  for (const item of items) {
    const li = document.createElement('li');
    li.textContent = item;
    el.appendChild(li);
  }
}

function renderForecast(p) {
  const yearNum = p.forecastPersonalYear.root;
  const forecast = YEAR_FORECASTS[yearNum];

  if (!forecast) {
    elForecastSection.style.display = 'none';
    return;
  }

  elForecastSection.style.display = 'block';
  elForecastYearLabel.textContent = p.forecastYear;
  elForecastRuling.textContent = forecast.ruling;
  elForecastNumber.textContent = yearNum;
  elForecastOverview.textContent = forecast.overview;
  elForecastCareer.textContent = forecast.career;
  elForecastRelationships.textContent = forecast.relationships;
  elForecastHealth.textContent = forecast.health;
  elForecastCounsel.textContent = forecast.counsel;
}

function renderGrid(grid) {
  // Build 3x3 grid with numbers 1-9
  // Layout:  4 9 2
  //          3 5 7
  //          8 1 6
  // (This is the traditional arrangement based on the Vedic magic square)
  const order = [4, 9, 2, 3, 5, 7, 8, 1, 6];

  elGrid.innerHTML = '';
  for (const num of order) {
    const cell = document.createElement('div');
    cell.className = 'grid-cell';
    cell.textContent = num;

    const count = grid.counts[num] || 0;
    if (count === 0) {
      cell.classList.add('grid-missing');
    } else if (count > 1) {
      cell.classList.add('grid-repeated');
      cell.setAttribute('data-count', count);
    } else {
      cell.classList.add('grid-present');
    }

    elGrid.appendChild(cell);
  }

  // Missing number meanings
  elMissingNumbers.innerHTML = '';
  for (const num of grid.missing) {
    const div = document.createElement('div');
    div.className = 'missing-item';
    const meaning = MISSING_NUMBER_MEANINGS[num];
    div.innerHTML = `<span class="missing-num">${num}</span> <span class="missing-text">${meaning}</span>`;
    elMissingNumbers.appendChild(div);
  }
}

function renderHarmony(harmony) {
  if (harmony.moolankBhagyank) {
    const rel = harmony.moolankBhagyank;
    elHarmonyMB.innerHTML = `<span class="harmony-tag harmony-${rel.forward}">${rel.forward}</span> ${rel.label}`;
  } else {
    elHarmonyMB.textContent = '—';
  }

  if (harmony.moolankNaamank) {
    const rel = harmony.moolankNaamank;
    elHarmonyMN.innerHTML = `<span class="harmony-tag harmony-${rel.forward}">${rel.forward}</span> ${rel.label}`;
  } else {
    elHarmonyMN.textContent = 'Enter name to analyze';
  }

  if (harmony.bhagyankNaamank) {
    const rel = harmony.bhagyankNaamank;
    elHarmonyBN.innerHTML = `<span class="harmony-tag harmony-${rel.forward}">${rel.forward}</span> ${rel.label}`;
  } else {
    elHarmonyBN.textContent = 'Enter name to analyze';
  }
}

// ─── Profiles ───────────────────────────────────────────────────────────────

async function handleSave() {
  const name = nameInput.value.trim();
  const day = parseInt(dayInput.value, 10);
  const month = parseInt(monthInput.value, 10);
  const year = parseInt(yearInput.value, 10);

  if (!day || !month || !year) return;

  await saveProfile({ name, day, month, year });
  loadProfiles();
}

async function loadProfiles() {
  const profiles = await getAllProfiles();
  elProfiles.innerHTML = '';

  if (profiles.length === 0) {
    elProfiles.innerHTML = '<div class="profile-empty">No saved profiles</div>';
    return;
  }

  for (const prof of profiles) {
    const div = document.createElement('div');
    div.className = 'profile-item';
    div.innerHTML = `
      <button class="profile-load" data-id="${prof.id}">
        <span class="profile-name">${prof.name || 'Unnamed'}</span>
        <span class="profile-dob">${prof.day}/${prof.month}/${prof.year}</span>
      </button>
      <button class="profile-delete" data-id="${prof.id}" title="Delete">×</button>
    `;

    div.querySelector('.profile-load').addEventListener('click', () => {
      nameInput.value = prof.name || '';
      dayInput.value = prof.day;
      monthInput.value = prof.month;
      yearInput.value = prof.year;
      recalculate();
    });

    div.querySelector('.profile-delete').addEventListener('click', async () => {
      await deleteProfile(prof.id);
      loadProfiles();
    });

    elProfiles.appendChild(div);
  }
}
