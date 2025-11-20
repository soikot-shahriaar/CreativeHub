// AppRenderer component
const AppRenderer = {
  /**
   * Render recent apps in the specified container
   * @param {HTMLElement} container - The container to render apps in
   * @param {Array} apps - The apps data
   */
  renderRecentApps: function (container, apps) {
    const recentApps = apps.filter((app) => app.recent);

    container.innerHTML = "";

    recentApps.forEach((app) => {
      const col = document.createElement("div");
      col.className = "col-6 col-md-4 col-lg-3";

      col.innerHTML = `
        <div class="card custom-card hover-lift h-100">
          <img src="${app.image}" class="app-card-img" alt="${app.name}">
          <div class="card-body">
            <div class="app-icon mb-3 ${app.iconColor}">
              <i class="bi ${app.icon}"></i>
            </div>
            <h5 class="card-title">${app.name}</h5>
            <p class="card-text text-muted">${app.description}</p>
            <div class="d-flex justify-content-between align-items-center">
              <button class="btn btn-sm btn-outline-primary">Open</button>
              <i class="bi bi-star"></i>
            </div>
          </div>
        </div>
      `;

      container.appendChild(col);
    });
  },

  /**
   * Render new apps in the specified container
   * @param {HTMLElement} container - The container to render apps in
   * @param {Array} apps - The apps data
   */
  renderNewApps: function (container, apps) {
    const newApps = apps.filter((app) => app.new);

    container.innerHTML = "";

    newApps.forEach((app) => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-4";

      col.innerHTML = `
        <div class="card custom-card hover-lift h-100">
          <img src="${app.image}" class="app-card-img" alt="${app.name}">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div class="app-icon ${app.iconColor}">
                <i class="bi ${app.icon}"></i>
              </div>
              <span class="badge bg-primary">New</span>
            </div>
            <h5 class="card-title">${app.name}</h5>
            <p class="card-text text-muted">${app.description}</p>
            <div class="progress mb-3">
              <div class="progress-bar" role="progressbar" style="width: ${app.progress}%" aria-valuenow="${app.progress}" aria-valuemin="0" aria-valuemax="100"></div>
            </div>
            <div class="d-flex justify-content-between align-items-center">
              <small class="text-muted">${app.progress}% Complete</small>
              <button class="btn btn-sm btn-primary">Continue</button>
            </div>
          </div>
        </div>
      `;

      container.appendChild(col);
    });
  },

  /**
   * Render all apps in the specified container
   * @param {HTMLElement} container - The container to render apps in
   * @param {Array} apps - The apps data
   */
  renderAllApps: function (container, apps) {
    container.innerHTML = "";

    apps.forEach((app) => {
      const col = document.createElement("div");
      col.className = "col-6 col-md-4 col-lg-3";

      col.innerHTML = `
        <div class="card custom-card hover-lift h-100" data-category="${
          app.category
        }">
          <img src="${app.image}" class="app-card-img" alt="${app.name}">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div class="app-icon ${app.iconColor}">
                <i class="bi ${app.icon}"></i>
              </div>
              ${app.new ? '<span class="badge bg-primary">New</span>' : ""}
            </div>
            <h5 class="card-title">${app.name}</h5>
            <p class="card-text text-muted">${app.description}</p>
            <div class="d-flex justify-content-between align-items-center">
              <button class="btn btn-sm btn-outline-primary">Open</button>
              <i class="bi bi-star"></i>
            </div>
          </div>
        </div>
      `;

      container.appendChild(col);
    });
  },

  /**
   * Setup app filtering functionality
   * @param {string} filterContainerId - ID of the filter container
   * @param {string} appsContainerId - ID of the apps container
   */
  setupAppFiltering: function (filterContainerId, appsContainerId) {
    const filterContainer = document.getElementById(filterContainerId);
    const appsContainer = document.getElementById(appsContainerId);

    if (!filterContainer || !appsContainer) return;

    filterContainer.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        // Remove active class from all buttons
        filterContainer.querySelectorAll("button").forEach((btn) => {
          btn.classList.remove("active");
        });

        // Add active class to clicked button
        e.target.classList.add("active");

        // Get filter category
        const category = e.target.dataset.category;

        // Filter apps
        this.filterApps(category, appsContainer);
      }
    });
  },

  /**
   * Filter apps by category
   * @param {string} category - The category to filter by
   * @param {HTMLElement} container - The container with apps
   */
  filterApps: function (category, container) {
    const appCards = container.querySelectorAll(".card");

    appCards.forEach((card) => {
      if (category === "all" || card.dataset.category === category) {
        card.closest(".col-6").style.display = "block";
      } else {
        card.closest(".col-6").style.display = "none";
      }
    });
  },
};

