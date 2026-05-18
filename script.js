(function() {
    const talkData = TALK_DATA; // TALK_DATA comes from an injected script
    const startTimeHour = START_TIME_HOUR;
    const startTimeMinute = START_TIME_MINUTE;
    const transitionDuration = TRANSITION_DURATION;

    const scheduleContainer = document.getElementById('schedule');
    const categorySearchInput = document.getElementById('category-search');
    const clearSearchButton = document.getElementById('clear-search');

    function formatTime(date) {
        let hours = date.getHours();
        let minutes = date.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return `${hours}:${minutes} ${ampm}`;
    }

    function calculateSchedule(events) {
        const fullSchedule = [];
        let currentTime = new Date(2026, 4, 18, startTimeHour, startTimeMinute); // May 18, 2026

        for (let i = 0; i < events.length; i++) {
            const item = events[i];
            const endTime = new Date(currentTime.getTime() + item.duration * 60000);

            fullSchedule.push({
                ...item,
                startTime: formatTime(currentTime),
                endTime: formatTime(endTime)
            });
            currentTime = endTime;

            // Add transition time if it's not the last event,
            // AND the current event is a talk,
            // AND the next event is also a talk.
            if (i < events.length - 1 && !item.isBreak && !events[i + 1].isBreak) {
                 currentTime = new Date(currentTime.getTime() + transitionDuration * 60000);
            }
        }
        return fullSchedule;
    }

    function renderSchedule(dataToRender) {
        scheduleContainer.innerHTML = ''; // Clear previous schedule

        const fullSchedule = calculateSchedule(dataToRender);

        fullSchedule.forEach(item => {
            const card = document.createElement('div');
            card.classList.add(item.isBreak ? 'break-card' : 'talk-card');

            card.innerHTML = `
                <span class="time-slot">${item.startTime} - ${item.endTime}</span>
                <h3>${item.title}</h3>
                ${item.speakers && item.speakers.length > 0 ? `<p class="speakers"><strong>Speakers:</strong> ${item.speakers.join(', ')}</p>` : ''}
                ${item.category && item.category.length > 0 && !item.isBreak ? `<p class="category"><strong>Categories:</strong> ${item.category.map(cat => `<span>${cat}</span>`).join('')}</p>` : ''}
                <p>${item.description}</p>
            `;
            scheduleContainer.appendChild(card);
        });
    }

    function filterTalks() {
        const searchTerm = categorySearchInput.value.toLowerCase();
        if (!searchTerm) {
            renderSchedule(talkData); // Render all talks including lunch break
            return;
        }

        const filtered = talkData.filter(item => {
            // Always include lunch break. Filter talks by category.
            if (item.isBreak) return true;
            return item.category.some(cat => cat.toLowerCase().includes(searchTerm));
        });
        renderSchedule(filtered);
    }

    // Initial render
    document.addEventListener('DOMContentLoaded', () => {
        renderSchedule(talkData);
        categorySearchInput.addEventListener('keyup', filterTalks);
        clearSearchButton.addEventListener('click', () => {
            categorySearchInput.value = '';
            renderSchedule(talkData);
        });
    });
})();
