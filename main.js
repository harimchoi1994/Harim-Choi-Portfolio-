const projects = [
    {
        name: "BYU-I Professor Finder",
        category: "backend",
        description:
            "A campus application for finding professors, offices, office hours, departments, and buildings.",
        technologies: [
            "Node.js",
            "Express",
            "PostgreSQL",
            "ArcGIS"
        ],
        image: "Backend/images/professor-finder.webp",
        page: "Backend/professor-finder.html",
        order: 1
    },
    {
        name: "Road Sign Classification",
        category: "data",
        description:
            "A convolutional neural network project for classifying traffic sign images.",
        technologies: [
            "Python",
            "TensorFlow",
            "Keras",
            "CNN"
        ],
        image: "Data-ml/images/road-sign.webp",
        page: "Data-ml/road-sign.html",
        order: 2
    },
    {
        name: "Bike Rental Prediction",
        category: "data",
        description:
            "A neural network regression project that predicts bike rental demand.",
        technologies: [
            "Python",
            "Pandas",
            "TensorFlow",
            "Matplotlib"
        ],
        image: "Data-ml/images/bike-rental.webp",
        page: "Data-ml/bike-rental.html",
        order: 3
    },
    {
        name: "C# Playlist Application",
        category: "software",
        description:
            "A playlist program using List and LinkedList data structures.",
        technologies: [
            "C#",
            ".NET",
            "NUnit",
            "Data Structures"
        ],
        image: "Software/images/playlist.webp",
        page: "Software/playlist.html",
        order: 4
    },
    {
        name: "C++ To-Do List",
        category: "software",
        description:
            "A console task manager that saves and loads tasks using file input and output.",
        technologies: [
            "C++",
            "Vector",
            "File I/O"
        ],
        image: "Software/images/todo-list.webp",
        page: "Software/todo-list.html",
        order: 5
    },
    {
        name: "Cloud Reaction Game",
        category: "cloud",
        description:
            "A Python reaction game that stores player scores in Firebase Firestore.",
        technologies: [
            "Python",
            "Firebase",
            "Firestore"
        ],
        image: "Cloud/images/reaction-game.webp",
        page: "Cloud/reaction-game.html",
        order: 6
    }
];

const categories = [
    {
        value: "backend",
        label: "Backend Development",
        shortLabel: "Backend",
        description:
            "Server, database, API, and deployment projects."
    },
    {
        value: "data",
        label: "Data and Machine Learning",
        shortLabel: "Data / ML",
        description:
            "Prediction, image classification, and model evaluation projects."
    },
    {
        value: "software",
        label: "Software Development",
        shortLabel: "Software",
        description:
            "Console applications, data structures, and file management projects."
    },
    {
        value: "cloud",
        label: "Cloud Development",
        shortLabel: "Cloud",
        description:
            "Applications that connect to remote cloud database services."
    }
];

const projectContainer = document.querySelector("#project-container");
const searchInput = document.querySelector("#project-search");
const categoryFilter = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#project-sort");
const projectCount = document.querySelector("#project-count");
const noResults = document.querySelector("#no-results");

function createProjectCard(project) {
    const category = categories.find(function (item) {
        return item.value === project.category;
    });

    const technologyText = project.technologies.join(" · ");

    return `
        <article class="project-card">
            <img
                class="project-image"
                src="${project.image}"
                alt="${project.name} project"
            >

            <div class="project-content">
                <p class="project-category">
                    ${category.shortLabel}
                </p>

                <h3>${project.name}</h3>

                <p>
                    ${project.description}
                </p>

                <p class="project-skills">
                    ${technologyText}
                </p>

                <a
                    href="${project.page}"
                    class="project-button"
                >
                    View Details
                </a>
            </div>
        </article>
    `;
}

function getCategoryOrder() {
    const categoryList = [...categories];

    if (sortSelect.value === "category") {
        categoryList.sort(function (firstCategory, secondCategory) {
            return firstCategory.label.localeCompare(
                secondCategory.label
            );
        });
    }

    return categoryList;
}

function sortProjectList(projectList) {
    const sortedProjects = [...projectList];

    if (sortSelect.value === "name") {
        sortedProjects.sort(function (firstProject, secondProject) {
            return firstProject.name.localeCompare(
                secondProject.name
            );
        });
    } else {
        sortedProjects.sort(function (firstProject, secondProject) {
            return firstProject.order - secondProject.order;
        });
    }

    return sortedProjects;
}

function renderProjects(projectList) {
    projectContainer.innerHTML = "";

    const categoryList = getCategoryOrder();

    categoryList.forEach(function (category) {
        let categoryProjects = projectList.filter(function (project) {
            return project.category === category.value;
        });

        if (categoryProjects.length === 0) {
            return;
        }

        categoryProjects = sortProjectList(categoryProjects);

        const cardHTML = categoryProjects
            .map(function (project) {
                return createProjectCard(project);
            })
            .join("");

        const categorySection = document.createElement("section");

        categorySection.classList.add(
            "project-category-section"
        );

        categorySection.innerHTML = `
            <div class="category-heading">
                <h2>${category.label}</h2>
                <p>${category.description}</p>
            </div>

            <div class="project-grid">
                ${cardHTML}
            </div>
        `;

        projectContainer.appendChild(categorySection);
    });

    updateProjectCount(projectList.length);
}

function updateProjectCount(numberOfProjects) {
    if (numberOfProjects === 1) {
        projectCount.textContent = "1 project";
    } else {
        projectCount.textContent =
            `${numberOfProjects} projects`;
    }

    if (numberOfProjects === 0) {
        noResults.hidden = false;
    } else {
        noResults.hidden = true;
    }
}

function projectMatchesSearch(project, searchText) {
    const name = project.name.toLowerCase();
    const description = project.description.toLowerCase();
    const technologies = project.technologies
        .join(" ")
        .toLowerCase();

    return (
        name.includes(searchText) ||
        description.includes(searchText) ||
        technologies.includes(searchText)
    );
}

function filterProjects() {
    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredProjects = projects.filter(function (project) {
        const matchesSearch = projectMatchesSearch(
            project,
            searchText
        );

        const matchesCategory =
            selectedCategory === "all" ||
            project.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    renderProjects(filteredProjects);
}

function addProjectEvents() {
    searchInput.addEventListener("input", filterProjects);

    categoryFilter.addEventListener(
        "change",
        filterProjects
    );

    sortSelect.addEventListener(
        "change",
        filterProjects
    );
}

function startProjectPage() {
    renderProjects(projects);
    addProjectEvents();
}

startProjectPage();