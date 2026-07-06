(function() {
  function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return decodeURIComponent(parts.pop().split(';').shift());
    return null;
  }

  const discountCodeVal = window.privateSaleConfig ? window.privateSaleConfig.discountCode : '';
  
  const isVipUrl = window.location.href.includes(discountCodeVal);
  const isVipCookie = (getCookie('_shopify_discount') === discountCodeVal || getCookie('discount_code') === discountCodeVal);

  if (isVipUrl || isVipCookie) {
    sessionStorage.setItem('is_vip', 'true');
  }

  if (sessionStorage.getItem('is_vip') === 'true') {
    document.documentElement.classList.add('is-vip-active');
  }
})();
