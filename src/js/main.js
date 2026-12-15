
document.addEventListener("DOMContentLoaded", function() {

  // Section 1:Burger menu toggle for narrow screens

  const burger = document.querySelector(".navbar-burger");
  const menu = document.getElementById("navbarMenu");

  if (burger && menu) {
    burger.addEventListener("click", function() {
      burger.classList.toggle("is-active");
      menu.classList.toggle("is-active");

      burger.setAttribute(
        "aria-expanded",
        burger.classList.contains("is-active")
      );
    });
  }


  // Section 2: Applies settings from Local Storage to html elements
  // City focus settings: Hide elements based on saved settings in localStorage

  const cityFocusValues = document.querySelectorAll("[data-city-variable]");

  cityFocusValues.forEach(function(value) {
    const setting = value.dataset.cityVariable;
    const savedSetting = localStorage.getItem(setting);

    if (savedSetting === "false") {
      value.style.display = "none";
    }
  });


  // Dashboard and forecast weather metric settings

  const weatherValues = document.querySelectorAll("[data-setting]");

  weatherValues.forEach(function(value) {
    const setting = value.dataset.setting;
    let savedSetting = localStorage.getItem(setting);

    // Default settings if the user has not saved any preferences yet
    // Only nessecary for this setting as the other settings are already set to false by default in the html

    if (savedSetting === null) {
      if (
        setting === "dashboard-temperature" ||
        setting === "dashboard-minimum"
      ) {
        savedSetting = "true";
      } else {
        savedSetting = "false";
      }
    }

    if (savedSetting === "false") {
      value.style.display = "none";
    }
  });


  // Cities weather cards in dashboard

  const dashboardCities = document.querySelectorAll("[data-dashboard-city]");

  dashboardCities.forEach(function(city) {
    const cityName = city.dataset.dashboardCity;
    const savedSetting = localStorage.getItem("city-" + cityName);

    if (savedSetting === "false") {
      city.style.display = "none";
    }
  });

  // Section 3: Settings page, Loading and updating checkboxes
  // Pulling the checkboxes from settings page to save the settings in localStorage

  const cityVariableCheckboxes = document.querySelectorAll(".city-variable");
  const dashboardCheckboxes = document.querySelectorAll(".dashboard-variable");
  const cityToggleCheckboxes = document.querySelectorAll(".city-toggle");



  // Loads saved city focus settings and applies them to the checkboxes on the settings page

  cityVariableCheckboxes.forEach(function(checkbox) {
    const savedSetting = localStorage.getItem(checkbox.id);

    if (savedSetting !== null) {
      checkbox.checked = savedSetting === "true";
    }
  });


  // Load weather metrics for dashboard and forecast

  dashboardCheckboxes.forEach(function(checkbox) {
    const savedSetting = localStorage.getItem(checkbox.id);

    if (savedSetting !== null) {
      checkbox.checked = savedSetting === "true";
    }
  });


  // Loads cities to be displayed on dashboard

  cityToggleCheckboxes.forEach(function(checkbox) {
    const cityName = checkbox.dataset.city;
    const savedSetting = localStorage.getItem("city-" + cityName);

    if (savedSetting !== null) {
      checkbox.checked = savedSetting === "true";
    }
  });



  // Section 4: Saving the settings the user changes to localstorage
  // Saving city focus settings

  cityVariableCheckboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", function() {
      localStorage.setItem(checkbox.id, checkbox.checked);
    });
  });


  // Saving weather metrics for dashboard and forecast

  dashboardCheckboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", function() {
      localStorage.setItem(checkbox.id, checkbox.checked);
    });
  });


  // Saving cities to be displayed on dashboard

  cityToggleCheckboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", function() {
      const cityName = checkbox.dataset.city;
      localStorage.setItem("city-" + cityName, checkbox.checked);
    });
  });


});