// FileRenderer component
const FileRenderer = {
  /**
   * Render recent files in the specified container
   * @param {HTMLElement} container - The container to render files in
   * @param {Array} files - The files data
   */
  renderRecentFiles: function (container, files) {
    container.innerHTML = "";

    files.forEach((file) => {
      const item = document.createElement("div");
      item.className = "list-group-item";

      item.innerHTML = `
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center">
            <div class="me-3" style="width: 40px; height: 40px; overflow: hidden; border-radius: 8px;">
              <img src="${file.thumbnail}" alt="${
        file.name
      }" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div>
              <h6 class="mb-0">${file.name}</h6>
              <small class="text-muted d-flex align-items-center">
                <span>${file.app}</span>
                <span class="mx-2">•</span>
                <span>${file.modified}</span>
              </small>
            </div>
          </div>
          <div class="d-flex align-items-center">
            ${
              file.shared
                ? `<div class="avatar-group me-3">
              ${Array(file.collaborators)
                .fill()
                .map(
                  (_, idx) => `
                <div class="avatar avatar-sm">
                  <img src="https://randomuser.me/api/portraits/men/${
                    40 + idx
                  }.jpg" alt="User" class="rounded-circle">
                </div>
              `
                )
                .join("")}
            </div>`
                : ""
            }
            <button class="btn btn-sm btn-ghost">
              <i class="bi bi-three-dots-vertical"></i>
            </button>
          </div>
        </div>
      `;

      container.appendChild(item);
    });
  },

  /**
   * Render files table in the specified container
   * @param {HTMLElement} container - The container to render the table in
   * @param {Array} files - The files data
   */
  renderFilesTable: function (container, files) {
    container.innerHTML = `
      <div class="table-responsive">
        <table class="table table-hover">
          <thead>
            <tr>
              <th>Name</th>
              <th>Application</th>
              <th>Modified</th>
              <th>Size</th>
              <th>Shared</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${files
              .map(
                (file) => `
              <tr>
                <td>
                  <div class="d-flex align-items-center">
                    <div class="me-3" style="width: 40px; height: 40px; overflow: hidden; border-radius: 8px;">
                      <img src="${file.thumbnail}" alt="${
                  file.name
                }" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                    <div>
                      <h6 class="mb-0">${file.name}</h6>
                    </div>
                  </div>
                </td>
                <td>${file.app}</td>
                <td>${file.modified}</td>
                <td>${file.size}</td>
                <td>
                  ${
                    file.shared
                      ? `
                    <div class="avatar-group">
                      ${Array(file.collaborators)
                        .fill()
                        .map(
                          (_, idx) => `
                        <div class="avatar avatar-sm">
                          <img src="https://randomuser.me/api/portraits/men/${
                            40 + idx
                          }.jpg" alt="User" class="rounded-circle">
                        </div>
                      `
                        )
                        .join("")}
                    </div>
                  `
                      : "-"
                  }
                </td>
                <td>
                  <button class="btn btn-sm btn-ghost">
                    <i class="bi bi-three-dots-vertical"></i>
                  </button>
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  },
};

