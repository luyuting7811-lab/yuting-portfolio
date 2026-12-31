// Reefline static-site behavior: flat-route preview, demo form, and session-only demo cart.
document.addEventListener('DOMContentLoaded', () => {
  const localPages = {
    '/about': 'about.html',
    '/solutions': 'solutions.html',
    '/surf-mineral-spf50': 'products/surf-mineral-spf50.html',
    '/reef-safe-tinted': 'products/reef-safe-tinted.html',
    '/waterproof-sport-stick': 'products/waterproof-sport-stick.html',
    '/sensitive-kids-mineral': 'products/sensitive-kids-mineral.html',
    '/after-sun-soothing-gel': 'products/after-sun-soothing-gel.html',
    '/reef-safe-lip-balm': 'products/reef-safe-lip-balm.html',
    '/blog': 'blog/index.html',
    '/blog/why-reef-safe-sunscreen-matters': 'blog/why-reef-safe-sunscreen-matters.html',
    '/blog/best-sunscreen-for-surfing-lips': 'blog/best-sunscreen-for-surfing-lips.html',
    '/blog/mineral-vs-chemical-sunscreen-for-surfing': 'blog/mineral-vs-chemical-sunscreen-for-surfing.html',
    '/blog/how-to-reapply-sunscreen-while-surfing': 'blog/how-to-reapply-sunscreen-while-surfing.html',
    '/blog/what-does-80-minute-water-resistant-mean': 'blog/what-does-80-minute-water-resistant-mean.html',
    '/blog/surf-trip-sun-protection-packing-list': 'blog/surf-trip-sun-protection-packing-list.html',
    '/blog/post-surf-skin-care-routine-saltwater': 'blog/post-surf-skin-care-routine-saltwater.html',
    '/blog/cold-water-surfing-sun-wind-protection': 'blog/cold-water-surfing-sun-wind-protection.html',
    '/blog/how-to-avoid-white-cast-mineral-sunscreen': 'blog/how-to-avoid-white-cast-mineral-sunscreen.html',
    '/blog/surfing-with-sensitive-skin-rash-prevention': 'blog/surfing-with-sensitive-skin-rash-prevention.html'
  };

  window.reeflineNavigateTo = (target) => {
    if (target instanceof HTMLAnchorElement) {
      window.location.assign(target.href);
      return;
    }
    const route = String(target || '');
    const destination = localPages[route] ? (/\/(products|blog)\//.test(location.pathname)?'../':'')+localPages[route] : route;
    window.location.assign(new URL(destination, location.href).href);
  };

  const stage = document.querySelector('[data-underwater-stage]');
  if (stage) {
    const hotspots = Array.from(stage.querySelectorAll('[data-hotspot]'));
    const spotlight = stage.querySelector('.caustics-spotlight');
    const transitionLayer = stage.querySelector('[data-stage-transition]');
    const turbulence = document.querySelector('#hero-water-ripple feTurbulence');
    const displacement = document.querySelector('#hero-water-ripple feDisplacementMap');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hasDragPlugin = Boolean(window.gsap && window.Draggable);
    let pointerFrame = 0;
    let pendingPoint = null;
    let lastFilterUpdate = 0;

    let tiltX;
    let tiltY;
    let driftX;
    let driftY;
    if (!reducedMotion.matches && window.gsap) {
      tiltX = gsap.quickTo(stage, 'rotationX', { duration: 0.55, ease: 'power2.out' });
      tiltY = gsap.quickTo(stage, 'rotationY', { duration: 0.55, ease: 'power2.out' });
      driftX = gsap.quickTo(stage, 'x', { duration: 0.65, ease: 'power2.out' });
      driftY = gsap.quickTo(stage, 'y', { duration: 0.65, ease: 'power2.out' });
    }

    const updateWater = (event) => {
      const rect = stage.getBoundingClientRect();
      pendingPoint = {
        x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
      };
      if (pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        pointerFrame = 0;
        if (!pendingPoint) return;
        const { x, y } = pendingPoint;
        stage.style.setProperty('--pointer-x', `${x * 100}%`);
        stage.style.setProperty('--pointer-y', `${y * 100}%`);
        if (!reducedMotion.matches) {
          tiltX?.((0.5 - y) * 2.2);
          tiltY?.((x - 0.5) * 2.6);
          driftX?.((0.5 - x) * 3.5);
          driftY?.((0.5 - y) * 2.5);
          stage.classList.add('is-rippling');
          const now = performance.now();
          if (now - lastFilterUpdate > 90) {
            lastFilterUpdate = now;
            const frequency = 0.009 + Math.abs(x - 0.5) * 0.008 + Math.abs(y - 0.5) * 0.006;
            const scale = 2 + Math.round((Math.abs(x - 0.5) + Math.abs(y - 0.5)) * 8);
            if (window.gsap && turbulence && displacement) {
              gsap.to(turbulence, { attr: { baseFrequency: `${frequency.toFixed(3)} ${(frequency * 1.28).toFixed(3)}` }, duration: 0.28, overwrite: 'auto' });
              gsap.to(displacement, { attr: { scale }, duration: 0.28, overwrite: 'auto' });
            } else {
              turbulence?.setAttribute('baseFrequency', `${frequency.toFixed(3)} ${(frequency * 1.28).toFixed(3)}`);
              displacement?.setAttribute('scale', String(scale));
            }
          }
        }
      });
    };
    stage.addEventListener('pointermove', updateWater, { passive: true });
    stage.addEventListener('pointerleave', () => {
      stage.classList.remove('is-rippling');
      stage.style.setProperty('--pointer-x', '50%');
      stage.style.setProperty('--pointer-y', '50%');
      if (!reducedMotion.matches && window.gsap) gsap.to(stage, { rotationX: 0, rotationY: 0, x: 0, y: 0, duration: 0.7, ease: 'power2.out', overwrite: 'auto' });
      displacement?.setAttribute('scale', '0');
    }, { passive: true });

    const navigateWithRipple = (hotspot) => {
      const stageRect = stage.getBoundingClientRect();
      const hotspotRect = hotspot.getBoundingClientRect();
      stage.style.setProperty('--transition-x', `${((hotspotRect.left + hotspotRect.width / 2 - stageRect.left) / stageRect.width) * 100}%`);
      stage.style.setProperty('--transition-y', `${((hotspotRect.top + hotspotRect.height / 2 - stageRect.top) / stageRect.height) * 100}%`);
      hotspot.classList.add('is-transitioning');
      const destination=()=>{window.reeflineNavigateTo(hotspot);setTimeout(()=>{if(window.gsap){gsap.set(transitionLayer,{scale:1,opacity:0});gsap.set(hotspot,{scale:1,opacity:1})}transitionLayer.classList.remove('is-active')},540)};
      if (reducedMotion.matches) {
        destination();
      } else if (window.gsap) {
        gsap.to(hotspot, { scale: 0.78, opacity: 0.2, duration: 0.16, ease: 'power2.in', overwrite: 'auto' });
        gsap.to(transitionLayer, { scale: 2.3, opacity: 1, duration: 0.36, ease: 'power2.in', overwrite: 'auto', onComplete: destination });
      } else {
        transitionLayer.classList.add('is-active');
        window.setTimeout(destination, 300);
      }
    };

    const bounceBack = (hotspot) => {
      hotspot.classList.remove('is-dragging');
      if (window.gsap && !reducedMotion.matches) {
        gsap.to(hotspot, { x: 0, y: 0, duration: 1.1, ease: 'elastic.out(1, 0.4)', overwrite: 'auto', onComplete: () => hotspot.classList.remove('is-transitioning') });
      } else if (window.gsap) {
        gsap.set(hotspot, { x: 0, y: 0 });
        hotspot.classList.remove('is-transitioning');
      } else {
        hotspot.style.setProperty('--drag-x', '0px');
        hotspot.style.setProperty('--drag-y', '0px');
        hotspot.classList.remove('is-transitioning');
      }
    };

    hotspots.forEach((hotspot) => {
      hotspot.addEventListener('pointermove', (event) => {
        const bounds = hotspot.getBoundingClientRect();
        const x = Math.max(24, Math.min(bounds.width - 24, event.clientX - bounds.left));
        const y = Math.max(18, Math.min(bounds.height - 8, event.clientY - bounds.top));
        hotspot.style.setProperty('--tooltip-x', `${x}px`);
        hotspot.style.setProperty('--tooltip-y', `${y}px`);
      }, { passive: true });

      hotspot.addEventListener('click', (event) => {
        if (hotspot.dataset.suppressClick === 'true') {
          event.preventDefault();
          hotspot.dataset.suppressClick = 'false';
          return;
        }
        event.preventDefault();
        navigateWithRipple(hotspot);
      });

      if (hasDragPlugin) {
        hotspot.classList.add('uses-gsap-drag');
        Draggable.create(hotspot, {
          type: 'x,y',
          bounds: stage,
          edgeResistance: 0.72,
          dragClickables: true,
          minimumMovement: 3,
          onPress() {
            this._reeflineStartX = this.x;
            this._reeflineStartY = this.y;
            hotspot.classList.add('is-dragging');
          },
          onDragEnd() {
            const distance = Math.hypot(this.x - this._reeflineStartX, this.y - this._reeflineStartY);
            hotspot.classList.remove('is-dragging');
            if (distance > 45) {
              hotspot.dataset.suppressClick = 'true';
              navigateWithRipple(hotspot);
            } else if (distance > 3) {
              hotspot.dataset.suppressClick = 'true';
              bounceBack(hotspot);
              window.setTimeout(() => { hotspot.dataset.suppressClick = 'false'; }, 120);
            } else {
              hotspot.classList.remove('is-dragging');
            }
          }
        });
      } else {
        let pointerStart = null;
        let pointerMoved = false;
        hotspot.addEventListener('pointerdown', (event) => {
          if (!event.isPrimary || event.button > 0) return;
          pointerStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
          pointerMoved = false;
          hotspot.setPointerCapture?.(event.pointerId);
          hotspot.classList.add('is-dragging');
        });
        hotspot.addEventListener('pointermove', (event) => {
          if (!pointerStart || pointerStart.id !== event.pointerId) return;
          const dx = event.clientX - pointerStart.x;
          const dy = event.clientY - pointerStart.y;
          if (Math.hypot(dx, dy) > 3) pointerMoved = true;
          if (pointerMoved) {
            hotspot.style.setProperty('--drag-x', `${dx}px`);
            hotspot.style.setProperty('--drag-y', `${dy}px`);
          }
        });
        const finishPointerDrag = (event) => {
          if (!pointerStart || pointerStart.id !== event.pointerId) return;
          const dx = event.clientX - pointerStart.x;
          const dy = event.clientY - pointerStart.y;
          const distance = Math.hypot(dx, dy);
          pointerStart = null;
          hotspot.classList.remove('is-dragging');
          if (distance > 45) {
            hotspot.dataset.suppressClick = 'true';
            navigateWithRipple(hotspot);
          } else if (distance > 3) {
            hotspot.dataset.suppressClick = 'true';
            bounceBack(hotspot);
            window.setTimeout(() => { hotspot.dataset.suppressClick = 'false'; }, 120);
          }
        };
        hotspot.addEventListener('pointerup', finishPointerDrag);
        hotspot.addEventListener('pointercancel', finishPointerDrag);
      }
    });
  }

  document.querySelectorAll('[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = form.querySelector('[role="status"]');
      if (status) status.hidden = false;
    });
  });

  const drawerMarkup = '<div class="cart-backdrop" data-cart-backdrop hidden></div>' +
    '<aside class="cart-drawer" data-cart-drawer role="dialog" aria-modal="true" aria-labelledby="cart-title" hidden>' +
    '<div class="cart-drawer-head"><div><p class="eyebrow">REEFLINE · DEMO</p><h2 id="cart-title">Your Cart</h2></div><button class="cart-close" type="button" data-cart-close aria-label="Close cart">×</button></div>' +
    '<div class="cart-items" data-cart-items><p data-cart-empty>Your cart is empty.</p></div>' +
    '<div class="cart-total"><span>Demo total</span><strong data-cart-total>$0.00</strong></div>' +
    '<p class="cart-disclaimer">Demo cart only. No order or payment will be processed.</p>' +
    '<button class="button button-primary cart-checkout" type="button" data-checkout-demo>Checkout · Demo</button>' +
    '<p class="cart-status" data-cart-status role="status" aria-live="polite"></p></aside>';
  if (!document.querySelector('[data-cart-drawer]')) document.body.insertAdjacentHTML('beforeend', drawerMarkup);

  const drawer = document.querySelector('[data-cart-drawer]');
  const backdrop = document.querySelector('[data-cart-backdrop]');
  const closeButton = document.querySelector('[data-cart-close]');
  const openButtons = document.querySelectorAll('[data-cart-open]');
  const countNodes = document.querySelectorAll('[data-cart-count]');
  const itemsContainer = document.querySelector('[data-cart-items]');
  const totalNode = document.querySelector('[data-cart-total]');
  const addButton = document.querySelector('[data-add-to-cart]');
  const selectedOptions = Array.from(document.querySelectorAll('[data-variant-option]'));
  const currentPrice = document.querySelector('[data-current-price]');
  const productHeading = document.querySelector('#product-name');
  let cart = [];
  let previousFocus = null;
  try {
    const stored = JSON.parse(sessionStorage.getItem('match-A-reef-cart') || '[]');
    if (Array.isArray(stored)) cart = stored.map((item) => ({
      title: item.title || item.titleEn || 'Reefline product',
      variant: item.variant || item.variantEn || 'Standard size',
      usd: Number(item.usd) || 0
    }));
  } catch (_) { cart = []; }

  const money = (value) => `$${Number(value).toFixed(2)}`;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const saveCart = () => { try { sessionStorage.setItem('match-A-reef-cart', JSON.stringify(cart)); } catch (_) {} };
  const renderCart = () => {
    const quantity = cart.length;
    countNodes.forEach((node) => { node.textContent = String(quantity); });
    if (totalNode) totalNode.textContent = money(cart.reduce((sum, item) => sum + Number(item.usd), 0));
    if (itemsContainer) {
      itemsContainer.innerHTML = quantity ? cart.map((item,i) =>
        `<div class="cart-item"><div><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.variant)}</span><button class="discard" data-remove="${i}">Remove</button></div><strong>${money(item.usd)}</strong></div>`
      ).join('') : '<p data-cart-empty>Your cart is empty.</p>';
    }
  };
  const openCart = () => {
    previousFocus = document.activeElement;
    drawer.hidden = false;
    backdrop.hidden = false;
    openButtons.forEach((button) => button.setAttribute('aria-expanded', 'true'));
    document.body.classList.add('cart-open');
    closeButton.focus();
  };
  const closeCart = () => {
    drawer.hidden = true;
    backdrop.hidden = true;
    openButtons.forEach((button) => button.setAttribute('aria-expanded', 'false'));
    document.body.classList.remove('cart-open');
    if (previousFocus && previousFocus.focus) previousFocus.focus();
  };
  const updatePrice = () => {
    const selected = selectedOptions.find((option) => option.checked);
    if (!selected) return;
    if (currentPrice) currentPrice.textContent = money(selected.dataset.priceUsd);
    document.querySelectorAll('.variant-option').forEach((label) => label.classList.toggle('is-selected', label.contains(selected)));
  };

  openButtons.forEach((button) => button.addEventListener('click', openCart));
  closeButton.addEventListener('click', closeCart);
  backdrop.addEventListener('click', closeCart);
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !drawer.hidden) closeCart(); });
  selectedOptions.forEach((option) => option.addEventListener('change', updatePrice));

  if (addButton) {
    addButton.addEventListener('click', () => {
      const selected = selectedOptions.find((option) => option.checked);
      if (!selected) return;
      cart.push({
        title: productHeading?.textContent.trim() || 'Reefline product',
        variant: selected.dataset.variantName || 'Standard size',
        usd: Number(selected.dataset.priceUsd)
      });
      saveCart();
      renderCart();
      addButton.textContent = `Added (${cart.length})`;
      window.setTimeout(() => { addButton.textContent = 'Add to Cart'; }, 1300);
      openCart();
    });
  }
  document.querySelector('[data-checkout-demo]').addEventListener('click', () => {
    const status = document.querySelector('[data-cart-status]');
    status.textContent = 'Demo checkout: no order was created and no payment was processed.';
  });

  itemsContainer?.addEventListener('click',ev=>{const button=ev.target.closest('[data-remove]');if(!button)return;cart.splice(+button.dataset.remove,1);saveCart();renderCart()});
  document.addEventListener('packitems',ev=>{cart.push(...ev.detail);saveCart();renderCart();openCart()});
  updatePrice();renderCart();
});
