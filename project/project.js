const searchInput = document.querySelector("#project-search");
const categoryFilter = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#project-sort");
const projectContainer = document.querySelector("#project-container");
const projectCount = document.querySelector("#project-count");
const noResults = document.querySelector("#no-results");

const projectCards = Array.from(
    document.querySelectorAll(".project-card")
);

const categorySections = Array.from(
    document.querySelectorAll(".project-category-section")
);

function projectMatchesSearch(card, searchText) {
    const projectText = card.textContent.toLowerCase();

    return projectText.includes(searchText);
}

function projectMatchesCategory(card, selectedCategory) {
    if (selectedCategory === "all") {
        return true;
    }

    return card.dataset.category === selectedCategory;
}

function filterProjects() {
    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;

    let visibleProjectCount = 0;

    projectCards.forEach(function (card) {
        const matchesSearch = projectMatchesSearch(
            card,
            searchText
        );

        const matchesCategory = projectMatchesCategory(
            card,
            selectedCategory
        );

        if (matchesSearch && matchesCategory) {
            card.hidden = false;
            visibleProjectCount++;
        } else {
            card.hidden = true;
        }
    });

    hideEmptyCategories();
    updateProjectCount(visibleProjectCount);
}

function hideEmptyCategories() {
    categorySections.forEach(function (section) {
        const cardsInsideSection = Array.from(
            section.querySelectorAll(".project-card")
        );

        const hasVisibleCard = cardsInsideSection.some(
            function (card) {
                return card.hidden === false;
            }
        );

        section.hidden = !hasVisibleCard;
    });
}

function updateProjectCount(numberOfProjects) {
    if (numberOfProjects === 1) {
        projectCount.textContent = "1 project";
    } else {
        projectCount.textContent =
            `${numberOfProjects} projects`;
    }

    noResults.hidden = numberOfProjects !== 0;
}

function sortCardsInsideCategories() {
    categorySections.forEach(function (section) {
        const grid = section.querySelector(".project-grid");

        const cards = Array.from(
            grid.querySelectorAll(".project-card")
        );

        if (sortSelect.value === "name") {
            cards.sort(function (firstCard, secondCard) {
                return firstCard.dataset.name.localeCompare(
                    secondCard.dataset.name
                );
            });
        } else {
            cards.sort(function (firstCard, secondCard) {
                return (
                    Number(firstCard.dataset.order) -
                    Number(secondCard.dataset.order)
                );
            });
        }

        cards.forEach(function (card) {
            grid.appendChild(card);
        });
    });
}

function sortCategorySections() {
    const sections = [...categorySections];

    if (sortSelect.value === "category") {
        sections.sort(function (firstSection, secondSection) {
            return firstSection.dataset.categoryName.localeCompare(
                secondSection.dataset.categoryName
            );
        });
    } else {
        sections.sort(function (firstSection, secondSection) {
            return (
                Number(firstSection.dataset.order) -
                Number(secondSection.dataset.order)
            );
        });
    }

    sections.forEach(function (section) {
        projectContainer.appendChild(section);
    });
}

function sortProjects() {
    sortCardsInsideCategories();
    sortCategorySections();
    filterProjects();
}

searchInput.addEventListener("input", filterProjects);

categoryFilter.addEventListener(
    "change",
    filterProjects
);

sortSelect.addEventListener(
    "change",
    sortProjects
);

filterProjects();