"use strict";

(function () {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector("#primary-nav");

    if (!header || !toggle || !nav) {
        return;
    }

    // JavaScript is running, so it is safe to collapse the menu on mobile.
    // Without JS this class is never added and the nav stays visible.
    header.classList.add("is-enhanced");

    function setOpen(isOpen) {
        // aria-expanded tells screen readers whether the menu is open.
        toggle.setAttribute("aria-expanded", String(isOpen));
        nav.classList.toggle("is-open", isOpen);
    }

    toggle.addEventListener("click", function () {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Escape closes the menu and returns focus to the button.
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
            setOpen(false);
            toggle.focus();
        }
    });

    // Links are in-page anchors (no page reload), so close the menu after one is chosen.
    nav.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            setOpen(false);
        }
    });
})();