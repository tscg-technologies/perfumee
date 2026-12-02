document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // MOBILE NAVIGATION
  // ==========================================

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const dropdown = document.querySelector(".nav-dropdown");
  const dropdownToggle = document.querySelector(".dropdown-toggle");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // Mobile dropdown
  dropdownToggle.addEventListener("click", () => {
    dropdown.classList.toggle("dropdown-open");
  });

  // Close mobile menu when a navigation link is clicked
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      dropdown.classList.remove("dropdown-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  // ==========================================
  // FRAGRANCE FILTERING
  // ==========================================

  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");
  const familyLinks = document.querySelectorAll("[data-family-link]");

  function filterProducts(selectedFamily) {
    filterButtons.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === selectedFamily
      );
    });

    productCards.forEach(card => {
      const cardFamily = card.dataset.family;

      const shouldShow =
        selectedFamily === "all" ||
        cardFamily === selectedFamily;

      card.classList.toggle("is-hidden", !shouldShow);
    });
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterProducts(button.dataset.filter);
    });
  });

  // Clicking a fragrance family card filters the collection
  familyLinks.forEach(link => {
    link.addEventListener("click", () => {
      const family = link.dataset.familyLink;

      filterProducts(family);
    });
  });

  // ==========================================
  // FRAGRANCE DETAIL MODAL
  // ==========================================

  const productModal = document.getElementById("productModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalPrice = document.getElementById("modalPrice");
  const modalDescription = document.getElementById("modalDescription");
  const modalNotes = document.getElementById("modalNotes");
  const modalEnquire = document.getElementById("modalEnquire");
  const modalCloseButtons = document.querySelectorAll("[data-close-modal]");

  function openProductModal(card) {
    modalTitle.textContent = card.dataset.name;
    modalPrice.textContent = card.dataset.price;
    modalDescription.textContent = card.dataset.description;
    modalNotes.textContent = card.dataset.notes;

    productModal.classList.add("open");
    productModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    productModal.querySelector(".modal-close").focus();
  }

  function closeProductModal() {
    productModal.classList.remove("open");
    productModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll(".view-product").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".product-card");
      openProductModal(card);
    });
  });

  modalCloseButtons.forEach(button => {
    button.addEventListener("click", closeProductModal);
  });

  // Close modal with Escape key
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && productModal.classList.contains("open")) {
      closeProductModal();
    }
  });

  // Close modal before navigating to contact
  modalEnquire.addEventListener("click", () => {
    closeProductModal();
  });

  // ==========================================
  // FAQ ACCORDION
  // ==========================================

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close other FAQ items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove("active");
        otherItem.querySelector(".faq-question")
          .setAttribute("aria-expanded", "false");
      });

      // Open selected FAQ item
      if (!isActive) {
        item.classList.add("active");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  // ==========================================
  // ENQUIRY FORM VALIDATION
  // ==========================================

  const enquiryForm = document.getElementById("enquiryForm");
  const formStatus = document.getElementById("formStatus");

  enquiryForm.addEventListener("submit", event => {
    event.preventDefault();

    formStatus.classList.remove("error");

    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();

      formStatus.textContent =
        "Please complete the required fields correctly.";

      formStatus.classList.add("error");
      return;
    }

    formStatus.textContent =
      "Thank you! Your demo enquiry has been submitted successfully.";

    enquiryForm.reset();
  });

  // ==========================================
  // BACK TO TOP
  // ==========================================

  const backToTop = document.getElementById("backToTop");

  function updateBackToTop() {
    if (window.scrollY > 450) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }

  window.addEventListener("scroll", updateBackToTop);

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // ==========================================
  // SCROLL REVEAL ANIMATIONS
  // ==========================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("revealed");
    });
  }

  // ==========================================
  // SMOOTH SCROLL FOR INTERNAL LINKS
  // ==========================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        history.replaceState(null, "", targetId);
      }
    });
  });

});
