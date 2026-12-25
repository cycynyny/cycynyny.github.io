/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $vlinks_persist_tail = $vlinks.children("*.persist.tail");
var $hlinks = $('#site-nav .hidden-links');

var breaks = [];

// Same width as the mobile rules in _sass/layout/_navigation.scss
var mobileLayout = window.matchMedia('(max-width: 57.81em)');

function updateNav() {

  var isMobile = mobileLayout.matches;
  var space = function () {
    return $btn.hasClass('hidden') ? $nav.width() : $nav.width() - $btn.width() - 30;
  };

  // Bring back items that fit again. The mobile layout keeps them all in the menu.
  while (!isMobile && breaks.length > 0 && space() > breaks[breaks.length - 1]) {
    // Move the item to the visible list
    if ($vlinks_persist_tail.children().length > 0) {
      $hlinks.children().first().insertBefore($vlinks_persist_tail);
    } else {
      $hlinks.children().first().appendTo($vlinks);
    }
    breaks.pop();
  }

  // Move items to the menu: all of them on mobile, otherwise only those that overflow
  var availableSpace = space();
  while ((isMobile || $vlinks.width() > availableSpace) && $vlinks.children("*:not(.persist)").length > 0) {
    // Record the width of the list (0 on mobile, so desktop brings the item back and measures again)
    breaks.push(isMobile ? 0 : $vlinks.width());

    // Move item to the hidden list
    $vlinks.children("*:not(.persist)").last().prependTo($hlinks);

    availableSpace = space();

    // Show the dropdown btn
    $btn.removeClass("hidden");
  }

  // Hide the dropdown btn if hidden list is empty
  if (breaks.length < 1) {
    $btn.addClass('hidden');
    $btn.removeClass('close');
    $hlinks.addClass('hidden');
  }

  // Keep counter updated
  $btn.attr("count", breaks.length);

  // update masthead height and the body/sidebar top padding
  var mastheadHeight = $('.masthead').height();
  $('body').css('padding-top', mastheadHeight + 'px');
  if ($(".author__urls-wrapper button").is(":visible")) {
    $(".sidebar").css("padding-top", "");
  } else {
    $(".sidebar").css("padding-top", mastheadHeight + "px");
  }

}

// Window listeners

$(window).on('resize', function () {
  updateNav();
});
screen.orientation.addEventListener("change", function () {
  updateNav();
});

$btn.on('click', function () {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();