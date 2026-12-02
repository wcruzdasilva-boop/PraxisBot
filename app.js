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
      // Mantém o link estático de fallback (v0.9.7) caso a API esteja indisponível.
    }
  }

  configurarPromocao();
  configurarCompartilhamento();
  atualizarUltimaVersao();
})();
