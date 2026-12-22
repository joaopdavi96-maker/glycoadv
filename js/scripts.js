// JavaScript nativo — substitui os dois blocos Custom.HTML do PageFly.
document.addEventListener('DOMContentLoaded', () => {
  const checkoutBase = 'https://materiashoje.online/tab/lp/';
  const current = new URL(window.location.href);
  const tracking = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term', 'tblci', 'tbclid', 'click_id', 'subid', 'fbclid', 'gclid'];
  const checkout = new URL(checkoutBase);
  tracking.forEach((key) => {
    const value = current.searchParams.get(key);
    if (value) checkout.searchParams.set(key, value);
  });
  function getSubId() {
    var parts = document.cookie.split(/;\s*/);
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].indexOf('bg_subid=') === 0) return parts[i].substring(9);
    }
    return current.searchParams.get('tblci') || current.searchParams.get('subid') || '';
  }

  document.querySelectorAll('.linkCampanha, .pf-button').forEach((el) => {
    el.setAttribute('href', checkout.toString());
    el.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      var subid = getSubId();
      (new Image()).src = 'https://materiashoje.online/tracker/buygoods.php?key=29cc0bb5f06b9171e4eb&event=checkout&subid=' + encodeURIComponent(subid) + '&url=' + encodeURIComponent(location.href) + '&ref=' + encodeURIComponent(document.referrer);
    });
  });

  // Mantém o comportamento de retorno/back-home presente no código original.
  // O redirecionamento só ocorre quando o hash especial é acionado.
  const home = checkoutBase;
  if (window.location.hash === '#no-back') {
    history.replaceState(null, '', window.location.pathname + window.location.search + '#');
  } else if (!window.location.hash) {
    history.pushState(null, '', window.location.pathname + window.location.search + '#no-back');
    history.pushState(null, '', window.location.pathname + window.location.search + '#');
  }
  window.addEventListener('hashchange', () => {
    if (window.location.hash !== '#no-back') return;
    const params = new URLSearchParams(window.location.search);
    if (!params.has('src')) params.set('src', 'back_home');
    else params.set('src', params.get('src') + '-->back_home');
    window.location.replace(home + '?' + params.toString());
  });
});
