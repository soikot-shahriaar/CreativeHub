// Main application entry point - consolidated version

/**
 * Initialize the application when the DOM is fully loaded
 */
document.addEventListener("DOMContentLoaded", () => {
  // Initialize UI components
  setupSidebar();
  setupTabAnimations();
  setupSearch();

  // Initialize Bootstrap tooltips
  const tooltipTriggerList = document.querySelectorAll(
    '[data-bs-toggle="tooltip"]'
  );
  [...tooltipTriggerList].map(
    (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
  );

  // Render home tab content
  const recentAppsContainer = document.getElementById("recentApps");
  const recentFilesContainer = document.getElementById("recentFiles");
  const activeProjectsContainer = document.getElementById("activeProjects");
  const homeCommunityPostsContainer =
    document.getElementById("homeCommunityPosts");

  if (recentAppsContainer) {
    AppRenderer.renderRecentApps(recentAppsContainer, apps);
  }

  if (recentFilesContainer) {
    FileRenderer.renderRecentFiles(recentFilesContainer, recentFiles);
  }

  if (activeProjectsContainer) {
    ProjectRenderer.renderActiveProjects(activeProjectsContainer, projects);
  }

  if (homeCommunityPostsContainer) {
    CommunityRenderer.renderCommunityPosts(
      homeCommunityPostsContainer,
      communityPosts
    );
  }

  // Set up app tab content
  const appTabPane = document.getElementById("apps");
  if (appTabPane) {
    const newAppsContainer = appTabPane.querySelector("#newApps");
    const allAppsContainer = appTabPane.querySelector("#allApps");
    const appFilters = appTabPane.querySelector("#appFilters");

    if (newAppsContainer) {
      AppRenderer.renderNewApps(newAppsContainer, apps);
    }

    if (allAppsContainer) {
      AppRenderer.renderAllApps(allAppsContainer, apps);
    }

    if (appFilters && allAppsContainer) {
      AppRenderer.setupAppFiltering("appFilters", "allApps");
    }
  }

  // Set up files tab content
  const filesTabPane = document.getElementById("files");
  if (filesTabPane) {
    const filesTableContainer = filesTabPane.querySelector("#filesTable");

    if (filesTableContainer) {
      FileRenderer.renderFilesTable(filesTableContainer, recentFiles);
    }
  }

  // Set up projects tab content
  const projectsTabPane = document.getElementById("projects");
  if (projectsTabPane) {
    const projectsGridContainer =
      projectsTabPane.querySelector("#projectsGrid");
    const projectTemplatesContainer =
      projectsTabPane.querySelector("#projectTemplates");

    if (projectsGridContainer) {
      ProjectRenderer.renderProjectsGrid(projectsGridContainer, projects);
    }

    if (projectTemplatesContainer) {
      ProjectRenderer.renderProjectTemplates(projectTemplatesContainer);
    }
  }

  // Set up learn tab content
  const learnTabPane = document.getElementById("learn");
  if (learnTabPane) {
    const featuredTutorialsContainer =
      learnTabPane.querySelector("#featuredTutorials");
    const learningPathsContainer = learnTabPane.querySelector("#learningPaths");

    if (featuredTutorialsContainer) {
      TutorialRenderer.renderFeaturedTutorials(
        featuredTutorialsContainer,
        tutorials
      );
    }

    if (learningPathsContainer) {
      TutorialRenderer.renderLearningPaths(learningPathsContainer);
    }
  }

  // Set up community tab content
  const communityTabPane = document.getElementById("community");
  if (communityTabPane) {
    const communityPostsContainer =
      communityTabPane.querySelector("#communityPosts");
    const trendingTopicsContainer =
      communityTabPane.querySelector("#trendingTopics");

    if (communityPostsContainer) {
      CommunityRenderer.renderCommunityPosts(
        communityPostsContainer,
        communityPosts
      );
    }

    if (trendingTopicsContainer) {
      CommunityRenderer.renderTrendingTopics(trendingTopicsContainer);
    }
  }
});
