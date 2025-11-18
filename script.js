const form = document.getElementById("create-todo-form");
const inputTask = document.getElementById("description");
const inputTag = document.getElementById("description-2");
const tasksContainer = document.getElementById("tasks-container");
const completedCountEl = document.getElementById("completed-count");
const removeCompletedBtn = document.getElementById("remove-completed");

let tasks = [];

// Carrega do localStorage + adiciona 3 tarefas automáticas
function loadTasks() {
    const saved = localStorage.getItem("tasks");

    if (saved) {
        tasks = JSON.parse(saved);
    } else {
        // Cria 3 tarefas iniciais (1 concluída)
        tasks = [
            {
                id: Date.now() + 1,
                title: "Estudar JavaScript",
                tag: "Estudo",
                date: new Date(),
                completed: false
            },
            {
                id: Date.now() + 2,
                title: "Organizar mesa",
                tag: "Casa",
                date: new Date(),
                completed: false
            },
            {
                id: Date.now() + 3,
                title: "Ler 10 páginas",
                tag: "Leitura",
                date: new Date(),
                completed: true
            }
        ];

        // Salva imediatamente a lista inicial
        saveTasks();
    }
}

// Salva no localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Formata a data
function formatDate(date) {
    return new Date(date).toLocaleDateString('pt-BR');
}

// Atualiza contador de concluídas
function updateCompletedCounter() {
    const count = tasks.filter(t => t.completed).length;
    completedCountEl.textContent = count;
}

// Renderiza tarefas
function renderTasks() {
    tasksContainer.innerHTML = "";

    const ordered = [
        ...tasks.filter(t => !t.completed),
        ...tasks.filter(t => t.completed)
    ];

    ordered.forEach(task => {
        const taskDiv = document.createElement("div");
        taskDiv.className = "task" + (task.completed ? " completed" : "");
        taskDiv.dataset.id = task.id;

        const left = document.createElement("div");
        left.className = "task-left";

        const title = document.createElement("p");
        title.className = "task-title";
        title.textContent = task.title;

        const infoContainer = document.createElement("div");
        infoContainer.className = "task-info";

        const tag = document.createElement("span");
        tag.className = "task-tag";
        tag.textContent = task.tag || "Sem etiqueta";

        const dateEl = document.createElement("small");
        dateEl.className = "task-date";
        dateEl.textContent = `Criado em: ${formatDate(task.date)}`;

        infoContainer.appendChild(tag);
        infoContainer.appendChild(dateEl);

        left.appendChild(title);
        left.appendChild(infoContainer);

        const right = document.createElement("div");

        const btn = document.createElement("button");
        btn.className = "complete-btn";

        if (task.completed) {
            btn.classList.add("icon");
            btn.disabled = true;
        } else {
            btn.textContent = "Concluir";
            btn.addEventListener("click", () => handleComplete(task.id));
        }

        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-task-btn";
        removeBtn.textContent = "X";
        removeBtn.addEventListener("click", () => removeTask(task.id));

        right.appendChild(btn);
        right.appendChild(removeBtn);

        taskDiv.appendChild(left);
        taskDiv.appendChild(right);

        tasksContainer.appendChild(taskDiv);
    });

    updateCompletedCounter();
}

function removeTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function handleComplete(taskId) {
    const index = tasks.findIndex(t => t.id === taskId);
    if (index === -1) return;

    tasks[index].completed = true;

    const [taskObj] = tasks.splice(index, 1);
    tasks.push(taskObj);

    saveTasks();
    renderTasks();
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = inputTask.value.trim();
    if (!title) return;

    const tag = inputTag.value.trim();

    const newTask = {
        id: Date.now(),
        title,
        tag,
        date: new Date(),
        completed: false
    };

    tasks.unshift(newTask);
    saveTasks();

    inputTask.value = "";
    inputTag.value = "";
    inputTask.focus();

    renderTasks();
});

removeCompletedBtn.addEventListener("click", () => {
    tasks = tasks.filter(t => !t.completed);
    saveTasks();
    renderTasks();
});

loadTasks();
renderTasks();
