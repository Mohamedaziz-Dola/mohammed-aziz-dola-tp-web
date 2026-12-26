/* ==========================================================================
   Projet 5 : Jeu Pierre-Feuille-Ciseaux
   - Partie contre l'ordinateur (premier à 5 points)
   - Mise à jour des scores, animations CSS et historique des manches
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const TARGET_SCORE = 5;
    const CHOICES = ["pierre", "feuille", "ciseaux"];
    const LABELS = {
        pierre: "Pierre",
        feuille: "Feuille",
        ciseaux: "Ciseaux"
    };
    const ICONS = {
        pierre: "\u270A",
        feuille: "\u270B",
        ciseaux: "\u270C"
    };

    const playerScoreEl = document.getElementById("player-score");
    const computerScoreEl = document.getElementById("computer-score");
    const playerChoiceEl = document.getElementById("player-choice-display");
    const computerChoiceEl = document.getElementById("computer-choice-display");
    const resultBanner = document.getElementById("result-banner");
    const roundDetail = document.getElementById("round-detail");
    const choiceButtons = document.querySelectorAll(".choice-btn");
    const resetBtn = document.getElementById("reset-btn");
    const historyList = document.getElementById("history-list");
    const historyEmpty = document.getElementById("history-empty");

    let playerScore = 0;
    let computerScore = 0;
    let gameOver = false;

    function getComputerChoice() {
        const index = Math.floor(Math.random() * CHOICES.length);
        return CHOICES[index];
    }

    function determineWinner(player, computer) {
        if (player === computer) return "draw";
        if (
            (player === "pierre" && computer === "ciseaux") ||
            (player === "feuille" && computer === "pierre") ||
            (player === "ciseaux" && computer === "feuille")
        ) {
            return "win";
        }
        return "lose";
    }

    function animateIcon(element) {
        element.classList.remove("pop");
        void element.offsetWidth;
        element.classList.add("pop");
    }

    function addHistoryEntry(player, computer, outcome) {
        historyEmpty.classList.add("hidden");
        const li = document.createElement("li");
        const outcomeText =
            outcome === "win" ? "Gagné" : outcome === "lose" ? "Perdu" : "Égalité";
        li.textContent =
            "Vous : " +
            LABELS[player] +
            " vs Ordinateur : " +
            LABELS[computer] +
            " — " +
            outcomeText;
        historyList.prepend(li);
    }

    function playRound(playerChoice) {
        if (gameOver) return;

        const computerChoice = getComputerChoice();
        const outcome = determineWinner(playerChoice, computerChoice);

        playerChoiceEl.textContent = ICONS[playerChoice];
        computerChoiceEl.textContent = ICONS[computerChoice];
        animateIcon(playerChoiceEl);
        animateIcon(computerChoiceEl);

        resultBanner.classList.remove("win", "lose", "draw");
        resultBanner.classList.add(outcome);

        if (outcome === "win") {
            playerScore += 1;
            resultBanner.textContent = "Manche gagnée !";
            roundDetail.textContent =
                LABELS[playerChoice] + " bat " + LABELS[computerChoice] + ".";
        } else if (outcome === "lose") {
            computerScore += 1;
            resultBanner.textContent = "Manche perdue !";
            roundDetail.textContent =
                LABELS[computerChoice] + " bat " + LABELS[playerChoice] + ".";
        } else {
            resultBanner.textContent = "Égalité !";
            roundDetail.textContent =
                "Vous avez tous les deux choisi " + LABELS[playerChoice] + ".";
        }

        playerScoreEl.textContent = String(playerScore);
        computerScoreEl.textContent = String(computerScore);
        addHistoryEntry(playerChoice, computerChoice, outcome);

        if (playerScore >= TARGET_SCORE || computerScore >= TARGET_SCORE) {
            gameOver = true;
            choiceButtons.forEach((btn) => {
                btn.disabled = true;
            });
            resultBanner.textContent =
                playerScore >= TARGET_SCORE
                    ? "Bravo ! Vous avez remporté la partie !"
                    : "L'ordinateur remporte la partie.";
            roundDetail.textContent = "Cliquez sur « Rejouer / Réinitialiser » pour une nouvelle partie.";
        }
    }

    function resetGame() {
        playerScore = 0;
        computerScore = 0;
        gameOver = false;

        playerScoreEl.textContent = "0";
        computerScoreEl.textContent = "0";
        playerChoiceEl.textContent = "?";
        computerChoiceEl.textContent = "?";
        resultBanner.classList.remove("win", "lose", "draw");
        resultBanner.textContent = "Choisissez un coup pour commencer";
        roundDetail.textContent = "Objectif : 5 points";
        historyList.innerHTML = "";
        historyEmpty.classList.remove("hidden");

        choiceButtons.forEach((btn) => {
            btn.disabled = false;
        });
    }

    choiceButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            playRound(btn.dataset.choice);
        });
    });

    resetBtn.addEventListener("click", resetGame);
});
