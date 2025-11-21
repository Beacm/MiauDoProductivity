// Pomodoro Timer

function startPomodoro() {
    if (state.pomodoro.isRunning) return;
    
    state.pomodoro.isRunning = true;
    document.getElementById('start-pomodoro').style.display = 'none';
    document.getElementById('pause-pomodoro').style.display = 'inline-block';
    
    state.pomodoro.timerInterval = setInterval(function() {
        state.pomodoro.timeLeft--;
        
        if (state.pomodoro.timeLeft <= 0) {
            clearInterval(state.pomodoro.timerInterval);
            state.pomodoro.isRunning = false;
            
            if (state.pomodoro.isFocus) {
                state.pomodoro.sessionsCompleted++;
                state.pomodoro.totalStudyTime += state.pomodoro.focusTime;
                state.pomodoro.isFocus = false;
                state.pomodoro.timeLeft = state.pomodoro.breakTime;
                alert('¡Sesión de enfoque completada! Tiempo de descanso.');
            } else {
                state.pomodoro.isFocus = true;
                state.pomodoro.timeLeft = state.pomodoro.focusTime;
                alert('¡Descanso completado! Volviendo al modo de enfoque.');
            }
            
            updatePomodoroDisplay();
            
            // Reiniciar automáticamente después de la alerta
            setTimeout(() => {
                startPomodoro();
            }, 100);
            return;
        }
        
        updatePomodoroDisplay();
    }, 1000);
}

function pausePomodoro() {
    if (!state.pomodoro.isRunning) return;
    
    state.pomodoro.isRunning = false;
    clearInterval(state.pomodoro.timerInterval);
    
    document.getElementById('start-pomodoro').style.display = 'inline-block';
    document.getElementById('pause-pomodoro').style.display = 'none';
}

function resetPomodoro() {
    state.pomodoro.isRunning = false;
    clearInterval(state.pomodoro.timerInterval);
    
    // Resetear al tiempo correspondiente según el modo actual
    state.pomodoro.timeLeft = state.pomodoro.isFocus ? state.pomodoro.focusTime : state.pomodoro.breakTime;
    
    document.getElementById('start-pomodoro').style.display = 'inline-block';
    document.getElementById('pause-pomodoro').style.display = 'none';
    
    updatePomodoroDisplay();
}

function updatePomodoroDisplay() {
    // Actualizar display del timer
    const minutes = Math.floor(state.pomodoro.timeLeft / 60);
    const seconds = state.pomodoro.timeLeft % 60;
    
    document.getElementById('timer-display').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Actualizar barra de progreso
    const totalTime = state.pomodoro.isFocus ? state.pomodoro.focusTime : state.pomodoro.breakTime;
    const progress = ((totalTime - state.pomodoro.timeLeft) / totalTime) * 100;
    
    const progressBar = document.getElementById('pomodoro-progress');
    if (progressBar) {
        progressBar.style.width = `${Math.min(progress, 100)}%`;
    }
    
    // Actualizar sesiones completadas
    const sessionsElement = document.getElementById('sessions-completed');
    if (sessionsElement) {
        sessionsElement.textContent = state.pomodoro.sessionsCompleted;
    }
    
    // Actualizar tiempo total de estudio
    const totalStudyElement = document.getElementById('total-study-time');
    if (totalStudyElement) {
        const totalHours = Math.floor(state.pomodoro.totalStudyTime / 3600);
        const totalMinutes = Math.floor((state.pomodoro.totalStudyTime % 3600) / 60);
        totalStudyElement.textContent = 
            `${totalHours.toString().padStart(2, '0')}:${totalMinutes.toString().padStart(2, '0')}`;
    }
    
    // Actualizar indicador de modo (focus/break)
    const modeIndicator = document.getElementById('pomodoro-mode');
    if (modeIndicator) {
        modeIndicator.textContent = state.pomodoro.isFocus ? 'Modo: Enfoque' : 'Modo: Descanso';
    }
}

function openPomodoroSettings() {
    const modal = document.getElementById('pomodoro-settings-modal');
    
    // Convertir segundos a horas y minutos para los inputs
    document.getElementById('focus-minutes').value = Math.floor(state.pomodoro.focusTime / 60);
    document.getElementById('break-minutes').value = Math.floor(state.pomodoro.breakTime / 60);
    
    // Para el tiempo objetivo (target)
    const targetHours = Math.floor(state.pomodoro.targetTime / 3600);
    const targetMinutes = Math.floor((state.pomodoro.targetTime % 3600) / 60);
    document.getElementById('target-hours').value = targetHours;
    document.getElementById('target-minutes').value = targetMinutes;
    
    // Add event listeners to modal buttons
    const closeBtn = modal.querySelector('.close-modal');
    const cancelBtn = modal.querySelector('.btn-secondary');
    const saveBtn = modal.querySelector('.btn-primary');
    
    closeBtn.onclick = () => closeModal('pomodoro-settings-modal');
    cancelBtn.onclick = () => closeModal('pomodoro-settings-modal');
    saveBtn.onclick = savePomodoroSettings;
    
    modal.style.display = 'flex';
}

function savePomodoroSettings() {
    // Obtener valores de focus y break en minutos
    const focusMinutes = parseInt(document.getElementById('focus-minutes').value) || 25;
    const breakMinutes = parseInt(document.getElementById('break-minutes').value) || 5;
    const targetHours = parseInt(document.getElementById('target-hours').value) || 0;
    const targetMinutes = parseInt(document.getElementById('target-minutes').value) || 0;
    
    // Convertir a segundos
    state.pomodoro.focusTime = focusMinutes * 60;
    state.pomodoro.breakTime = breakMinutes * 60;
    state.pomodoro.targetTime = (targetHours * 3600) + (targetMinutes * 60);
    
    // Actualizar el tiempo restante según el modo actual
    state.pomodoro.timeLeft = state.pomodoro.isFocus ? state.pomodoro.focusTime : state.pomodoro.breakTime;
    
    // Si el temporizador estaba corriendo, reiniciarlo con los nuevos tiempos
    if (state.pomodoro.isRunning) {
        pausePomodoro();
    }
    
    closeModal('pomodoro-settings-modal');
    updatePomodoroDisplay();
}

// Función para inicializar el Pomodoro (llamar al cargar la página)
function initPomodoro() {
    // Asegurarse de que los tiempos estén inicializados correctamente
    if (!state.pomodoro.focusTime) state.pomodoro.focusTime = 25 * 60; // 25 minutos por defecto
    if (!state.pomodoro.breakTime) state.pomodoro.breakTime = 5 * 60;  // 5 minutos por defecto
    if (!state.pomodoro.timeLeft) state.pomodoro.timeLeft = state.pomodoro.focusTime;
    
    updatePomodoroDisplay();
}