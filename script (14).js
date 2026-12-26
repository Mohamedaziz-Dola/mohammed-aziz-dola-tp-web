/* ==========================================================================
   Projet 3 : Application To-Do List
   - Ajout, suppression, validation et modification des tâches
   - Persistance dans localStorage
   - Filtres (toutes / actives / terminées) et compteur dynamique
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "mad_todo_tasks_v1";

    const form = document.getElementById("todo-form");
    const input = document.getElementById("todo-input");
    const feedback = document.getElementById("feedback");
    const listEl = document.getElementById("todo-list");
    const counterEl = document.getElementById("task-counter");
    const emptyState = document.getElementById("empty-state");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const clearCompletedBtn = document.getElementById("clear-completed");

    let tasks = loadTasks();
    let currentFilter = "all";

    function loadTasks() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (error) {
            return [];
        }
    }

    function saveTasks() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }

    function updateCounter() {
        const remaining = tasks.filter((task) => !task.completed).length;
        counterEl.textContent =
            remaining + (remaining > 1 ? " tâches restantes" : " tâche restante");
    }

    function renderTasks() {
        listEl.innerHTML = "";

        const filteredTasks = tasks.filter((task) => {
            if (currentFilter === "active") return !task.completed;
            if (currentFilter === "completed") return task.completed;
            return true;
        });

        emptyState.classList.toggle("hidden", filteredTasks.length > 0);

        filteredTasks.forEach((task) => {
            const li = document.createElement("li");
            li.className = "todo-item" + (task.completed ? " completed" : "");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;
            checkbox.setAttribute("aria-label", "Marquer comme terminée : " + task.text);
            checkbox.addEventListener("change", () => toggleTask(task.id));

            const span = document.createElement("span");
            span.className = "todo-text";
            span.textContent = task.text;

            const actions = document.createElement("div");
            actions.className = "item-actions";

            const editBtn = document.createElement("button");
            editBtn.type = "button";
            editBtn.className = "btn-action";
            editBtn.textContent = "Modifier";
            editBtn.addEventListener("click", () => startEditTask(task.id, li, span));

            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.className = "btn-action btn-delete";
            deleteBtn.textContent = "Supprimer";
            deleteBtn.addEventListener("click", () => deleteTask(task.id));

            actions.append(editBtn, deleteBtn);
            li.append(checkbox, span, actions);
            listEl.appendChild(li);
        });

        updateCounter();
    }

    function addTask(text) {
        const trimmed = text.trim();
        if (!trimmed) {
            feedback.textContent = "Veuillez saisir une tâche avant d'ajouter.";
            return;
        }
        feedback.textContent = "";
        tasks.unshift({
            id: Date.now(),
            text: trimmed,
            completed: false
        });
        saveTasks();
        renderTasks();
        input.value = "";
        input.focus();
    }

    function toggleTask(id) {
        tasks = tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        saveTasks();
        renderTasks();
    }

    function deleteTask(id) {
        tasks = tasks.filter((task) => task.id !== id);
        saveTasks();
        renderTasks();
    }

    function startEditTask(id, listItem, textSpan) {
        const currentTask = tasks.find((t) => t.id === id);
        if (!currentTask) return;

        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.className = "edit-input";
        editInput.value = currentTask.text;
        editInput.maxLength = 120;

        listItem.replaceChild(editInput, textSpan);
        editInput.focus();

        const commitEdit = () => {
            const updated = editInput.value.trim();
            if (updated) {
                tasks = tasks.map((t) => (t.id === id ? { ...t, text: updated } : t));
                saveTasks();
            }
            renderTasks();
        };

        editInput.addEventListener("blur", commitEdit);
        editInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                commitEdit();
            } else if (event.key === "Escape") {
                renderTasks();
            }
        });
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        addTask(input.value);
    });

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            renderTasks();
        });
    });

    clearCompletedBtn.addEventListener("click", () => {
        tasks = tasks.filter((task) => !task.completed);
        saveTasks();
        renderTasks();
    });

    renderTasks();
});
