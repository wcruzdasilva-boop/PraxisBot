(function () {
  'use strict';

  const SITE_URL = 'https://wcruzdasilva-boop.github.io/PraxisBot/';
  const RELEASES_API = 'https://api.github.com/repos/wcruzdasilva-boop/PraxisBot-Downloads/releases/latest';
  const PROMO_INICIO_MS = Date.parse('2026-12-02T00:00:00-03:00');
  const PROMO_FIM_MS = Date.parse('2026-12-31T23:59:59.999-03:00');

  function configurarPromocao() {
    const agora = Date.now();
    const ativa = agora >= PROMO_INICIO_MS && agora <= PROMO_FIM_MS;
    const ribbon = document.getElementById('promo-ribbon');
    const ribbonText = document.getElementById('promo-ribbon-text');
    const countdownNote = document.getElementById('promo-countdown-note');

    if (ribbon) ribbon.hidden = !ativa;
    if (!ativa) return;

    const dias = Math.max(1, Math.min(30, Math.ceil((PROMO_FIM_MS - agora) / 86400000)));
    const plural = dias === 1 ? 'dia restante' : 'dias restantes';
    if (ribbonText) {
      ribbonText.innerHTML = `<strong>30 dias grátis</strong> de 02/12 a 31/12/2026 (${dias} ${plural}) — todas as funções liberadas, exceto IA!`;
    }
    if (countdownNote) {
      countdownNote.textContent = `Faltam ${dias} ${dias === 1 ? 'dia' : 'dias'} nesta campanha! Baixe no Windows e crie sua conta com seu e-mail.`;
    }
  }

  function configurarCompartilhamento() {
    const textoWhatsApp = encodeURIComponent(
      `Olha o PraxisBot para facilitar o SIAEP (Rede Estadual do MA)!\n` +
      `Está com 30 dias grátis na Promoção de Fim de Ano (02/12 a 31/12/2026).\n` +
      `Baixe no computador por aqui: ${SITE_URL}`
    );
    const linkWa = `https://wa.me/?text=${textoWhatsApp}`;

    const waBtn = document.getElementById('share-whatsapp-btn');
    if (waBtn) waBtn.href = linkWa;
    document.querySelectorAll('.js-share-whatsapp-generic').forEach(el => {
      el.href = linkWa;
    });

    const copyBtn = document.getElementById('copy-link-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(SITE_URL);
          const original = copyBtn.textContent;
          copyBtn.textContent = '✓ Link copiado!';
          setTimeout(() => { copyBtn.textContent = original; }, 2200);
        } catch (_) {
          window.prompt('Copie o link abaixo para abrir no seu computador:', SITE_URL);
        }
      });
    }
  }

  async function atualizarUltimaVersao() {
    try {
      const resp = await fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' } });
      if (!resp.ok) return;
      const release = await resp.json();
      const exe = (release.assets || []).find(asset => /\.exe$/i.test(asset.name || ''));
      if (!exe?.browser_download_url) return;

      const tag = String(release.tag_name || '').trim();
      const versaoLimpa = tag.replace(/^v/i, '');

      document.querySelectorAll('.js-download-exe').forEach(link => {
        link.href = exe.browser_download_url;
      });
      if (tag) {
        document.querySelectorAll('.js-version-label').forEach(el => {
          el.textContent = `${tag} · Windows 10/11`;
        });
      }
      if (versaoLimpa) {
        document.querySelectorAll('.js-version-short').forEach(el => {
          el.textContent = versaoLimpa;
        });
      }
    } catch (_) {
      // Mantém o link estático de fallback (v0.9.9) caso a API esteja indisponível.
    }
  }

  function configurarGuiaEmVideo() {
    const modelo = window.SiaepVideoGuideModel;
    const playerBox = document.getElementById('guide-player-box');
    const playlistEl = document.getElementById('guide-playlist');
    const filtersEl = document.getElementById('video-guide-filters');
    if (!modelo || !playerBox || !playlistEl || !filtersEl) return;

    const params = new URLSearchParams(window.location.search);
    const idInicial = params.get('video') || '';
    let categoriaAtiva = 'Todas';
    let videoAtivo = modelo.localizarVideoPorId(idInicial);

    const el = (tag, attrs = {}, filhos = []) => {
      const node = document.createElement(tag);
      Object.entries(attrs).forEach(([k, v]) => {
        if (v === undefined || v === null || v === false) return;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
        else if (v === true) node.setAttribute(k, '');
        else node.setAttribute(k, String(v));
      });
      (Array.isArray(filhos) ? filhos : [filhos]).forEach(f => {
        if (f !== null && f !== undefined && f !== false) {
          node.appendChild(typeof f === 'string' ? document.createTextNode(f) : f);
        }
      });
      return node;
    };

    function renderizarPlayer(reproduzir = false) {
      const fonte = modelo.resolverFonteVideo(videoAtivo);
      playerBox.replaceChildren();
      if (fonte.tipo === 'youtube') {
        playerBox.appendChild(el('iframe', {
          class: 'guide-iframe',
          src: `${fonte.embedUrl}${reproduzir ? '&autoplay=1' : ''}`,
          title: videoAtivo.titulo,
          allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
          allowfullscreen: true
        }));
      } else {
        const video = el('video', {
          class: 'guide-video',
          controls: true,
          playsinline: true,
          preload: 'metadata',
          poster: fonte.poster
        }, [
          el('source', { src: fonte.src, type: 'video/mp4' })
        ]);
        playerBox.appendChild(video);
        if (reproduzir) {
          video.play().catch(() => {});
        }
      }

      document.getElementById('guide-active-category').textContent = videoAtivo.categoria;
      document.getElementById('guide-active-duration').textContent = `⏱ ${videoAtivo.duracao}`;
      document.getElementById('guide-active-counter').textContent = `Aula ${videoAtivo.ordem} de ${modelo.VIDEOS.length}`;
      document.getElementById('guide-active-title').textContent = videoAtivo.titulo;
      document.getElementById('guide-active-sub').textContent = videoAtivo.subtitulo;

      const stepsEl = document.getElementById('guide-active-steps');
      stepsEl.replaceChildren(...videoAtivo.passos.map(passo => el('li', { text: passo })));

      const tipEl = document.getElementById('guide-active-tip');
      tipEl.replaceChildren(
        el('strong', { text: 'Dica prática: ' }),
        document.createTextNode(videoAtivo.dica)
      );

      const idxGlobal = modelo.VIDEOS.findIndex(v => v.id === videoAtivo.id);
      const prevBtn = document.getElementById('guide-prev-btn');
      const nextBtn = document.getElementById('guide-next-btn');
      if (prevBtn) prevBtn.disabled = idxGlobal <= 0;
      if (nextBtn) nextBtn.disabled = idxGlobal >= modelo.VIDEOS.length - 1;
    }

    function renderizarFiltros() {
      filtersEl.replaceChildren(...modelo.CATEGORIAS.map(cat => {
        const qtd = modelo.listarPorCategoria(cat).length;
        return el('button', {
          type: 'button',
          class: `guide-filter-btn${cat === categoriaAtiva ? ' is-active' : ''}`,
          role: 'tab',
          'aria-selected': String(cat === categoriaAtiva),
          text: `${cat} (${qtd})`,
          onClick: () => {
            categoriaAtiva = cat;
            const lista = modelo.listarPorCategoria(categoriaAtiva);
            if (lista.length && !lista.some(v => v.id === videoAtivo.id)) {
              videoAtivo = lista[0];
              renderizarPlayer(false);
            }
            renderizarFiltros();
            renderizarPlaylist();
          }
        });
      }));
    }

    function selecionarVideo(novoVideo, { reproduzir = true, atualizarUrl = true } = {}) {
      videoAtivo = novoVideo;
      if (atualizarUrl && window.history?.replaceState) {
        const novaUrl = new URL(window.location.href);
        novaUrl.searchParams.set('video', videoAtivo.id);
        novaUrl.hash = 'guia-video';
        window.history.replaceState(null, '', novaUrl.toString());
      }
      renderizarPlayer(reproduzir);
      renderizarPlaylist();
    }

    function renderizarPlaylist() {
      const lista = modelo.listarPorCategoria(categoriaAtiva);
      const countEl = document.getElementById('guide-playlist-count');
      if (countEl) countEl.textContent = `${lista.length} ${lista.length === 1 ? 'vídeo' : 'vídeos'}`;
      playlistEl.replaceChildren(...lista.map(item => {
        const ativo = item.id === videoAtivo.id;
        return el('button', {
          type: 'button',
          class: `guide-item${ativo ? ' is-active' : ''}`,
          onClick: () => selecionarVideo(item, { reproduzir: true })
        }, [
          el('div', { class: 'guide-item-thumb' }, [
            el('img', { src: item.arquivoPoster, alt: item.titulo, loading: 'lazy' }),
            el('span', { class: 'guide-item-play', text: ativo ? '▶ Tocando' : '▶' }),
            el('span', { class: 'guide-item-dur', text: item.duracao })
          ]),
          el('div', { class: 'guide-item-copy' }, [
            el('span', { class: 'guide-item-cat', text: `${item.icone} ${item.categoria}` }),
            el('strong', { text: item.titulo }),
            el('small', { text: item.subtitulo })
          ])
        ]);
      }));
    }

    document.getElementById('guide-prev-btn')?.addEventListener('click', () => {
      const idx = modelo.VIDEOS.findIndex(v => v.id === videoAtivo.id);
      if (idx > 0) selecionarVideo(modelo.VIDEOS[idx - 1], { reproduzir: true });
    });
    document.getElementById('guide-next-btn')?.addEventListener('click', () => {
      const idx = modelo.VIDEOS.findIndex(v => v.id === videoAtivo.id);
      if (idx < modelo.VIDEOS.length - 1) selecionarVideo(modelo.VIDEOS[idx + 1], { reproduzir: true });
    });
    document.getElementById('guide-copy-link-btn')?.addEventListener('click', async ev => {
      const btn = ev.currentTarget;
      const urlAula = modelo.obterUrlVideoNoSite(videoAtivo.id);
      try {
        await navigator.clipboard.writeText(urlAula);
        const orig = btn.textContent;
        btn.textContent = '✓ Link copiado!';
        setTimeout(() => { btn.textContent = orig; }, 2000);
      } catch (_) {
        window.prompt('Copie o link direto desta aula:', urlAula);
      }
    });

    renderizarFiltros();
    renderizarPlayer(false);
    renderizarPlaylist();

    if (idInicial) {
      document.getElementById('guia-video')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  configurarPromocao();
  configurarCompartilhamento();
  configurarGuiaEmVideo();
  atualizarUltimaVersao();
})();