// ProjectRenderer component
const ProjectRenderer = {
  /**
   * Render active projects in the specified container
   * @param {HTMLElement} container - The container to render projects in
   * @param {Array} projects - The projects data
   */
  renderActiveProjects: function (container, projects) {
    container.innerHTML = "";

    projects.forEach((project) => {
      const item = document.createElement("div");
      item.className = "list-group-item";

      item.innerHTML = `
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center">
            <div class="me-3" style="width: 40px; height: 40px; overflow: hidden; border-radius: 8px;">
              <img src="${project.image}" alt="${project.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div>
              <h6 class="mb-1">${project.name}</h6>
              <small class="text-muted">${project.description}</small>
            </div>
          </div>
          <div class="text-end">
            <div class="d-flex align-items-center mb-1">
              <small class="text-muted me-3">${project.progress}%</small>
              <div class="progress" style="width: 100px">
                <div class="progress-bar" role="progressbar" style="width: ${project.progress}%" aria-valuenow="${project.progress}" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div>
            <small class="text-muted">Due: ${project.dueDate}</small>
          </div>
        </div>
      `;

      container.appendChild(item);
    });
  },

  /**
   * Render projects grid in the specified container
   * @param {HTMLElement} container - The container to render the grid in
   * @param {Array} projects - The projects data
   */
  renderProjectsGrid: function (container, projects) {
    container.innerHTML = "";

    projects.forEach((project) => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-4";

      col.innerHTML = `
        <div class="card custom-card hover-lift h-100">
          <img src="${project.image}" class="app-card-img" alt="${
        project.name
      }">
          <div class="card-body">
            <h5 class="card-title">${project.name}</h5>
            <p class="card-text text-muted">${project.description}</p>
            <div class="d-flex justify-content-between align-items-center mb-3">
              <small class="text-muted">${project.progress}% Complete</small>
              <small class="text-muted">Due: ${project.dueDate}</small>
            </div>
            <div class="progress mb-4">
              <div class="progress-bar" role="progressbar" style="width: ${
                project.progress
              }%" aria-valuenow="${
        project.progress
      }" aria-valuemin="0" aria-valuemax="100"></div>
            </div>
            <div class="d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center">
                <div class="avatar-group me-2">
                  ${Array(Math.min(3, project.members))
                    .fill()
                    .map(
                      (_, idx) => `
                    <div class="avatar avatar-sm">
                      <img src="https://randomuser.me/api/portraits/women/${
                        20 + idx
                      }.jpg" alt="User" class="rounded-circle">
                    </div>
                  `
                    )
                    .join("")}
                </div>
                ${
                  project.members > 3
                    ? `<small class="text-muted">+${
                        project.members - 3
                      }</small>`
                    : ""
                }
              </div>
              <div class="d-flex align-items-center">
                <i class="bi bi-file-text me-1"></i>
                <small class="text-muted">${project.files}</small>
              </div>
            </div>
          </div>
          <div class="card-footer bg-transparent border-0">
            <div class="d-flex justify-content-between">
              <button class="btn btn-sm btn-outline-primary">Open</button>
              <button class="btn btn-sm btn-ghost">
                <i class="bi bi-three-dots-vertical"></i>
              </button>
            </div>
          </div>
        </div>
      `;

      container.appendChild(col);
    });
  },

  /**
   * Render project templates in the specified container
   * @param {HTMLElement} container - The container to render templates in
   */
  renderProjectTemplates: function (container) {
    const templates = [
      {
        name: "Brand Guidelines",
        type: "template-brand",
        files: 12,
        pages: 24,
        image:
          "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=800&q=80",
      },
      {
        name: "Marketing Campaign",
        type: "template-marketing",
        files: 18,
        pages: 32,
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      },
      {
        name: "Website Redesign",
        type: "template-website",
        files: 15,
        pages: 28,
        image:
          "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&q=80",
      },
      {
        name: "Product Launch",
        type: "template-product",
        files: 20,
        pages: 36,
        image:
          "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
      },
    ];

    container.innerHTML = "";

    templates.forEach((template) => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-3";

      col.innerHTML = `
        <div class="card custom-card hover-lift h-100">
          <img src="${template.image}" class="app-card-img" alt="${template.name}">
          <div class="card-body">
            <h5 class="card-title">${template.name}</h5>
            <div class="d-flex justify-content-between mt-4">
              <div>
                <small class="d-block text-muted">Files</small>
                <span>${template.files}</span>
              </div>
              <div>
                <small class="d-block text-muted">Pages</small>
                <span>${template.pages}</span>
              </div>
              <button class="btn btn-sm btn-primary">Use</button>
            </div>
          </div>
        </div>
      `;

      container.appendChild(col);
    });
  },
};

