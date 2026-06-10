const STORAGE_KEY = 'daily-rem-pet.tasks';

const petButton = document.getElementById('petButton');
const moodBubble = document.getElementById('moodBubble');
const taskDialog = document.getElementById('taskDialog');
const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const clearDoneButton = document.getElementById('clearDoneButton');
const hoverTodoList = document.getElementById('hoverTodoList');
const editorTodoList = document.getElementById('editorTodoList');
const taskSummary = document.getElementById('taskSummary');
const addFromPopover = document.getElementById('addFromPopover');
const closeButton = document.getElementById('closeButton');

let tasks = loadTasks();
let happyTimer;
let dragState = null;
let suppressNextClick = false;

function todayKey() {
  return new Date().toLocaleDateString('zh-CN');
}

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved.date === todayKey() && Array.isArray(saved.tasks)) {
      return saved.tasks;
    }
  } catch {
    // Ignore malformed localStorage and start fresh.
  }

  return [
    { id: crypto.randomUUID(), title: '写下今天最重要的一件事', done: false }
  ];
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    date: todayKey(),
    tasks
  }));
}

function taskCounts() {
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  return { total, done, open: total - done };
}

function updateMood() {
  const { total, done, open } = taskCounts();
  if (total === 0) {
    moodBubble.textContent = '今天很清爽呢';
  } else if (open === 0) {
    moodBubble.textContent = '全部完成，太棒啦';
  } else if (done > 0) {
    moodBubble.textContent = `已完成 ${done} 件，继续加油`;
  } else {
    moodBubble.textContent = `还有 ${open} 件待办`;
  }

  taskSummary.textContent = total === 0
    ? '今天还没有待办。'
    : `${done}/${total} 已完成`;
}

function makeTaskItem(task, mode) {
  const item = document.createElement('li');
  item.className = `todo-item${task.done ? ' done' : ''}`;

  const check = document.createElement('button');
  check.className = 'todo-check';
  check.type = 'button';
  check.title = task.done ? '标记为未完成' : '完成这件事';
  check.setAttribute('aria-label', check.title);
  check.textContent = '✓';
  check.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleTask(task.id);
  });

  const title = document.createElement('span');
  title.className = 'todo-title';
  title.textContent = task.title;

  const remove = document.createElement('button');
  remove.className = 'delete-task';
  remove.type = 'button';
  remove.title = '删除';
  remove.setAttribute('aria-label', '删除');
  remove.textContent = '×';
  remove.hidden = mode !== 'editor';
  remove.addEventListener('click', (event) => {
    event.stopPropagation();
    tasks = tasks.filter((itemTask) => itemTask.id !== task.id);
    persistAndRender();
  });

  item.append(check, title, remove);
  return item;
}

function renderList(container, mode) {
  container.replaceChildren();

  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty-state';
    empty.textContent = mode === 'compact'
      ? '点击雷姆添加今天的计划。'
      : '把今天想完成的事情加进来吧。';
    container.append(empty);
    return;
  }

  const orderedTasks = [...tasks].sort((a, b) => Number(a.done) - Number(b.done));
  orderedTasks.forEach((task) => container.append(makeTaskItem(task, mode)));
}

function render() {
  renderList(hoverTodoList, 'compact');
  renderList(editorTodoList, 'editor');
  updateMood();
}

function persistAndRender() {
  saveTasks();
  render();
}

function addTask() {
  const title = taskInput.value.trim();
  if (!title) {
    taskInput.focus();
    return;
  }

  tasks.push({
    id: crypto.randomUUID(),
    title,
    done: false
  });
  taskInput.value = '';
  persistAndRender();
  taskInput.focus();
}

function toggleTask(id) {
  const task = tasks.find((item) => item.id === id);
  if (!task) return;

  task.done = !task.done;
  persistAndRender();

  if (task.done) {
    celebrate();
  }
}

function celebrate() {
  window.clearTimeout(happyTimer);
  petButton.classList.add('happy');
  moodBubble.textContent = '做得好，雷姆很开心';
  happyTimer = window.setTimeout(() => {
    petButton.classList.remove('happy');
    updateMood();
  }, 2500);
}

function openDialog() {
  if (!taskDialog.open) {
    taskDialog.showModal();
  }
  setTimeout(() => taskInput.focus(), 20);
}

petButton.addEventListener('pointerdown', async (event) => {
  if (event.button !== 0) return;

  const [windowX, windowY] = await window.remPet.getPosition();
  dragState = {
    pointerId: event.pointerId,
    startScreenX: event.screenX,
    startScreenY: event.screenY,
    windowX,
    windowY,
    dragging: false
  };
  petButton.setPointerCapture(event.pointerId);
});

petButton.addEventListener('pointermove', (event) => {
  if (!dragState || dragState.pointerId !== event.pointerId) return;

  const deltaX = event.screenX - dragState.startScreenX;
  const deltaY = event.screenY - dragState.startScreenY;
  if (!dragState.dragging && Math.hypot(deltaX, deltaY) < 4) {
    return;
  }

  dragState.dragging = true;
  suppressNextClick = true;
  window.remPet.setPosition(dragState.windowX + deltaX, dragState.windowY + deltaY);
});

petButton.addEventListener('pointerup', (event) => {
  if (dragState?.pointerId === event.pointerId) {
    petButton.releasePointerCapture(event.pointerId);
    dragState = null;
  }
});

petButton.addEventListener('pointercancel', () => {
  dragState = null;
});

petButton.addEventListener('click', (event) => {
  if (suppressNextClick) {
    event.preventDefault();
    suppressNextClick = false;
    return;
  }

  openDialog();
});
addFromPopover.addEventListener('click', openDialog);
addTaskButton.addEventListener('click', addTask);
clearDoneButton.addEventListener('click', () => {
  tasks = tasks.filter((task) => !task.done);
  persistAndRender();
});
closeButton.addEventListener('click', () => {
  window.remPet.close();
});

taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addTask();
  }
});

render();
