/**
 * blog.js - Category filtering for blog listing page
 * Dependencies: jQuery (loaded globally via ajax.googleapis.com/ajax/libs/jquery/1.11.1/jquery.min.js)
 *
 * Handles client-side filtering of blog post cards by category.
 * Gracefully degrades if filter elements are not found on the page.
 */

$(document).ready(function () {
  'use strict';

  var $filterLinks = $('.blog-category-filter a');
  var $postCards = $('.blog-post-card');
  var $noPostsMessage = $('.no-posts-message');

  // Graceful degradation: only attach listeners if filter elements exist
  if ($filterLinks.length === 0) {
    return;
  }

  $filterLinks.on('click', function (e) {
    e.preventDefault();

    var $clickedLink = $(this);
    var category = $clickedLink.data('category');

    // Toggle active class: remove from all, add to clicked
    $filterLinks.removeClass('active');
    $clickedLink.addClass('active');

    // Filter post cards based on selected category
    if (category === 'all') {
      $postCards.fadeIn(300);
    } else {
      $postCards.each(function () {
        var $card = $(this);
        if ($card.data('category') === category) {
          $card.fadeIn(300);
        } else {
          $card.hide();
        }
      });
    }

    // Show or hide the "no posts" message
    var visibleCards = $postCards.filter(function () {
      return $(this).css('display') !== 'none';
    });

    if (visibleCards.length === 0) {
      $noPostsMessage.fadeIn(300);
    } else {
      $noPostsMessage.hide();
    }
  });
});
