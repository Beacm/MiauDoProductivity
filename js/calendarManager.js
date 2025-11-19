// Calendar Management
let currentCalendarDate = new Date();

function renderCalendar() {
    const calendarTitle = document.getElementById('calendar-title');
    const calendarGrid = document.getElementById('calendar-grid');

    if (!calendarTitle || !calendarGrid) return;

    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();

    // Set calendar title
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    calendarTitle.textContent = `${monthNames[month]} ${year}`;

    // Clear calendar grid
    calendarGrid.innerHTML = '';

    // Add day headers
    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    dayNames.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day-header';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarGrid.appendChild(emptyDay);
    }

    // Add days of the month
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';

        const currentDate = new Date(year, month, day);
        if (currentDate.getTime() === today.getTime()) {
            dayElement.classList.add('today');
        }

        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        dayNumber.textContent = day;
        dayElement.appendChild(dayNumber);

        // Add tasks for this day (only pending ones)
        const dayTasks = document.createElement('div');
        dayTasks.className = 'day-tasks';

        // Find pending tasks and subtasks for this day
        const tasksForDay = [];

        state.projects.forEach(project => {
            project.tareas.forEach(task => {
                // Only show if task is not completed
                if (!task.completada) {
                    const taskDate = new Date(task.fecha_fin);
                    taskDate.setHours(0, 0, 0, 0);

                    if (taskDate.getTime() === currentDate.getTime()) {
                        tasksForDay.push({
                            type: 'task',
                            project: project,
                            task: task,
                            name: task.nombre,
                            color: project.color
                        });
                    }
                }

                task.subtareas.forEach(subtask => {
                    // Only show if subtask is not completed
                    if (!subtask.completada) {
                        const subtaskDate = new Date(subtask.fecha_fin);
                        subtaskDate.setHours(0, 0, 0, 0);

                        if (subtaskDate.getTime() === currentDate.getTime()) {
                            tasksForDay.push({
                                type: 'subtask',
                                project: project,
                                task: task,
                                subtask: subtask,
                                name: subtask.nombre,
                                color: project.color
                            });
                        }
                    }
                });
            });
        });

        // Mostrar máximo 3 tareas, el resto como indicador
        const maxVisibleTasks = 3;
        const visibleTasks = tasksForDay.slice(0, maxVisibleTasks);
        const hiddenTasksCount = tasksForDay.length - maxVisibleTasks;

        visibleTasks.forEach(task => {
            const taskElement = document.createElement('div');
            taskElement.className = 'day-task';
            taskElement.style.backgroundColor = task.color;
            taskElement.textContent = task.name;
            dayTasks.appendChild(taskElement);
        });

        // Agregar indicador de tareas adicionales si hay más de las visibles
        if (hiddenTasksCount > 0) {
            const moreTasksIndicator = document.createElement('div');
            moreTasksIndicator.className = 'more-tasks-indicator';
            moreTasksIndicator.textContent = `+${hiddenTasksCount} más`;
            moreTasksIndicator.setAttribute('data-tasks-count', hiddenTasksCount);
            dayTasks.appendChild(moreTasksIndicator);
        }

        // Add mouse events for tooltip (solo si hay tareas)
        if (tasksForDay.length > 0) {
            dayElement.classList.add('has-tasks');

            dayElement.addEventListener('mouseenter', function (e) {
                showCalendarTooltip(e, currentDate, tasksForDay);
            });

            dayElement.addEventListener('mousemove', function (e) {
                moveCalendarTooltip(e);
            });

            dayElement.addEventListener('mouseleave', function () {
                hideCalendarTooltip();
            });
        }

        dayElement.appendChild(dayTasks);
        calendarGrid.appendChild(dayElement);
    }
}

function showCalendarTooltip(e, date, tasksForDay) {
    const tooltip = document.getElementById('calendar-tooltip');
    const tooltipDate = document.getElementById('tooltip-date');
    const tooltipTasks = document.getElementById('tooltip-tasks');

    // Set date in tooltip
    const dateString = date.toLocaleDateString('es-ES', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    tooltipDate.textContent = dateString.charAt(0).toUpperCase() + dateString.slice(1);

    // Clear previous tasks
    tooltipTasks.innerHTML = '';

    // Mostrar todas las tareas en el tooltip
    let hasTasks = false;

    tasksForDay.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = 'tooltip-task';

        let taskType = '';
        if (task.type === 'task') {
            taskType = '📋';
        } else if (task.type === 'subtask') {
            taskType = '↳';
        }

        taskElement.innerHTML = `
            <div class="tooltip-task-color" style="background: ${task.color}"></div>
            <div class="tooltip-task-content">
                <div class="tooltip-task-name">${taskType} ${task.name}</div>
                <div class="tooltip-task-project">${task.project.nombre}</div>
            </div>
        `;

        taskElement.addEventListener('click', function () {
            state.highlightedProject = task.project.id;
            if (task.type === 'task') {
                state.highlightedTask = task.task.id;
            } else {
                state.highlightedTask = task.task.id;
            }
            openWindow('projects');
            hideCalendarTooltip();
        });

        tooltipTasks.appendChild(taskElement);
        hasTasks = true;
    });

    if (hasTasks) {
        tooltip.style.display = 'block';
        moveCalendarTooltip(e);
    }
}

function moveCalendarTooltip(e) {
    const tooltip = document.getElementById('calendar-tooltip');
    tooltip.style.left = (e.pageX + 10) + 'px';
    tooltip.style.top = (e.pageY + 10) + 'px';
}

function hideCalendarTooltip() {
    const tooltip = document.getElementById('calendar-tooltip');
    tooltip.style.display = 'none';
}

function changeCalendarMonth(direction) {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + direction);
    renderCalendar();
}

function goToToday() {
    currentCalendarDate = new Date();
    renderCalendar();
}