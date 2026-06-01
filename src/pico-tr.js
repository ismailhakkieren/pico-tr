/*!
 * pico-tr
 * Pico.CSS için Türkçe form validation + dialog kapat yardımcısı
 * (c) 2026 İsmail Hakkı Eren — MIT
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PicoTR = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var strings = {
    close: 'Kapat',
    submit: 'Gönder',
    cancel: 'İptal',
    confirm: 'Onayla',
    loading: 'Yükleniyor...',
    requiredField: 'Bu alan zorunludur',
    invalidEmail: 'Geçerli bir e-posta giriniz',
    invalidUrl: 'Geçerli bir URL giriniz',
    tooShort: 'Çok kısa',
    tooLong: 'Çok uzun'
  };

  function apply(rootEl) {
    rootEl = rootEl || document;
    // Pico dialog kapat butonu
    rootEl.querySelectorAll('dialog [rel="prev"], dialog .close, [aria-label="Close"]').forEach(function (el) {
      el.setAttribute('aria-label', strings.close);
    });
    // aria-busy="true" yükleme butonları
    rootEl.querySelectorAll('[aria-busy="true"]').forEach(function (el) {
      if (!el.textContent.trim()) el.textContent = strings.loading;
    });
  }

  function setupValidationMessages(form) {
    if (!form) return;
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('invalid', function () {
        var v = field.validity;
        if (v.valueMissing) field.setCustomValidity(strings.requiredField);
        else if (v.typeMismatch && field.type === 'email') field.setCustomValidity(strings.invalidEmail);
        else if (v.typeMismatch && field.type === 'url') field.setCustomValidity(strings.invalidUrl);
        else if (v.tooShort) field.setCustomValidity(strings.tooShort);
        else if (v.tooLong) field.setCustomValidity(strings.tooLong);
        else field.setCustomValidity('');
      });
      field.addEventListener('input', function () { field.setCustomValidity(''); });
    });
  }

  function autoInit() {
    function run() {
      apply(document);
      document.querySelectorAll('form').forEach(setupValidationMessages);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
    else run();
  }

  return { strings: strings, apply: apply, setupValidationMessages: setupValidationMessages, autoInit: autoInit };
});
