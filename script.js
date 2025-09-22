document.addEventListener('DOMContentLoaded', function () {
  // Criar uma área de alerta acessível
  const liveRegion = document.createElement('div');
  liveRegion.setAttribute('aria-live', 'polite');
  liveRegion.setAttribute('aria-atomic', 'true');
  liveRegion.style.position = 'absolute';
  liveRegion.style.left = '-9999px';
  document.body.appendChild(liveRegion);

  // Mensagem de boas-vindas acessível
  liveRegion.textContent = 'Bem-vindo ao site sobre o grupo NewJeans. Use ALT + M para ir direto ao conteúdo principal.';

  // Atalho de teclado: ALT + M para pular para o conteúdo
  document.addEventListener('keydown', function (e) {
    if (e.altKey && e.key.toLowerCase() === 'm') {
      const mainContent = document.querySelector('main');
      if (mainContent) {
        mainContent.setAttribute('tabindex', '-1'); // Permitir foco
        mainContent.focus();
      }
    }
  });
});
