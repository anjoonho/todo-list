const STORAGE_KEY = "todo_list_st";

const DEFAULT_TODOS = [];

// localStorage에서 일정 불러오기 (없을 시 기본값 사용)
function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return [...DEFAULT_TODOS];
    }
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      return parsed;
    } else {
      return [...DEFAULT_TODOS];
    }
  } catch (error) {
    return [...DEFAULT_TODOS];
  }
}

// localStorage에 현재 일정 상태 저장
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

let todos = loadTodos();

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoMessage = document.getElementById("todo-message");
const todoList = document.getElementById("todo-list");

// 안내 메시지 출력 함수
function showTodoMessage(message) {
  todoMessage.textContent = message;
}

// 일정 목록 렌더링 함수
function renderTodos() {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "todo-item";
    emptyItem.textContent = "등록된 일정이 없습니다.";
    todoList.appendChild(emptyItem);
    return;
  }

  todos.forEach((todo) => {
    const listItem = document.createElement("li");
    listItem.className = "todo-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-item__checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => switchTodoComplete(todo.id));

    const titleSpan = document.createElement("span");
    titleSpan.className = "todo-item__title";
    titleSpan.textContent = todo.title;

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "todo-item__edit-btn";
    editBtn.textContent = "수정";
    editBtn.addEventListener("click", () => editTodo(todo.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "todo-item__delete-btn";
    deleteBtn.textContent = "삭제";
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    listItem.appendChild(checkbox);
    listItem.appendChild(titleSpan);
    listItem.appendChild(editBtn);
    listItem.appendChild(deleteBtn);

    todoList.appendChild(listItem);
  });
}

// 일정 추가 함수
function addTodo(event) {
  event.preventDefault();
  const title = todoInput.value.trim();

  if (!title) {
    showTodoMessage("할 일을 입력해주세요.");
    todoInput.focus();
    return;
  }

  let nextId;

  if (todos.length > 0) {
    const ids = todos.map((item) => item.id);
    const maxId = Math.max(...ids);
    nextId = maxId + 1;
  } else {
    nextId = 1;
  }

  const newTodo = {
    id: nextId,
    title: title,
    completed: false,
  };

  todos.push(newTodo);
  saveTodos();
  todoInput.value = "";
  showTodoMessage("");
  renderTodos();
}

// 일정 완료 상태 변경 함수
function switchTodoComplete(targetId) {
  todos = todos.map((todo) => {
    if (todo.id === targetId) {
      return {
        id: todo.id,
        title: todo.title,
        completed: !todo.completed,
      };
    } else {
      return todo;
    }
  });

  saveTodos();
  renderTodos();
}

// 일정 제목 수정 함수
function editTodo(targetId) {
  const targetTodo = todos.find((todo) => todo.id === targetId);
  if (!targetTodo) {
    return;
  }

  const updatedTitle = window.prompt("수정할 할 일을 입력하세요.", targetTodo.title);
  if (updatedTitle === null) {
    return;
  }

  const editedTitle = updatedTitle.trim();
  if (!editedTitle) {
    showTodoMessage("수정할 할 일은 비워둘 수 없습니다.");
    return;
  }

  todos = todos.map((todo) => {
    if (todo.id === targetId) {
      return {
        id: todo.id,
        title: editedTitle,
        completed: todo.completed,
      };
    } else {
      return todo;
    }
  });
  saveTodos();
  showTodoMessage("");
  renderTodos();
}

// 일정 삭제 함수
function deleteTodo(targetId) {
  todos = todos.filter((todo) => todo.id !== targetId);
  saveTodos();
  renderTodos();
}

// 폼 제출 이벤트 연결 및 초기 렌더링
todoForm.addEventListener("submit", addTodo);
renderTodos();
