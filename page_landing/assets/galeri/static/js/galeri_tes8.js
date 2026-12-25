$(document).ready(function () {
  window.prettyPrint && prettyPrint();

  // Animated thumbnails
  var $animThumb = $("#aniimated-thumbnials");
  if ($animThumb.length) {
    $animThumb
      .justifiedGallery({
        border: 6,
      })
      .on("jg.complete", function () {
        $animThumb.lightGallery({
          thumbnail: true,
        });
      });
  }

  //thumbnails without animation
  var $thumb = $("#thumbnials-without-animation");
  if ($thumb.length) {
    $thumb
      .justifiedGallery({
        border: 6,
      })
      .on("jg.complete", function () {
        $thumb.lightGallery({
          thumbnail: true,
          animateThumb: false,
          showThumbByDefault: false,
        });
      });
  }

  // Fixed size
  $("#fixed-size").lightGallery({
    width: "700px",
    height: "470px",
    mode: "lg-fade",
    addClass: "fixed-size",
    counter: false,
    download: false,
    startClass: "",
    enableSwipe: false,
    enableDrag: false,
    speed: 500,
  });

  $("#html5-videos").lightGallery({
    thumbnail: false,
  });

  $("#html5-videos-videojs").lightGallery({
    videojs: true,
  });

  $("#videos").lightGallery();
  $("#videos-without-poster").lightGallery();
  $("#video-player-param").lightGallery({
    youtubePlayerParams: {
      modestbranding: 1,
      showinfo: 0,
      rel: 0,
      controls: 0,
    },
    vimeoPlayerParams: {
      byline: 0,
      portrait: 0,
      color: "A90707",
    },
  });

  $("#video-thumbnails").lightGallery({
    loadYoutubeThumbnail: true,
    youtubeThumbSize: "default",
    loadVimeoThumbnail: true,
    vimeoThumbSize: "thumbnail_medium",
  });

  $("#dynamic").on("click", function () {
    $(this).lightGallery({
      dynamic: true,
      dynamicEl: [
        {
          src: "../static/img/1.jpg",
          thumb: "../static/img/thumb-1.jpg",
          subHtml:
            "<h4>Fading Light</h4><p>Classic view from Rigwood Jetty on Coniston Water an old archive shot similar to an old post but a little later on.</p>",
        },
        {
          src: "https://www.youtube.com/watch?v=Pq9yPrLWMyU",
          thumb: "../static/img/thumb-v-y-2.jpg",
          poster: "../static/img/videos/y-video2-cover.jpg",
          subHtml:
            "<h4>Bowness Bay</h4><p>A beautiful Sunrise this morning taken En-route to Keswick not one as planned but I'm extremely happy I was passing the right place at the right time....</p>",
        },
        {
          src: "../static/img/13.jpg",
          thumb: "../static/img/thumb-13.jpg",
          subHtml:
            "<h4>Sunset Serenity</h4><p>A gorgeous Sunset tonight captured at Coniston Water....</p>",
        },
        {
          src: "../static/img/3.jpg",
          thumb: "../static/img/thumb-3.jpg",
          subHtml: "<h4>Coniston Calmness</h4><p>Beautiful morning</p>",
        },
      ],
    });
  });

  function customTransitions(trans) {
    $("#custom-transitions").lightGallery({
      mode: trans,
    });
  }

  customTransitions("lg-slide");

  $("#select-trans").on("change", function () {
    $("#custom-transitions").data("lightGallery").destroy(true);
    customTransitions($(this).val());
  });

  function customEasing(ease) {
    $("#custom-easing").lightGallery({
      cssEasing: ease,
    });
  }

  customEasing("cubic-bezier(0.680, -0.550, 0.265, 1.550)");

  $("#select-ease").on("change", function () {
    var val = $(this).val();
    prompt("You can copy cubic-bezier from here", val);

    $("#custom-easing").data("lightGallery").destroy(true);
    customEasing("cubic-bezier(" + val + ")");
  });

  // Custom events
  var $customEvents = $("#custom-events");
  $customEvents.lightGallery();

  var colours = [
    "rgb(33, 23, 26)",
    "rgb(129, 87, 94)",
    "rgb(156, 80, 67)",
    "rgb(143, 101, 93)",
  ];
  $customEvents.on("onBeforeSlide.lg", function (event, prevIndex, index) {
    $(".lg-outer").css("background-color", colours[index]);
  });

  // Responsive images
  $("#responsive-images").lightGallery();
  $("#srcset-images").lightGallery();

  // methods
  var $methods = $("#methods");
  var slide =
    '<li class="col-xs-6 col-sm-4 col-md-3" data-src="../static/img/4.jpg">' +
    '<a href="">' +
    '<img class="img-responsive" src="../static/img/thumb-4.jpg">' +
    '<div class="demo-gallery-poster">' +
    '<img src="../static/img/zoom.png">' +
    "</div>" +
    "</a>" +
    "</li>";

  $methods.lightGallery();
  $("#appendSlide").on("click", function () {
    $methods.append(slide);
    $methods.data("lightGallery").destroy(true);
    $methods.lightGallery();
  });

  // iframe
  $("#open-website").lightGallery({
    selector: "this",
  });

  // pdf
  $("#open-pdf").lightGallery({
    selector: "this",
    addClass: "pdf-viewer",
  });

  // Google map
  $("#google-map").lightGallery({
    selector: "this",
    iframeMaxWidth: "80%",
  });

  $("#captions").lightGallery();
  $("#relative-caption").lightGallery({
    subHtmlSelectorRelative: true,
  });
  $("#hash").lightGallery();

  $("#lg-share-demo").lightGallery();

  var $commentBox = $("#comment-box");
  $commentBox.lightGallery({
    appendSubHtmlTo: ".lg-item",
    addClass: "fb-comments",
    mode: "lg-fade",
    download: false,
    enableDrag: false,
    enableSwipe: false,
  });
  $commentBox.on("onAfterSlide.lg", function (event, prevIndex, index) {
    if (!$(".lg-outer .lg-item").eq(index).attr("data-fb")) {
      try {
        $(".lg-outer .lg-item").eq(index).attr("data-fb", "loaded");
        FB.XFBML.parse();
      } catch (err) {
        $(window).on("fbAsyncInit", function () {
          $(".lg-outer .lg-item").eq(index).attr("data-fb", "loaded");
          FB.XFBML.parse();
        });
      }
    }
  });

  var $commentBoxSep = $("#comment-box-sep");
  $commentBoxSep.lightGallery({
    addClass: "fb-comments",
    download: false,
    galleryId: 2,
  });
  $commentBoxSep.on("onAfterAppendSubHtml.lg", function () {
    try {
      FB.XFBML.parse();
    } catch (err) {
      $(window).on("fbAsyncInit", function () {
        FB.XFBML.parse();
      });
    }
  });
  
  
  
  $("#content-slider").lightSlider({
                    loop: true,
                    keyPress: true,
                    item: 2,
                    speed: 1000,
                    auto: true,
                    pause: 5000,
                    slideMargin: 0,
                    enableTouch: true,

                });
                window.initContentSlider2 = function () {
                    var el = $("#content-slider2");
                    if (!el.length) return;
                    var main = $("#main-content");
                    var visible = !main.length || main.css("display") !== "none";
                    if (!visible) return;
                    if (el.hasClass("lightSlider")) {
                        if (window.sliderContent2 && typeof window.sliderContent2.refresh === "function") {
                            window.sliderContent2.refresh();
                        }
                        return;
                    }
                    window.sliderContent2 = el.lightSlider({
                        gallery: true,
                        thumbItem: 5,
                        thumbHeight: 5,
                        auto: true,
                        speed: 1000,
                        pause: 5000,
                        item: 1,
                        loop: true,
                        slideMargin: 5,
                        enableDrag: false,
                        currentPagerPosition: 'middle',
                        onSliderLoad: function (l) {
                            l.lightGallery({
                                selector: '#content-slider2 .lslide'
                            });
                        }
                    });
                };
                document.addEventListener('mainContentShown', function(){ window.initContentSlider2(); });
                window.initContentSlider2();
                window.initContentSlider3 = function () {
                    var el = $("#content-slider3");
                    if (!el.length) return;
                    var main = $("#main-content");
                    var visible = !main.length || main.css("display") !== "none";
                    if (!visible) return;
                    if (el.hasClass("lightSlider")) {
                        if (window.sliderContent3 && typeof window.sliderContent3.refresh === "function") {
                            window.sliderContent3.refresh();
                        }
                        return;
                    }
                    window.sliderContent3 = el.lightSlider({
                        loop: true,
                        keyPress: true,
                        item: 2,
                        speed: 1000,
                        auto: true,
                        pause: 5000,
                        slideMargin: 5,
                        onSliderLoad: function (l) {
                            l.lightGallery({
                                selector: '#content-slider3 .lslide'
                            });
                        }
                    });
                };
                document.addEventListener('mainContentShown', function(){ window.initContentSlider3(); });
                window.initContentSlider3();
                window.initContentSlider4 = function () {
                    var el = $("#content-slider4");
                    if (!el.length) return;
                    var main = $("#main-content");
                    var visible = !main.length || main.css("display") !== "none";
                    if (!visible) return;
                    if (el.hasClass("lightSlider")) {
                        if (window.sliderContent4 && typeof window.sliderContent4.refresh === "function") {
                            window.sliderContent4.refresh();
                        }
                        return;
                    }
                    window.sliderContent4 = el.lightSlider({
                        loop: true,
                        keyPress: true,
                        item: 2,
                        speed: 1000,
                        auto: true,
                        pause: 5000,
                        adaptiveHeight: true,
                        slideMargin: 5,
                        onSliderLoad: function (l) {
                            l.lightGallery({
                                selector: '#content-slider4 .lslide'
                            });
                        }
                    });
                    
                    
                };
                document.addEventListener('mainContentShown', function(){ window.initContentSlider4(); });
                window.initContentSlider4();
                
                
                
                window.initContentSlider5 = function () {
                    var el = $("#content-slider5");
                    if (!el.length) return;
                    var main = $("#main-content");
                    var visible = !main.length || main.css("display") !== "none";
                    if (!visible) return;
                    if (el.hasClass("lightSlider")) {
                        if (window.sliderContent5 && typeof window.sliderContent5.refresh === "function") {
                            window.sliderContent5.refresh();
                        }
                        return;
                    }
                    window.sliderContent5 = el.lightSlider({
                        loop: true,
                        keyPress: true,
                        item: 1,
                        speed: 1000,
                        auto: true,
                        pause: 5000,
                        slideMargin: 5,
                        onSliderLoad: function (l) {
                            l.lightGallery({
                                selector: '#content-slider5 .lslide'
                            });
                        }
                    });
                };
                document.addEventListener('mainContentShown', function(){ window.initContentSlider5(); });
                window.initContentSlider5();

                window.initContentSlider1 = function () {
                    var el = $("#content-slider1");
                    if (!el.length) return;
                    var main = $("#main-content");
                    var visible = !main.length || main.css("display") !== "none";
                    if (!visible) return;
                    if (el.hasClass("lightSlider")) {
                        if (window.sliderContent1 && typeof window.sliderContent1.refresh === "function") {
                            window.sliderContent1.refresh();
                        }
                        return;
                    }
                    window.sliderContent1 = el.lightSlider({
                        loop: true,
                        keyPress: true,
                        item: 1,
                        speed: 1000,
                        auto: true,
                        pause: 5000,
                        slideMargin: 5,
                        onSliderLoad: function (l) {
                            l.lightGallery({
                                selector: '#content-slider1 .lslide'
                            });
                        }
                    });
                };
                document.addEventListener('mainContentShown', function(){ window.initContentSlider1(); });
                window.initContentSlider1();
                $("#content-slider-fade").lightSlider({
                    loop: true,
                    keyPress: true,
                    item: 1,
                    speed: 3000,
                    auto: true,
                    pause: 4000,
                    slideMargin: 0,
                    pager:false,
                    controls:false,
                    mode:'fade'
                    

                });

                $("#content-sliderp").lightSlider({
                    loop: true,
                    keyPress: false,
                    item: 1,
                    speed: 1000,
                    auto: true,
                    pause: 5000,
                    slideMargin: 0,
                    controls: false,
                    pager: false,
                    enableDrag: false

                });

                $("#content-sliderl").lightSlider({
                    loop: true,
                    keyPress: true,
                    item: 1,
                    speed: 1000,
                    auto: true,
                    pause: 5000,
                    slideMargin: 5,
                    controls: false,
                    pager: false,
                    enableDrag: false

                });
                $('#image-gallery').lightSlider({
                    gallery: true,
                    item: 1,
                    thumbItem: 5,
                    slideMargin: 0,
                    speed: 500,
                    auto: true,
                    loop: true,
                    onSliderLoad: function () {
                        $('#image-gallery').removeClass('cS-hidden');
                    }
                });
});
