/* AI Study Planner - JavaScript */

document.addEventListener('DOMContentLoaded', function() {
  // ===== DOM Elements =====

  // Screens
  const screenWelcome = document.getElementById('screen-welcome');
  const screenCourses = document.getElementById('screen-courses');
  const screenTime = document.getElementById('screen-time');
  const screenHome = document.getElementById('screen-home');

  // Welcome Screen
  const btnGetStarted = document.getElementById('btn-get-started');
  const skipWelcome = document.getElementById('skip-welcome');

  // Courses Screen
  const courseSearch = document.getElementById('course-search');
  const coursesList = document.getElementById('courses-list');
  const courseCards = document.querySelectorAll('.course-card');
  const btnAddCourse = document.getElementById('btn-add-course');
  const btnNextCourses = document.getElementById('btn-next-courses');
  const skipCourses = document.getElementById('skip-courses');

  // Time Screen
  const timeSlider = document.getElementById('time-slider');
  const timeDisplay = document.getElementById('time-display');
  const previewTime = document.getElementById('preview-time');
  const btnFinish = document.getElementById('btn-finish');
  const skipTime = document.getElementById('skip-time');

  // Home Screen
  const progressRing = document.getElementById('progress-ring');
  const progressPercent = document.getElementById('progress-percent');
  const tasksSection = document.getElementById('tasks-section');
  const taskCards = document.querySelectorAll('.task-card');
  const bottomNav = document.querySelector('.bottom-nav');
  const navItems = document.querySelectorAll('.nav-item');
  const profileIcon = document.getElementById('profile-icon');
  const firstTimeTooltip = document.getElementById('first-time-tooltip');
  const tooltipClose = document.getElementById('tooltip-close');

  // Modal
  const snoozeModal = document.getElementById('snooze-modal');
  const snoozeOptions = document.querySelectorAll('.snooze-option');
  const modalCancel = document.getElementById('modal-cancel');

  // Toast
  const toast = document.getElementById('toast');

  // Confetti
  const confettiContainer = document.getElementById('confetti-container');

  // ===== State =====
  let selectedCourses = [];
  let currentSnoozeTask = null;
  let isFirstTimeUser = true;

  // ===== Navigation Functions =====

  function showScreen(screen) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => {
      s.classList.remove('active');
    });

    // Show target screen
    screen.classList.add('active');

    // Trigger animations for specific screens
    if (screen === screenHome) {
      animateProgressRing();
      if (isFirstTimeUser) {
        setTimeout(() => {
          firstTimeTooltip.classList.add('show');
        }, 500);
      }
    }
  }

  function navigateToHome(skipped = false) {
    if (skipped) {
      isFirstTimeUser = true;
    }
    showScreen(screenHome);
  }

  // ===== Welcome Screen Events =====

  btnGetStarted.addEventListener('click', function() {
    showScreen(screenCourses);
  });

  skipWelcome.addEventListener('click', function(e) {
    e.preventDefault();
    navigateToHome(true);
  });

  // ===== Courses Screen Events =====

  // Course card selection
  courseCards.forEach(card => {
    card.addEventListener('click', function() {
      const courseName = this.dataset.course;

      if (this.classList.contains('selected')) {
        // Deselect
        this.classList.remove('selected');
        selectedCourses = selectedCourses.filter(c => c !== courseName);
      } else {
        // Select
        this.classList.add('selected');
        selectedCourses.push(courseName);
      }

      // Enable/disable Next button
      btnNextCourses.disabled = selectedCourses.length === 0;
    });
  });

  // Search filter
  courseSearch.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();

    courseCards.forEach(card => {
      const courseName = card.querySelector('.course-name').textContent.toLowerCase();
      if (courseName.includes(searchTerm)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });

  // Add course button (placeholder interaction)
  btnAddCourse.addEventListener('click', function() {
    // Visual feedback
    this.style.transform = 'scale(0.9)';
    setTimeout(() => {
      this.style.transform = 'scale(1)';
    }, 150);
  });

  // Next button
  btnNextCourses.addEventListener('click', function() {
    if (selectedCourses.length > 0) {
      showScreen(screenTime);
    }
  });

  skipCourses.addEventListener('click', function(e) {
    e.preventDefault();
    navigateToHome(true);
  });

  // ===== Time Screen Events =====

  // Format time display
  function formatTime(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hours === 0) {
      return `${mins} min`;
    } else if (mins === 0) {
      return `${hours} h`;
    } else {
      return `${hours} h ${mins} min`;
    }
  }

  // Update slider background
  function updateSliderBackground(value) {
    const min = 30;
    const max = 240;
    const percentage = ((value - min) / (max - min)) * 100;

    timeSlider.style.background = `linear-gradient(to right, var(--gentle-purple) 0%, var(--gentle-purple) ${percentage}%, #E0E0E0 ${percentage}%, #E0E0E0 100%)`;
  }

  // Slider input
  timeSlider.addEventListener('input', function() {
    const value = parseInt(this.value);
    const formattedTime = formatTime(value);

    timeDisplay.textContent = formattedTime;
    previewTime.textContent = `${formattedTime} of focused study`;

    updateSliderBackground(value);
  });

  // Initialize slider background
  updateSliderBackground(timeSlider.value);

  // Finish button
  btnFinish.addEventListener('click', function() {
    isFirstTimeUser = false;
    navigateToHome(false);
  });

  skipTime.addEventListener('click', function(e) {
    e.preventDefault();
    navigateToHome(true);
  });

  // ===== Home Screen Events =====

  // Animate progress ring
  function animateProgressRing() {
    const circumference = 2 * Math.PI * 70; // r = 70
    const targetPercent = 45;
    const targetOffset = circumference - (targetPercent / 100) * circumference;

    // Start from full offset (0%)
    progressRing.style.strokeDashoffset = circumference;

    // Animate to target
    setTimeout(() => {
      progressRing.style.strokeDashoffset = targetOffset;
    }, 100);
  }

  // Task card - Mark as Done
  taskCards.forEach(card => {
    const btnDone = card.querySelector('.btn-done');
    const btnSnooze = card.querySelector('.btn-snooze');

    btnDone.addEventListener('click', function() {
      // Show toast
      showToast();

      // Show confetti
      createConfetti();

      // Animate card out
      card.style.transform = 'scale(0.95)';
      card.style.opacity = '0';

      setTimeout(() => {
        card.style.display = 'none';
      }, 300);
    });

    btnSnooze.addEventListener('click', function() {
      currentSnoozeTask = card;
      openSnoozeModal();
    });
  });

  // Show toast notification
  function showToast() {
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  // Create confetti animation
  function createConfetti() {
    const colors = ['#6C9FD8', '#8FD9A8', '#B39EDC', '#FFB74D', '#4CAF50'];
    const confettiCount = 30;

    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.top = '-10px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      confetti.style.width = (Math.random() * 8 + 6) + 'px';
      confetti.style.height = (Math.random() * 8 + 6) + 'px';
      confetti.style.animation = `confettiFall ${Math.random() * 1 + 1.5}s ease-out forwards`;
      confetti.style.animationDelay = Math.random() * 0.3 + 's';

      confettiContainer.appendChild(confetti);

      // Remove confetti after animation
      setTimeout(() => {
        confetti.remove();
      }, 3000);
    }
  }

  // Snooze Modal
  function openSnoozeModal() {
    snoozeModal.classList.add('show');
  }

  function closeSnoozeModal() {
    snoozeModal.classList.remove('show');
    currentSnoozeTask = null;
  }

  snoozeOptions.forEach(option => {
    option.addEventListener('click', function() {
      const snoozeTime = this.dataset.snooze;
      // Visual feedback
      this.style.backgroundColor = '#E8F4FD';

      setTimeout(() => {
        closeSnoozeModal();
        this.style.backgroundColor = '';
      }, 200);
    });
  });

  modalCancel.addEventListener('click', closeSnoozeModal);

  // Close modal on overlay click
  snoozeModal.addEventListener('click', function(e) {
    if (e.target === snoozeModal) {
      closeSnoozeModal();
    }
  });

  // Bottom Navigation
  navItems.forEach(item => {
    item.addEventListener('click', function() {
      // Remove active from all
      navItems.forEach(nav => nav.classList.remove('active'));
      // Add active to clicked
      this.classList.add('active');

      // Scale animation
      this.style.transform = 'scale(1.1)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 200);
    });
  });

  // Profile icon - navigate to settings
  profileIcon.addEventListener('click', function() {
    // Activate settings nav item
    navItems.forEach(nav => nav.classList.remove('active'));
    document.querySelector('[data-nav="settings"]').classList.add('active');
  });

  // First-time tooltip close
  tooltipClose.addEventListener('click', function() {
    firstTimeTooltip.classList.remove('show');
    isFirstTimeUser = false;
  });

  // ===== Initialize =====

  // Show welcome screen on load
  showScreen(screenWelcome);
});
