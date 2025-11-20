// Utility functions for UI interactions

/**
 * Set up tab animations for the main tabs
 */
function setupTabAnimations() {
  const mainTabs = document.getElementById("mainTabs");
  const mainTabsContent = document.getElementById("mainTabsContent");

  if (!mainTabs || !mainTabsContent) return;

  // Get all tab panes
  const tabPanes = mainTabsContent.querySelectorAll(".tab-pane");

  // Add fade-in class to all tab panes
  tabPanes.forEach((pane) => {
    pane.classList.add("fade-in");
  });

  // Add event listener to tabs
  mainTabs.addEventListener("shown.bs.tab", (e) => {
    // Get the active tab pane
    const target = document.querySelector(e.target.dataset.bsTarget);

    // Remove and add the fade-in class to trigger animation
    if (target) {
      target.classList.remove("fade-in");
      setTimeout(() => {
        target.classList.add("fade-in");
      }, 10);
    }

    // Update hero card class based on active tab
    const heroCard = document.querySelector(".hero-card");
    if (heroCard) {
      // Remove all hero classes
      heroCard.classList.remove(
        "apps-hero",
        "files-hero",
        "projects-hero",
        "learn-hero"
      );

      // Add the appropriate hero class
      const tabId = e.target.id;
      if (tabId === "apps-tab") {
        heroCard.classList.add("apps-hero");
      } else if (tabId === "files-tab") {
        heroCard.classList.add("files-hero");
      } else if (tabId === "projects-tab") {
        heroCard.classList.add("projects-hero");
      } else if (tabId === "learn-tab") {
        heroCard.classList.add("learn-hero");
      }
    }
  });
}

/**
 * Set up sidebar toggle functionality
 */
function setupSidebar() {
  const sidebar = document.getElementById("sidebar");
  const mainContent = document.getElementById("mainContent");
  const openSidebarBtn = document.getElementById("openSidebar");
  const closeSidebarBtn = document.getElementById("closeSidebar");
  const toggleSidebarBtn = document.getElementById("toggleSidebar");
  const mobileOverlay = document.getElementById("mobileOverlay");

  if (!sidebar || !mainContent) return;

  // Mobile sidebar open
  if (openSidebarBtn) {
    openSidebarBtn.addEventListener("click", () => {
      sidebar.classList.add("show");
      mobileOverlay.classList.add("show");
    });
  }

  // Mobile sidebar close
  if (closeSidebarBtn) {
    closeSidebarBtn.addEventListener("click", () => {
      sidebar.classList.remove("show");
      mobileOverlay.classList.remove("show");
    });
  }

  // Mobile overlay click
  if (mobileOverlay) {
    mobileOverlay.addEventListener("click", () => {
      sidebar.classList.remove("show");
      mobileOverlay.classList.remove("show");
    });
  }

  // Desktop sidebar toggle
  if (toggleSidebarBtn) {
    toggleSidebarBtn.addEventListener("click", () => {
      sidebar.classList.toggle("hidden");
      mainContent.classList.toggle("expanded");
    });
  }
}

/**
 * Set up search functionality
 */
function setupSearch() {
  const searchInput = document.querySelector(".search-input");

  if (!searchInput) return;

  searchInput.addEventListener("focus", () => {
    searchInput.parentElement.classList.add("focused");
  });

  searchInput.addEventListener("blur", () => {
    searchInput.parentElement.classList.remove("focused");
  });

  // Placeholder for actual search functionality
  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    console.log(`Searching for: ${searchTerm}`);
    // Actual search implementation would go here
  });
}
