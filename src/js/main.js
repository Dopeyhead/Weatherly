
document.addEventListener("DOMContentLoaded", function() {

  // BURGER MENU ICON TOGGLE FOR NARROW SCREENS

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


  // CITY FOCUS WEATHER SETTINGS

  const cityFocusValues = document.querySelectorAll("[data-city-variable");

  cityFocusValues.forEach(function(value) {
    const setting = value.dataset.cityVariable;
    const savedSetting = localStorage.getItem(setting);

    if (savedSetting === "false") {
      value.style.display = "none";
    }
  });


  // DASHBOARD AND 7-DAY FORECAST SETTINGS

  const weatherValues = document.querySelectorAll("[data-setting]");

  weatherValues.forEach(function(value) {
    const setting = value.dataset.setting;
    let savedSetting = localStorage.getItem(setting);

    // Default settings if the user has not saved any preferences yet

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


  // DASHBOARD CITY SETTINGS

  const dashboardCities = document.querySelectorAll("[data-dashboard-city]");

  dashboardCities.forEach(function(city) {
    const cityName = city.dataset.dashboardCity;
    const savedSetting = localStorage.getItem("city-" + cityName);

    if (savedSetting === "false") {
      city.style.display = "none";
    }
  });


  // FIND ALL THE SETTINGS CHECKBOXES

  const cityVariableCheckboxes = document.querySelectorAll(".city-variable");
  const dashboardCheckboxes = document.querySelectorAll(".dashboard-variable");
  const cityToggleCheckboxes = document.querySelectorAll(".city-toggle");

  const selectionCount = document.getElementById("selectionCount");


  // LOAD SAVED CITY FOCUS SETTINGS

  cityVariableCheckboxes.forEach(function(checkbox) {
    const savedSetting = localStorage.getItem(checkbox.id);

    if (savedSetting !== null) {
      checkbox.checked = savedSetting === "true";
    }
  });


  // LOAD SAVED DASHBOARD AND FORECAST SETTINGS

  dashboardCheckboxes.forEach(function(checkbox) {
    const savedSetting = localStorage.getItem(checkbox.id);

    if (savedSetting !== null) {
      checkbox.checked = savedSetting === "true";
    }
  });


  // LOAD SAVED CITY SETTINGS

  cityToggleCheckboxes.forEach(function(checkbox) {
    const cityName = checkbox.dataset.city;
    const savedSetting = localStorage.getItem("city-" + cityName);

    if (savedSetting !== null) {
      checkbox.checked = savedSetting === "true";
    }
  });


  // UPDATE DASHBOARD SELECTION

  function updateDashboardSelection() {

    if (!selectionCount) {
      return;
    }

    let selected = 0;

    dashboardCheckboxes.forEach(function(checkbox) {
      if (checkbox.checked) {
        selected++;
      }
    });

    dashboardCheckboxes.forEach(function(checkbox) {
      if (!checkbox.checked && selected === 2) {
        checkbox.disabled = true;
      } else {
        checkbox.disabled = false;
      }
    });

    selectionCount.textContent = selected + " of 2 variables selected";
  }


  // SAVE CITY FOCUS SETTINGS

  cityVariableCheckboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", function() {
      localStorage.setItem(checkbox.id, checkbox.checked);
    });
  });


  // SAVE DASHBOARD AND FORECAST SETTINGS

  dashboardCheckboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", function() {
      updateDashboardSelection();
      localStorage.setItem(checkbox.id, checkbox.checked);
    });
  });


  // SAVE CITY SETTINGS

  cityToggleCheckboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", function() {
      const cityName = checkbox.dataset.city;
      localStorage.setItem("city-" + cityName, checkbox.checked);
    });
  });


  // UPDATE PAGE ON LOAD

  updateDashboardSelection();

});
