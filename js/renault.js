(() => {
  'use strict';

  const configCategories = ['exterior', 'llantas'];
  const financeRules = {
    entrada: { label: 'Entrada', integer: false },
    plazo: { label: 'Plazo', integer: true },
    'pago-final': { label: 'Pago final', integer: false }
  };

  const getVisibleLabel = (input) => {
    const labels = Array.from(input.labels || []);
    const associatedLabels = labels.length > 0
      ? labels
      : [input.closest('label')].filter(Boolean);

    return associatedLabels
      .map((label) => label.textContent.replace(/\s+/g, ' ').trim())
      .filter(Boolean)
      .join(', ');
  };

  const updateConfigSummary = (category) => {
    const summaryItems = document.querySelectorAll(
      `[data-config-summary="${category}"]`
    );

    if (summaryItems.length === 0) {
      return;
    }

    const selectedChoices = Array.from(
      document.querySelectorAll(`[data-config-choice="${category}"]:checked`)
    );
    const selectedLabels = selectedChoices
      .map(getVisibleLabel)
      .filter(Boolean);
    const summaryText = selectedLabels.length > 0
      ? selectedLabels.join(', ')
      : 'Sin seleccionar';

    summaryItems.forEach((summaryItem) => {
      summaryItem.setAttribute('aria-live', 'polite');
      summaryItem.setAttribute('aria-atomic', 'true');
      summaryItem.textContent = summaryText;
    });
  };

  const initializeConfigurator = () => {
    configCategories.forEach((category) => {
      const choices = document.querySelectorAll(
        `[data-config-choice="${category}"]`
      );

      choices.forEach((choice) => {
        choice.addEventListener('change', () => updateConfigSummary(category));
      });

      updateConfigSummary(category);
    });
  };

  const initializeWheelPreview = () => {
    const choices = Array.from(
      document.querySelectorAll('[data-config-choice="llantas"]')
    );

    if (choices.length === 0) {
      return;
    }

    const preview = document.querySelector('[data-llanta-preview]');
    const caption = document.querySelector('[data-llanta-caption]');

    if (
      !(preview instanceof HTMLImageElement) ||
      !(caption instanceof HTMLElement) ||
      choices.some((choice) =>
        !(choice instanceof HTMLInputElement) ||
        choice.type !== 'radio' ||
        !choice.dataset.llantaImagen ||
        !choice.dataset.llantaAlt ||
        !getVisibleLabel(choice)
      )
    ) {
      console.error('Faltan elementos válidos para la vista previa de llantas.');
      return;
    }

    const renderChoice = (choice) => {
      preview.src = choice.dataset.llantaImagen;
      preview.alt = choice.dataset.llantaAlt;
      caption.textContent = getVisibleLabel(choice);
    };

    choices.forEach((choice) => {
      choice.addEventListener('change', () => {
        if (choice.checked) {
          renderChoice(choice);
        }
      });
    });

    const selectedChoice = choices.find((choice) => choice.checked);

    if (!selectedChoice) {
      console.error('No hay una opción de llantas seleccionada.');
      return;
    }

    renderChoice(selectedChoice);
  };

  const initializeExteriorGallery = () => {
    const galleryHooks = [
      '[data-exterior-open]',
      '[data-exterior-preview]',
      '[data-exterior-dialog]',
      '[data-exterior-title]',
      '[data-exterior-close]',
      '[data-exterior-slide]',
      '[data-exterior-position]',
      '[data-exterior-prev]',
      '[data-exterior-next]'
    ];
    const hasGalleryHooks = galleryHooks.some((selector) =>
      document.querySelector(selector)
    );

    if (!hasGalleryHooks) {
      return;
    }

    const openButton = document.querySelector('[data-exterior-open]');
    const preview = document.querySelector('[data-exterior-preview]');
    const dialog = document.querySelector('[data-exterior-dialog]');
    const title = document.querySelector('[data-exterior-title]');
    const closeButton = document.querySelector('[data-exterior-close]');
    const slide = document.querySelector('[data-exterior-slide]');
    const position = document.querySelector('[data-exterior-position]');
    const previousButton = document.querySelector('[data-exterior-prev]');
    const nextButton = document.querySelector('[data-exterior-next]');
    const choices = Array.from(
      document.querySelectorAll('[data-config-choice="exterior"]')
    );

    if (
      !(openButton instanceof HTMLButtonElement) ||
      !(preview instanceof HTMLImageElement) ||
      !(dialog instanceof HTMLDialogElement) ||
      !(title instanceof HTMLElement) ||
      !(closeButton instanceof HTMLButtonElement) ||
      !(slide instanceof HTMLImageElement) ||
      !(position instanceof HTMLElement) ||
      !(previousButton instanceof HTMLButtonElement) ||
      !(nextButton instanceof HTMLButtonElement) ||
      choices.length === 0 ||
      choices.some((choice) =>
        !(choice instanceof HTMLInputElement) || choice.type !== 'radio'
      )
    ) {
      console.error('Faltan elementos válidos para la galería exterior.');
      return;
    }

    const views = [
      { label: 'Frontal', description: 'frontal', attribute: 'exteriorFrontal' },
      { label: 'Perfil', description: 'de perfil', attribute: 'exteriorPerfil' },
      {
        label: 'Perspectiva',
        description: 'en perspectiva',
        attribute: 'exteriorPerspectiva'
      },
      { label: 'Posterior', description: 'posterior', attribute: 'exteriorPosterior' }
    ];
    const incompleteChoice = choices.find((choice) =>
      views.some((view) => !choice.dataset[view.attribute]) ||
      !getVisibleLabel(choice)
    );

    if (incompleteChoice) {
      console.error('Una opción exterior no tiene color o imágenes completas.');
      return;
    }

    if (
      typeof dialog.showModal !== 'function' ||
      typeof dialog.close !== 'function'
    ) {
      console.error('El navegador no admite el diálogo modal de la galería.');
      return;
    }

    let activeViewIndex = 2;

    const getSelectedChoice = () =>
      choices.find((choice) => choice.checked);

    const getColorName = (choice) => {
      const label = getVisibleLabel(choice);
      const separatorIndex = label.indexOf(' - ');
      return separatorIndex === -1
        ? label
        : label.slice(0, separatorIndex).trim();
    };

    const renderView = (choice, viewIndex) => {
      const view = views[viewIndex];

      if (!view) {
        console.error('No se pudo encontrar la vista exterior seleccionada.');
        return false;
      }

      const imageSource = choice.dataset[view.attribute];
      const previewSource = choice.dataset[views[2].attribute];

      if (!imageSource || !previewSource) {
        console.error('No se pudo encontrar la imagen de la vista exterior.');
        return false;
      }

      const colorName = getColorName(choice);
      preview.src = previewSource;
      preview.alt =
        `Renault Clio Sunset Coast en color ${colorName}, vista en perspectiva`;
      slide.src = imageSource;
      slide.alt =
        `Renault Clio Sunset Coast en color ${colorName}, vista ${view.description}`;
      title.textContent = colorName;
      position.textContent =
        `Vista ${viewIndex + 1} de ${views.length}: ${view.label} — ${colorName}`;
      openButton.setAttribute(
        'aria-label',
        `Abrir las cuatro vistas exteriores del color ${colorName}`
      );

      const carousel = dialog.querySelector('[aria-roledescription="carrusel"]');
      if (carousel) {
        carousel.setAttribute(
          'aria-label',
          `Vistas del color exterior ${colorName}`
        );
      }

      return true;
    };

    const renderSelectedView = (viewIndex) => {
      const selectedChoice = getSelectedChoice();

      if (!selectedChoice) {
        console.error('Selecciona un color antes de mostrar la galería exterior.');
        return false;
      }

      return renderView(selectedChoice, viewIndex);
    };

    const moveView = (direction) => {
      activeViewIndex =
        (activeViewIndex + direction + views.length) % views.length;
      renderSelectedView(activeViewIndex);
    };

    choices.forEach((choice) => {
      choice.addEventListener('change', () => {
        if (!choice.checked) {
          return;
        }

        renderView(choice, dialog.open ? activeViewIndex : 2);
      });
    });

    openButton.addEventListener('click', () => {
      activeViewIndex = 2;

      if (!renderSelectedView(activeViewIndex)) {
        return;
      }

      if (!dialog.open) {
        dialog.showModal();
      }
    });

    closeButton.addEventListener('click', () => {
      if (dialog.open) {
        dialog.close();
      }
    });

    dialog.addEventListener('keydown', (event) => {
      const target = event.target;
      const controlHandlesEscape =
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement ||
        (target instanceof HTMLElement && target.isContentEditable);

      if (
        event.key === 'Escape' &&
        dialog.open &&
        !event.defaultPrevented &&
        !controlHandlesEscape
      ) {
        dialog.close();
      }
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog && dialog.open) {
        dialog.close();
      }
    });

    previousButton.addEventListener('click', () => moveView(-1));
    nextButton.addEventListener('click', () => moveView(1));

    const selectedChoice = getSelectedChoice();
    if (selectedChoice) {
      renderView(selectedChoice, activeViewIndex);
    } else {
      console.error('No hay un color exterior seleccionado para la galería.');
    }
  };

  const getFinanceIssue = (field, rule) => {
    if (field.validity && field.validity.badInput) {
      return `${rule.label}: introduce un número válido.`;
    }

    const rawValue = field.value.trim();

    if (rawValue === '') {
      return '';
    }

    const numericValue = Number(rawValue);

    if (!Number.isFinite(numericValue)) {
      return `${rule.label}: introduce un número válido.`;
    }

    if (numericValue < 0) {
      return `${rule.label}: el valor no puede ser negativo.`;
    }

    if (rule.integer && numericValue <= 0) {
      return `${rule.label}: debe ser un número entero positivo de meses.`;
    }

    if (rule.integer && !Number.isInteger(numericValue)) {
      return `${rule.label}: el plazo debe ser un número entero de meses.`;
    }

    return '';
  };

  const initializeFinanceForm = () => {
    const fields = Array.from(
      document.querySelectorAll('[data-finance-field]')
    ).filter((field) => Object.prototype.hasOwnProperty.call(
      financeRules,
      field.dataset.financeField
    ));
    const quotaResult = document.querySelector(
      '[data-finance-result="cuota"]'
    );
    const noticeResult = document.querySelector(
      '[data-finance-result="aviso"]'
    );

    if (fields.length === 0 || !quotaResult || !noticeResult) {
      return;
    }

    const updateFinanceStatus = () => {
      const issues = fields.map((field) => {
        const rule = financeRules[field.dataset.financeField];
        const issue = getFinanceIssue(field, rule);

        if (issue) {
          field.setAttribute('aria-invalid', 'true');
        } else {
          field.removeAttribute('aria-invalid');
        }

        return issue;
      }).filter(Boolean);

      quotaResult.textContent = 'Estimación no disponible.';

      const officialConditionsNotice =
        'No hay una estimación habilitada porque faltan el precio del vehículo, ' +
        'el TIN/TAE, las comisiones y las condiciones contractuales oficiales. ' +
        'La validación es local y no se envía información.';
      const validationNotice = issues.length > 0
        ? ` Revisa los campos marcados: ${issues.join(' ')}`
        : '';

      noticeResult.textContent = `${officialConditionsNotice}${validationNotice}`;
    };

    fields.forEach((field) => {
      field.addEventListener('input', updateFinanceStatus);
    });

    const forms = new Set(
      fields.map((field) => field.closest('form')).filter(Boolean)
    );
    forms.forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        updateFinanceStatus();
      });
    });
  };

  const initializeFigureReveal = () => {
    const figures = Array.from(document.querySelectorAll('.cifras .cifra'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (figures.length === 0 || reducedMotion.matches || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('cifra--visible');
          entry.target.classList.remove('cifra--revelacion-pendiente');
          currentObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: '0px 0px -8% 0px'
    });

    figures.forEach((figure) => {
      figure.classList.add('cifra--revelacion-pendiente');
      observer.observe(figure);
    });
  };

  const initializeScrollVideo = () => {
    const container = document.querySelector('[data-scroll-video]');
    const video = container && container.querySelector('[data-scroll-video-track]');

    if (!container || !video) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameRequested = false;
    let seekPending = false;
    let easedTime = null;
    let previousFrameTime = 0;
    let previousSeekTime = 0;

    const updateVideoFrame = (frameTime) => {
      frameRequested = false;

      if (reducedMotion.matches || seekPending || video.seeking || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }

      const containerTop = container.getBoundingClientRect().top + window.scrollY;
      const scrollDistance = Math.max(0, container.offsetHeight - window.innerHeight);
      const progress = scrollDistance === 0
        ? 0
        : Math.min(1, Math.max(0, (window.scrollY - containerTop) / scrollDistance));
      const targetTime = Math.min(video.duration - 0.04, progress * video.duration);
      const elapsed = previousFrameTime === 0
        ? 16
        : Math.min(frameTime - previousFrameTime, 64);
      const interpolation = 1 - Math.exp(-elapsed / 420);

      previousFrameTime = frameTime;
      easedTime = easedTime === null
        ? video.currentTime
        : easedTime + (targetTime - easedTime) * interpolation;

      if (Math.abs(video.currentTime - easedTime) > 0.08) {
        if (frameTime - previousSeekTime >= 140) {
          seekPending = true;
          previousSeekTime = frameTime;
          video.currentTime = Math.max(0, easedTime);
        }
      }

      if (Math.abs(easedTime - targetTime) > 0.02 || Math.abs(video.currentTime - easedTime) > 0.08) {
        requestVideoFrame();
      }
    };

    const requestVideoFrame = () => {
      if (!frameRequested) {
        frameRequested = true;
        window.requestAnimationFrame(updateVideoFrame);
      }
    };

    const syncMotionPreference = () => {
      if (reducedMotion.matches) {
        video.pause();
        video.hidden = true;
        seekPending = false;
        easedTime = null;
        previousFrameTime = 0;
        previousSeekTime = 0;
        window.removeEventListener('scroll', requestVideoFrame);
        window.removeEventListener('resize', requestVideoFrame);
        return;
      }

      video.hidden = false;
      video.pause();
      seekPending = false;
      easedTime = null;
      previousFrameTime = 0;
      previousSeekTime = 0;
      window.addEventListener('scroll', requestVideoFrame, { passive: true });
      window.addEventListener('resize', requestVideoFrame, { passive: true });
      requestVideoFrame();
    };

    video.addEventListener('loadedmetadata', requestVideoFrame);
    video.addEventListener('seeked', () => {
      seekPending = false;
      requestVideoFrame();
    });
    video.addEventListener('error', () => {
      console.warn('No se pudo cargar el vídeo de fondo de las secciones.');
    }, { once: true });
    reducedMotion.addEventListener('change', syncMotionPreference);
    syncMotionPreference();
  };

  let startEditionTypewriters = () => {};

  const initializeEditionTypewriters = () => {
    const editions = Array.from(document.querySelectorAll('.pagina--inicio .portada__edicion'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (editions.length === 0) {
      return;
    }

    if (reducedMotion.matches) {
      return;
    }

    editions.forEach((edition) => {
      const text = edition.textContent.trim();

      if (!text) {
        return;
      }

      edition.dataset.typewriterText = text;
      edition.setAttribute('aria-label', text);
      edition.textContent = '';

      edition.dataset.typewriterReady = 'true';
    });

    const startTypewriter = (edition) => {
      if (edition.dataset.typewriterStarted === 'true') {
        return;
      }

      edition.dataset.typewriterStarted = 'true';
      edition.classList.add('portada__edicion--escribiendo');

      const text = edition.dataset.typewriterText || '';
      let characterIndex = 0;

      const writeNextCharacter = () => {
        edition.textContent = text.slice(0, characterIndex + 1);
        characterIndex += 1;

        if (characterIndex < text.length) {
          window.setTimeout(writeNextCharacter, 65);
        } else {
          window.setTimeout(() => {
            edition.classList.remove('portada__edicion--escribiendo');
            edition.removeAttribute('aria-label');
          }, 500);
        }
      };

      window.setTimeout(writeNextCharacter, 180);
    };

    startEditionTypewriters = () => {
      editions.forEach((edition) => {
        const hero = edition.closest('.portada');

        if (!hero || !hero.classList.contains('portada--intro')) {
          startTypewriter(edition);
        }
      });
    };
  };

  const initializeIntroVideo = () => {
    const video = document.querySelector('[data-intro-video]');

    if (!video) {
      return;
    }

    const hero = video.closest('.portada');
    const content = hero && hero.querySelector('.portada__contenido');
    const header = document.querySelector('.cabecera');

    if (!hero || !content || !header) {
      console.error('Faltan elementos requeridos para la introducción de vídeo.');
      return;
    }

    const updateHeaderHeight = () => {
      document.documentElement.style.setProperty(
        '--alto-cabecera',
        `${header.getBoundingClientRect().height}px`
      );
    };
    const revealContent = () => {
      hero.classList.remove('portada--intro');
      hero.classList.add('portada--revelada');
      content.inert = false;
      content.removeAttribute('aria-hidden');
      startEditionTypewriters();
    };

    updateHeaderHeight();
    new ResizeObserver(updateHeaderHeight).observe(header);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleVideoEnd = () => revealContent();
    const handleVideoError = () => {
      console.warn('No se pudo cargar el vídeo de portada; se muestran los textos.');
      revealContent();
    };

    if (reducedMotion.matches) {
      video.hidden = true;
      revealContent();
      return;
    }

    hero.classList.add('portada--intro');
    content.inert = true;
    content.setAttribute('aria-hidden', 'true');
    video.addEventListener('ended', handleVideoEnd, { once: true });
    video.addEventListener('error', handleVideoError, { once: true });
    video.play().catch((error) => {
      if (error.name !== 'AbortError') {
        console.warn('No se pudo reproducir el vídeo de portada.', error);
        revealContent();
      }
    });
  };

  const initialize = () => {
    initializeConfigurator();
    initializeWheelPreview();
    initializeExteriorGallery();
    initializeFinanceForm();
    initializeFigureReveal();
    initializeScrollVideo();
    initializeEditionTypewriters();
    initializeIntroVideo();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