// CommunityRenderer component
const CommunityRenderer = {
  /**
   * Render community posts in the specified container
   * @param {HTMLElement} container - The container to render posts in
   * @param {Array} posts - The community posts data
   */
  renderCommunityPosts: function (container, posts) {
    container.innerHTML = "";

    posts.forEach((post) => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-3";

      col.innerHTML = `
        <div class="card custom-card hover-lift h-100">
          <img src="${post.image}" class="app-card-img" alt="${post.title}">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-primary">${post.category}</span>
              <small class="text-muted">${post.date}</small>
            </div>
            <h5 class="card-title">${post.title}</h5>
            <div class="d-flex justify-content-between align-items-center mt-3">
              <div class="d-flex align-items-center">
                <div class="avatar me-2">
                  <img src="${post.authorImage}" alt="${
        post.author
      }" class="rounded-circle">
                </div>
                <small>${post.author}</small>
              </div>
              <div class="d-flex align-items-center">
                <span class="me-2"><i class="bi bi-heart me-1"></i>${
                  post.likes
                }</span>
                <span><i class="bi bi-chat me-1"></i>${post.comments}</span>
              </div>
            </div>
          </div>
          <div class="card-footer bg-transparent border-0">
            <div class="d-flex flex-wrap gap-1">
              ${post.tags
                .map(
                  (tag) =>
                    `<span class="badge bg-light text-dark">#${tag}</span>`
                )
                .join("")}
            </div>
          </div>
        </div>
      `;

      container.appendChild(col);
    });
  },

  /**
   * Render trending topics in the specified container
   * @param {HTMLElement} container - The container to render topics in
   */
  renderTrendingTopics: function (container) {
    const topics = [
      { name: "UI Design", count: 1245, icon: "bi-grid" },
      { name: "Typography", count: 842, icon: "bi-type" },
      { name: "3D Modeling", count: 621, icon: "bi-box" },
      { name: "Illustration", count: 587, icon: "bi-brush" },
      { name: "Animation", count: 432, icon: "bi-film" },
    ];

    container.innerHTML = "";

    topics.forEach((topic) => {
      const item = document.createElement("div");
      item.className = "list-group-item";

      item.innerHTML = `
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center">
            <div class="topic-icon me-3">
              <i class="bi ${topic.icon}"></i>
            </div>
            <div>
              <h6 class="mb-0">${topic.name}</h6>
            </div>
          </div>
          <div class="d-flex align-items-center">
            <span class="badge bg-light text-dark">${topic.count} posts</span>
          </div>
        </div>
      `;

      container.appendChild(item);
    });
  },
};

// TutorialRenderer component
const TutorialRenderer = {
  /**
   * Render featured tutorials in the specified container
   * @param {HTMLElement} container - The container to render tutorials in
   * @param {Array} tutorials - The tutorials data
   */
  renderFeaturedTutorials: function (container, tutorials) {
    container.innerHTML = "";

    tutorials.forEach((tutorial) => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-4";

      col.innerHTML = `
        <div class="card custom-card hover-lift h-100">
          <div class="video-thumbnail position-relative mb-3">
            <img src="${tutorial.image}" class="app-card-img" alt="${
        tutorial.title
      }">
            <div class="play-button">
              <i class="bi bi-play-circle-fill"></i>
            </div>
            <div class="position-absolute bottom-0 end-0 p-2 backdrop-blur rounded-pill m-2">
              <small class="text-white"><i class="bi bi-clock me-1"></i>${
                tutorial.duration
              }</small>
            </div>
          </div>
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-primary">${tutorial.category}</span>
              <small class="text-muted">${tutorial.level}</small>
            </div>
            <h5 class="card-title">${tutorial.title}</h5>
            <p class="card-text text-muted">${tutorial.description}</p>
            <div class="d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center">
                <div class="avatar me-2">
                  <img src="https://randomuser.me/api/portraits/men/${Math.floor(
                    Math.random() * 80
                  )}.jpg" alt="${tutorial.instructor}" class="rounded-circle">
                </div>
                <small>${tutorial.instructor}</small>
              </div>
              <small class="text-muted"><i class="bi bi-eye me-1"></i>${
                tutorial.views
              }</small>
            </div>
          </div>
        </div>
      `;

      container.appendChild(col);
    });
  },

  /**
   * Render learning paths in the specified container
   * @param {HTMLElement} container - The container to render learning paths in
   */
  renderLearningPaths: function (container) {
    const learningPaths = [
      {
        title: "Become a UI/UX Designer",
        description:
          "Master the fundamentals of UI/UX design with this comprehensive learning path",
        modules: 8,
        hours: 24,
        level: "Beginner to Intermediate",
        category: "Design",
        image:
          "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80",
      },
      {
        title: "Digital Illustration Mastery",
        description:
          "Learn professional digital illustration techniques from industry experts",
        modules: 12,
        hours: 36,
        level: "Intermediate to Advanced",
        category: "Illustration",
        image:
          "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800&q=80",
      },
      {
        title: "Video Production Essentials",
        description:
          "Everything you need to know about professional video production",
        modules: 10,
        hours: 30,
        level: "All Levels",
        category: "Video",
        image:
          "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=800&q=80",
      },
    ];

    container.innerHTML = "";

    learningPaths.forEach((path) => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-4";

      col.innerHTML = `
        <div class="card custom-card hover-lift h-100">
          <img src="${path.image}" class="app-card-img" alt="${path.title}">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-primary">${path.category}</span>
              <small class="text-muted">${path.level}</small>
            </div>
            <h5 class="card-title">${path.title}</h5>
            <p class="card-text text-muted">${path.description}</p>
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <small class="d-block text-muted">Modules</small>
                <span>${path.modules}</span>
              </div>
              <div>
                <small class="d-block text-muted">Hours</small>
                <span>${path.hours}</span>
              </div>
              <button class="btn btn-sm btn-primary">Start</button>
            </div>
          </div>
        </div>
      `;

      container.appendChild(col);
    });
  },
};
