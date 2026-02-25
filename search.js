const searchInput = document.getElementById('searchInput');
const levelFilter = document.getElementById('levelFilter');
const tutorCards = document.querySelectorAll('.tutor-card');

if(searchInput && levelFilter){
    const filterTutors = () => {
        const searchValue = searchInput.value.toLowerCase();
        const levelValue = levelFilter.value;

        tutorCards.forEach(card => {
            const name = card.querySelector('h3').textContent.toLowerCase();
            const level = card.querySelector('p').textContent.toLowerCase();

            if(name.includes(searchValue) && (level.includes(levelValue) || levelValue === "")){
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    };

    searchInput.addEventListener('input', filterTutors);
    levelFilter.addEventListener('change', filterTutors);
}