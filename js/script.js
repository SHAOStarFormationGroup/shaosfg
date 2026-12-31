$('#modal').on('shown.bs.modal', function () {
  $('#previous-members').trigger('focus')
});

jQuery(document).ready(function ($) {
  $(".nav-link").click(function (event) {
    event.preventDefault();
    $("html,body").animate({ scrollTop: $(this.hash).offset().top }, 800);
  });
});

// Reveal obfuscated e-mail addresses only when a visitor clicks
jQuery(document).on('click', '.js-contact', function (event) {
  event.preventDefault();
  var addr = atob(this.getAttribute('data-k')).split('').reverse().join('');
  jQuery(this).replaceWith(jQuery('<a>').attr('href', 'mail' + 'to:' + addr).addClass('contact-shown').text(addr));
});
