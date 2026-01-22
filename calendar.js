/* AI Study Planner - Calendar JavaScript */

document.addEventListener('DOMContentLoaded', function() {
  // ===== DOM Elements =====
  const monthYearEl = document.getElementById('month-year');
  const prevMonthBtn = document.getElementById('prev-month');
  const nextMonthBtn = document.getElementById('next-month');
  const calendarGrid = document.getElementById('calendar-grid');
  const selectedDateTitle = document.getElementById('selected-date-title');
  const taskCount = document.getElementById('task-count');
  const calendarTaskList = document.getElementById('calendar-task-list');

  // ===== State =====
  let currentDate = new Date();
  let selectedDate = new Date();

  // ===== Sample Task Data =====
  // In a real app, this would come from localStorage or a backend
  const tasks = generateSampleTasks();

  // ===== Month Names =====
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // ===== Initialize =====
  renderCalendar();
  renderTasks(selectedDate);

  // ===== Event Listeners =====
  prevMonthBtn.addEventListener('click', function() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
  });

  nextMonthBtn.addEventListener('click', function() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
  });

  // ===== Functions =====

  function generateSampleTasks() {
    const today = new Date();
    const tasks = {};

    // Generate tasks for the current month
    const taskTemplates = [
      { title: 'Math – Chapter 5', course: 'math', duration: '45 min', time: '10:00 AM' },
      { title: 'Physics – Wave Motion', course: 'physics', duration: '30 min', time: '2:00 PM' },
      { title: 'Chemistry – Organic Compounds', course: 'chemistry', duration: '45 min', time: '4:00 PM' },
      { title: 'Biology – Cell Division', course: 'biology', duration: '30 min', time: '11:00 AM' },
      { title: 'History – World War II', course: 'history', duration: '40 min', time: '3:00 PM' },
      { title: 'Literature – Shakespeare', course: 'literature', duration: '35 min', time: '5:00 PM' }
    ];

    // Add tasks for today
    const todayKey = formatDateKey(today);
    tasks[todayKey] = [
      { ...taskTemplates[0], status: 'pending' },
      { ...taskTemplates[1], status: 'pending' },
      { ...taskTemplates[2], status: 'pending' }
    ];

    // Add tasks for tomorrow
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowKey = formatDateKey(tomorrow);
    tasks[tomorrowKey] = [
      { ...taskTemplates[3], status: 'pending' },
      { ...taskTemplates[4], status: 'pending' }
    ];

    // Add tasks for day after tomorrow
    const dayAfter = new Date(today);
    dayAfter.setDate(dayAfter.getDate() + 2);
    const dayAfterKey = formatDateKey(dayAfter);
    tasks[dayAfterKey] = [
      { ...taskTemplates[5], status: 'pending' },
      { ...taskTemplates[0], status: 'pending' }
    ];

    // Add some past tasks (completed)
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = formatDateKey(yesterday);
    tasks[yesterdayKey] = [
      { ...taskTemplates[1], status: 'completed' },
      { ...taskTemplates[2], status: 'completed' }
    ];

    // Add tasks scattered throughout the month
    for (let i = 5; i <= 25; i += 3) {
      const date = new Date(today.getFullYear(), today.getMonth(), i);
      const dateKey = formatDateKey(date);
      if (!tasks[dateKey]) {
        const randomTasks = [];
        const numTasks = Math.floor(Math.random() * 3) + 1;
        for (let j = 0; j < numTasks; j++) {
          const template = taskTemplates[Math.floor(Math.random() * taskTemplates.length)];
          randomTasks.push({
            ...template,
            status: date < today ? 'completed' : 'pending'
          });
        }
        tasks[dateKey] = randomTasks;
      }
    }

    return tasks;
  }

  function formatDateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Update header
    monthYearEl.textContent = `${monthNames[month]} ${year}`;

    // Clear grid
    calendarGrid.innerHTML = '';

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    // Today for comparison
    const today = new Date();
    const todayKey = formatDateKey(today);

    // Selected date key
    const selectedKey = formatDateKey(selectedDate);

    // Render previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      const dayEl = createDayElement(day, true, false, false);
      calendarGrid.appendChild(dayEl);
    }

    // Render current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateKey = formatDateKey(date);
      const isToday = dateKey === todayKey;
      const isSelected = dateKey === selectedKey;
      const dayTasks = tasks[dateKey] || [];

      const dayEl = createDayElement(day, false, isToday, isSelected, dayTasks, date);
      calendarGrid.appendChild(dayEl);
    }

    // Render next month days to fill grid
    const totalCells = calendarGrid.children.length;
    const remainingCells = 42 - totalCells; // 6 rows * 7 days
    for (let day = 1; day <= remainingCells; day++) {
      const dayEl = createDayElement(day, true, false, false);
      calendarGrid.appendChild(dayEl);
    }
  }

  function createDayElement(day, isOtherMonth, isToday, isSelected, dayTasks = [], date = null) {
    const dayEl = document.createElement('div');
    dayEl.className = 'calendar-day';

    if (isOtherMonth) {
      dayEl.classList.add('other-month');
    }
    if (isToday) {
      dayEl.classList.add('today');
    }
    if (isSelected) {
      dayEl.classList.add('selected');
    }

    // Day number
    const dayNumber = document.createElement('span');
    dayNumber.className = 'day-number';
    dayNumber.textContent = day;
    dayEl.appendChild(dayNumber);

    // Task indicators
    if (dayTasks.length > 0 && !isOtherMonth) {
      const indicators = document.createElement('div');
      indicators.className = 'day-indicators';

      // Show up to 3 indicators
      const uniqueCourses = [...new Set(dayTasks.map(t => t.course))].slice(0, 3);
      uniqueCourses.forEach(course => {
        const indicator = document.createElement('span');
        indicator.className = `day-indicator ${course}`;
        indicators.appendChild(indicator);
      });

      dayEl.appendChild(indicators);
    }

    // Click handler
    if (!isOtherMonth && date) {
      dayEl.addEventListener('click', function() {
        // Remove selected from all days
        document.querySelectorAll('.calendar-day.selected').forEach(el => {
          el.classList.remove('selected');
        });

        // Add selected to clicked day
        dayEl.classList.add('selected');

        // Update selected date
        selectedDate = date;

        // Render tasks for selected date
        renderTasks(date);
      });
    }

    return dayEl;
  }

  function renderTasks(date) {
    const dateKey = formatDateKey(date);
    const dayTasks = tasks[dateKey] || [];

    // Update title
    const today = new Date();
    const todayKey = formatDateKey(today);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowKey = formatDateKey(tomorrow);

    if (dateKey === todayKey) {
      selectedDateTitle.textContent = "Today's Tasks";
    } else if (dateKey === tomorrowKey) {
      selectedDateTitle.textContent = "Tomorrow's Tasks";
    } else {
      const options = { weekday: 'long', month: 'short', day: 'numeric' };
      selectedDateTitle.textContent = date.toLocaleDateString('en-US', options);
    }

    // Update count
    const taskText = dayTasks.length === 1 ? 'task' : 'tasks';
    taskCount.textContent = `${dayTasks.length} ${taskText}`;

    // Clear list
    calendarTaskList.innerHTML = '';

    if (dayTasks.length === 0) {
      const noTasks = document.createElement('div');
      noTasks.className = 'no-tasks-message';
      noTasks.innerHTML = `
        <span class="emoji">📚</span>
        <p>No tasks scheduled for this day</p>
      `;
      calendarTaskList.appendChild(noTasks);
      return;
    }

    // Render tasks
    dayTasks.forEach(task => {
      const taskItem = document.createElement('div');
      taskItem.className = 'calendar-task-item';

      taskItem.innerHTML = `
        <div class="task-color-bar ${task.course}"></div>
        <div class="task-item-info">
          <div class="task-item-title">${task.title}</div>
          <div class="task-item-time">${task.time} • ${task.duration}</div>
        </div>
        <span class="task-item-status ${task.status}">${task.status === 'completed' ? 'Done' : 'Pending'}</span>
      `;

      calendarTaskList.appendChild(taskItem);
    });
  }
});
