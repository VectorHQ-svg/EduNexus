
document.addEventListener('DOMContentLoaded', () => {
    const pointsCard = document.querySelector('.card h3');
    if(pointsCard){
        pointsCard.addEventListener('click', () => {
            alert('You have 120 points!');
        });
    }

    // Simulate confetti on goal completion
    const badgeCards = document.querySelectorAll('.card');
    badgeCards.forEach(card => {
        card.addEventListener('click', () => {
            console.log('Confetti animation placeholder!');
        });
    });
});