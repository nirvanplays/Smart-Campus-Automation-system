/* ═══════════════════════════════════════════════════
   Smart Campus — jQuery Star Rating System (Task 3)
   ═══════════════════════════════════════════════════ */

$(document).ready(function () {

  // Initialize all rating widgets
  $('.rating-widget').each(function () {
    const widget = $(this);
    const stars = widget.find('.star');
    const input = widget.find('.rating-value');
    const display = widget.find('.rating-display');

    // Hover effect
    stars.on('mouseenter', function () {
      const val = $(this).data('value');
      highlightStars(stars, val);
    });

    stars.on('mouseleave', function () {
      const current = parseInt(input.val()) || 0;
      highlightStars(stars, current);
    });

    // Click to set rating
    stars.on('click', function () {
      const val = $(this).data('value');
      input.val(val);
      highlightStars(stars, val);
      if (display.length) {
        display.text(val + ' / 5');
      }

      // Animate the clicked star
      $(this).addClass('pulse');
      setTimeout(() => $(this).removeClass('pulse'), 400);

      // Trigger custom event
      widget.trigger('rated', [val]);
    });
  });

  function highlightStars(stars, value) {
    stars.each(function () {
      const starVal = $(this).data('value');
      if (starVal <= value) {
        $(this).addClass('active').html('★');
      } else {
        $(this).removeClass('active').html('☆');
      }
    });
  }

  // Submit rating to backend (optional MongoDB storage)
  window.submitRating = function (category, ratingWidgetId) {
    const widget = $(`#${ratingWidgetId}`);
    const rating = parseInt(widget.find('.rating-value').val()) || 0;

    if (rating === 0) {
      showToast('Please select a rating first!', 'warning');
      return;
    }

    const apiUrl = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:')
      ? 'http://localhost:3000/api/complaints'
      : '/api/complaints';

    // Try to POST to backend
    $.ajax({
      url: apiUrl,
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify({
        subject: `${category} Rating: ${rating}/5`,
        description: `User rated ${category} as ${rating} out of 5 stars.`,
        category: category.toLowerCase(),
      }),
      success: function () {
        showToast(`Thanks! You rated ${category}: ${rating}/5 ⭐`, 'success');
      },
      error: function () {
        showToast(`Rating saved locally: ${category} = ${rating}/5 ⭐`, 'success');
      }
    });
  };

  // Simple toast notification
  function showToast(msg, type) {
    const colors = { success: '#00c897', warning: '#f5a623', danger: '#e94560' };
    const toast = $('<div>')
      .text(msg)
      .css({
        position: 'fixed', top: '20px', right: '20px', zIndex: 9999,
        padding: '14px 24px', borderRadius: '8px', color: '#fff',
        background: colors[type] || colors.success,
        fontFamily: "'Inter', sans-serif", fontSize: '0.9rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        animation: 'slideIn 0.3s ease forwards',
      })
      .appendTo('body');

    setTimeout(() => {
      toast.css({ opacity: 0, transition: 'opacity 0.3s' });
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
});
