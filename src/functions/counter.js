// counter-logic.js

export const animateCounters = () => {
    const counters = document.querySelectorAll('.counter');
    
    const animateCounter = (counter) => {
        const finalValue = parseInt(counter.getAttribute('data-final'), 10);
        const duration = 2000;
        let startValue = 0;
        const increment = finalValue / (duration / 10);
        const hasPlus = counter.getAttribute('data-plus') === 'true';

        const counterInterval = setInterval(() => {
            startValue += increment;
            if (startValue >= finalValue) {
                counter.textContent = finalValue.toLocaleString() + (hasPlus ? '+' : '');
                clearInterval(counterInterval);
            } else {
                counter.textContent = Math.round(startValue).toLocaleString() + (hasPlus ? '+' : '');
            }
        }, 10);
    };

    counters.forEach(counter => {
        // Stop any existing animations before starting a new one
        clearInterval(counter.counterInterval);
        counter.counterInterval = animateCounter(counter);
    });
};