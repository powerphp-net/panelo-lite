$(() => {
  const htmlTag = $("html");
  const computedStyle = window.getComputedStyle(document.body);

  // Toggle Class
  $("[data-toggle-class]").click((ev) => {
    const el = $(ev.currentTarget);
    const className = el.data("toggleClass");
    const content = $(el.data("target"));

    if (content) {
      content.toggleClass(className);
    }
  });

  // Set Percentage Progress Circle
  $("[data-progress-circle]").each((index, el) => {
    const circleTag = $(el).children().first();
    const percentage = $(el).data("progressCircle");
    const r = circleTag.attr("r");
    const c = Math.PI * (r * 2);
    const ptc = ((100 - percentage) / 100) * c;
    circleTag.css({ strokeDashoffset: ptc });
  });

  // dropdown
  $('[data-toggle="dropdown"]').click((ev) => {
    const el = $(ev.currentTarget),
      dropdownOpened = $(".dropdown.open");

    if (el[0].tagName === "INPUT" && !el.parent().hasClass("open")) {
      el.parent().toggleClass("open");
    } else if (el[0].tagName !== "INPUT") {
      el.parent().toggleClass("open");
      dropdownOpened.removeClass("open");
    }
  });

  $(document).click((ev) => {
    const el = ev.target,
      dropdown = $(".dropdown.open");

    if ((dropdown[0] && el.contains(dropdown[0])) || !el.closest(".dropdown")) {
      dropdown.removeClass("open");
    }
  });

  // Toastify
  const toastify = {
    success: (text) =>
      Toastify({
        text,
        className: "!bg-success !text-white !bg-none !rounded-lg",
        position: "center",
      }).showToast(),
    danger: (text) =>
      Toastify({
        text,
        className: "!bg-danger !text-white !bg-none !rounded-lg",
        position: "center",
      }).showToast(),
  };

  $("[data-copy]").click((ev) => {
    const el = $(ev.currentTarget);
    const text = el.data("copy");
    const message = el.data("message");

    window.navigator.clipboard.writeText(text);
    toastify.success(message);
  });

  $("[data-open]").click((ev) => {
    const el = $(ev.currentTarget),
      content = $(el.data("open")),
      scrollbar = el.data("scrollbar");

    openedElement = el.data("open");

    if (content.length > 0) {
      content.addClass("open");

      if (!scrollbar && scrollbar !== undefined) {
        $("html").addClass("overflow-hidden");
      }
    }
  });

  $("[data-toggle-opened]").click((ev) => {
    const el = $(ev.currentTarget),
      content = $(el.data("toggleOpened")),
      scrollbar = el.data("scrollbar");

    openedElement = el.data("open");

    if (content.length > 0) {
      content.toggleClass("open");

      if (!scrollbar && scrollbar !== undefined) {
        $("html").toggleClass("overflow-hidden");
      }
    }
  });

  // Close Element
  $("[data-close]").click((ev) => {
    const el = $(ev.currentTarget),
      content = $(el.data("close"));

    if (content.length > 0) {
      content.removeClass("open");

      setTimeout(() => {
        $("html").removeClass("overflow-hidden");
      }, 300);
    }
  });

  // Show Image
  $("[data-show-image]").change((ev) => {
    const el = $(ev.target);
    const tagImage = $(el.data("showImage"));
    const [file] = el[0].files;
    const formats = ["jpeg", "jpg", "png", "gif"];
    const formatFile = file.name.split(".").at(-1).toLowerCase();
    const allowedSize = 1024 * 5120;

    if (formats.includes(formatFile)) {
      if (file.size <= allowedSize) {
        tagImage[0].src = URL.createObjectURL(file);
      } else {
        ev.target.value = "";
        tagImage[0].src = "./assets/images/avatar/avatar-02.png";
        toastify.danger("سایز آپلود شده مجاز نمیباشد");
      }
    } else {
      ev.target.value = "";
      tagImage[0].src = "./assets/images/avatar/avatar-02.png";
      toastify.danger("فرمت آپلود شده مجاز نمیباشد");
    }
  });

  // Select2
  const iconFromValue = (e) => {
    if (e.element) {
      const { icon } = e.element.dataset;

      if (e.text && icon) {
        return $(`<span class="flex items-center gap-2.25">
          <span>${e.text}</span>
          <img src="${icon}" alt="icon" width="29" height="29" class="w-5.5 h-5.5 rounded-full">
          </span>`);
      } else {
        return e.text;
      }
    }
  };

  if ($(".select-two").length > 0)
    $(".select-two").select2({
      templateResult: iconFromValue,
      templateSelection: iconFromValue,
      minimumResultsForSearch: -1,
    });

  // Bg Body
  const bgBody = window
    .getComputedStyle(document.body, null)
    .getPropertyValue("background-color");

  document.documentElement.style.setProperty("--bg-document", bgBody);

  // Methods Color
  function hexToRgb(hex) {
    // Remove the hash if it exists
    hex = hex.replace("#", "");

    // Convert hex to RGB
    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);

    return { r, g, b };
  }

  function rgbaToRgb(rgba) {
    let result = rgba.match(/\d+(\.\d+)?/g);
    if (!result) return null;
    let r = parseInt(result[0]);
    let g = parseInt(result[1]);
    let b = parseInt(result[2]);
    let a = parseFloat(result[3]);

    return { r, g, b, a };
  }

  function mixColors(rgba, hex) {
    // Convert hex to RGB
    let hexRgb = hexToRgb(hex);

    // Convert rgba to RGB
    let { r: r1, g: g1, b: b1, a } = rgbaToRgb(rgba);

    // Blend the colors based on alpha (opacity) of the rgba color
    let r = Math.round((1 - a) * hexRgb.r + a * r1);
    let g = Math.round((1 - a) * hexRgb.g + a * g1);
    let b = Math.round((1 - a) * hexRgb.b + a * b1);

    // Return the result as a hex color
    return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
  }

  function rgbToHex(r, g, b) {
    // Convert each RGB component to a two-digit hex string and concatenate them
    const toHex = (color) => color.toString(16).padStart(2, "0");

    // Return the combined hex color code
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  const bodyColor = () => {
    const bodyClassList = [...document.body.classList];
    const lightClass = bodyClassList
      .find((s) => s.includes("bg-"))
      .split("bg-")[1];

    const darkClass = bodyClassList
      .find((s) => s.includes("dark:bg-"))
      ?.split("dark:bg-")[1];

    const converterColor = window.getComputedStyle(document.body, null);

    return {
      lightColor: converterColor.getPropertyValue(`--color-${lightClass}`),
      darkColor: converterColor.getPropertyValue(`--color-${darkClass}`),
    };
  };

  const { lightColor, darkColor } = bodyColor();

  const setMixColor = (color) => {
    const colorActiveNav = computedStyle.getPropertyValue("--color-mix-body");
    const colorActiveNavBorder = computedStyle.getPropertyValue(
      "--color-mix-body-border"
    );

    const rgbaBorderColor = rgbaToRgb(colorActiveNavBorder);

    $('[data-mix-body="true"]').each((index, element) => {
      element.style.setProperty(
        "--color-mix-body",
        mixColors(colorActiveNav, color)
      );
      element.style.setProperty(
        "--color-mix-body-border",
        mixColors(
          `rgba(${rgbaBorderColor?.r}, ${rgbaBorderColor?.g}, ${rgbaBorderColor?.b}, 0.0${rgbaBorderColor?.a})`,
          color
        )
      );
    });
  };

  // Dark Mode
  if (
    localStorage.getItem("color-theme") === "dark" ||
    (!("color-theme" in localStorage) &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    htmlTag.addClass("dark");
    document.documentElement.style.setProperty("--bg-document", darkColor);
    setMixColor(darkColor);
  } else {
    htmlTag.removeClass("dark");
    document.documentElement.style.setProperty("--bg-document", lightColor);
    setMixColor(lightColor);
  }

  const themeToggleDarkIcon = $("#theme-toggle-dark-icon");
  const themeToggleLightIcon = $("#theme-toggle-light-icon");

  if (
    localStorage.getItem("color-theme") === "dark" ||
    (!("color-theme" in localStorage) &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    themeToggleLightIcon.removeClass("hidden");
  } else {
    themeToggleDarkIcon.removeClass("hidden");
  }

  const themeToggleBtn = $("#theme-toggle");

  themeToggleBtn.click(() => {
    // toggle icons inside button
    themeToggleDarkIcon.toggleClass("hidden");
    themeToggleLightIcon.toggleClass("hidden");

    // if set via local storage previously
    if (localStorage.getItem("color-theme")) {
      if (localStorage.getItem("color-theme") === "light") {
        htmlTag.addClass("dark");
        localStorage.setItem("color-theme", "dark");
        document.documentElement.style.setProperty("--bg-document", darkColor);
        setMixColor(darkColor);
      } else {
        htmlTag.removeClass("dark");
        localStorage.setItem("color-theme", "light");
        document.documentElement.style.setProperty("--bg-document", lightColor);
        setMixColor(lightColor);
      }

      // if NOT set via local storage previously
    } else {
      if (document.documentElement.classList.contains("dark")) {
        htmlTag.removeClass("dark");
        localStorage.setItem("color-theme", "light");
      } else {
        htmlTag.addClass("dark");
        localStorage.setItem("color-theme", "dark");
      }
    }
  });

  // Check Activing Nav Sidebar Two
  $("#sidebar-mobile-two").each((index, sidebar) => {
    if (!$(sidebar).find("li.active").length) {
      $(sidebar).addClass("bg-white").prev().addClass("!rounded-none");
      $(sidebar).prev().addClass("!rounded-none");
      $(sidebar).next().addClass("!rounded-none");
    }
  });

  // Swiper Notifications
  const swiperNotification = $(".swiper-notifications");

  if (swiperNotification.length > 0) {
    new Swiper(".swiper-notifications", {
      slidesPerView: 1,
      spaceBetween: 0,
      direction: "vertical",
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        type: "bullets",
        clickable: true,
      },
      effect: "cube",
      cubeEffect: {
        slideShadows: false,
        shadow: false,
      },
      on: {
        init: (s) => {
          const { el, slides } = s;
          const heightSwiper = $(slides.at(0)).children().height();

          $(el).height(heightSwiper);
        },
      },
    });
  }

  // Tabs
  $('[data-toggle="tab"]').click((ev) => {
    const el = $(ev.currentTarget),
      parent = el.parent(),
      content = $($(el).data("target"));

    if (content.length > 0 && !el.hasClass("active")) {
      el.toggleClass("active");

      if (el.hasClass("active")) {
        if (el.parent().hasClass("swiper-slide")) {
          el.closest(".swiper")
            .find("[data-toggle]")
            .each((index, item) => {
              $(item).removeClass("active");
              $($(item).data("target")).removeClass("active");
              $($(item).data("target")).removeAttr("style");
            });
        } else {
          parent.children().each((index, item) => {
            $(item).removeClass("active");
            $($(item).data("target")).removeClass("active");
            $($(item).data("target")).removeAttr("style");
          });
        }

        el.addClass("active");
        content.addClass("active");
        content.css({ opacity: 0 });

        setTimeout(() => {
          content.css({ opacity: 1 });
        }, 5);
      }
    }
  });
});
