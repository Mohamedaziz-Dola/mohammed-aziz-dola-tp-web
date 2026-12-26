/* ==========================================================================
   Projet 4 : Convertisseur d'unités (longueur, masse, température) et devises
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const CATEGORIES = {
        length: {
            note: "Conversions basées sur le mètre (Système International).",
            units: {
                m: { label: "Mètre (m)", factor: 1 },
                km: { label: "Kilomètre (km)", factor: 1000 },
                cm: { label: "Centimètre (cm)", factor: 0.01 },
                mm: { label: "Millimètre (mm)", factor: 0.001 },
                mi: { label: "Mile (mi)", factor: 1609.344 },
                ft: { label: "Pied (ft)", factor: 0.3048 }
            }
        },
        mass: {
            note: "Conversions basées sur le kilogramme (Système International).",
            units: {
                kg: { label: "Kilogramme (kg)", factor: 1 },
                g: { label: "Gramme (g)", factor: 0.001 },
                mg: { label: "Milligramme (mg)", factor: 0.000001 },
                t: { label: "Tonne (t)", factor: 1000 },
                lb: { label: "Livre (lb)", factor: 0.45359237 },
                oz: { label: "Once (oz)", factor: 0.02834952 }
            }
        },
        temperature: {
            note: "Formules exactes entre Celsius, Fahrenheit et Kelvin.",
            units: {
                C: { label: "Celsius (°C)" },
                F: { label: "Fahrenheit (°F)" },
                K: { label: "Kelvin (K)" }
            }
        },
        currency: {
            note: "Taux indicatifs stockés en JavaScript (base : 1 EUR).",
            // Taux par rapport à 1 EUR
            units: {
                TND: { label: "Dinar tunisien (TND)", rateFromEur: 3.35 },
                EUR: { label: "Euro (EUR)", rateFromEur: 1 },
                USD: { label: "Dollar américain (USD)", rateFromEur: 1.08 },
                GBP: { label: "Livre sterling (GBP)", rateFromEur: 0.85 },
                CAD: { label: "Dollar canadien (CAD)", rateFromEur: 1.48 }
            }
        }
    };

    const tabButtons = document.querySelectorAll(".tab-btn");
    const amountInput = document.getElementById("amount-input");
    const fromSelect = document.getElementById("from-unit");
    const toSelect = document.getElementById("to-unit");
    const swapBtn = document.getElementById("swap-btn");
    const errorMsg = document.getElementById("error-msg");
    const resultValue = document.getElementById("result-value");
    const resultNote = document.getElementById("result-note");

    let currentCategory = "length";

    const numberFormatter = new Intl.NumberFormat("fr-FR", {
        maximumFractionDigits: 4
    });

    function populateUnits(categoryKey) {
        const units = CATEGORIES[categoryKey].units;
        const keys = Object.keys(units);

        fromSelect.innerHTML = "";
        toSelect.innerHTML = "";

        keys.forEach((key) => {
            const optFrom = document.createElement("option");
            optFrom.value = key;
            optFrom.textContent = units[key].label;
            fromSelect.appendChild(optFrom);

            const optTo = document.createElement("option");
            optTo.value = key;
            optTo.textContent = units[key].label;
            toSelect.appendChild(optTo);
        });

        fromSelect.value = keys[0];
        toSelect.value = keys[1] || keys[0];
        resultNote.textContent = CATEGORIES[categoryKey].note;
        convert();
    }

    function convertTemperature(value, from, to) {
        let celsius = value;
        if (from === "F") celsius = (value - 32) * (5 / 9);
        if (from === "K") celsius = value - 273.15;

        if (to === "C") return celsius;
        if (to === "F") return celsius * (9 / 5) + 32;
        return celsius + 273.15;
    }

    function convert() {
        const raw = amountInput.value.trim().replace(",", ".");
        if (raw === "") {
            errorMsg.textContent = "Veuillez saisir une valeur à convertir.";
            resultValue.textContent = "—";
            return;
        }

        const numericValue = Number(raw);
        if (Number.isNaN(numericValue) || !Number.isFinite(numericValue)) {
            errorMsg.textContent = "Entrée invalide : veuillez saisir un nombre valide.";
            resultValue.textContent = "—";
            return;
        }

        errorMsg.textContent = "";
        const from = fromSelect.value;
        const to = toSelect.value;
        const units = CATEGORIES[currentCategory].units;
        let converted = 0;

        if (currentCategory === "temperature") {
            converted = convertTemperature(numericValue, from, to);
        } else if (currentCategory === "currency") {
            const valueInEur = numericValue / units[from].rateFromEur;
            converted = valueInEur * units[to].rateFromEur;
        } else {
            const baseValue = numericValue * units[from].factor;
            converted = baseValue / units[to].factor;
        }

        resultValue.textContent =
            numberFormatter.format(numericValue) +
            " " +
            from +
            " = " +
            numberFormatter.format(converted) +
            " " +
            to;
    }

    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            tabButtons.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");
            currentCategory = btn.dataset.category;
            populateUnits(currentCategory);
        });
    });

    swapBtn.addEventListener("click", () => {
        const temp = fromSelect.value;
        fromSelect.value = toSelect.value;
        toSelect.value = temp;
        convert();
    });

    amountInput.addEventListener("input", convert);
    fromSelect.addEventListener("change", convert);
    toSelect.addEventListener("change", convert);

    populateUnits(currentCategory);
});
