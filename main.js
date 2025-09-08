$(document).ready(function () {
  $("#welcome").animate({ marginLeft: "25%" }, 1000);
  $("#bg").animate({ opacity: "100%" }, 1000);
  $("#text").animate({ opacity: "100%" }, 1000);
  $("#kids").animate({ marginLeft: "25%" }, 1500, function () {
    $("#toy").animate({ opacity: "100%" }, 1000);
    $("#ball").animate({ opacity: "100%" }, 1000, function () {
      $("#toy2").animate({ opacity: "100%" }, 1000);
    });
  });
  $(window).scroll(function () {
    $("#discover").each(function (i) {
      var bottom_of_object = $(this).offset().top + $(this).outerHeight();
      var bottom_of_window = $(window).scrollTop() + $(window).height();
      if (bottom_of_window > bottom_of_object) {
        $("#div1").animate({ marginTop: "0px" }, 1000);
        $(this).animate({ opacity: "1" }, 1000, function () {
          $("#div2").animate({ marginTop: "0px" }, 500, function () {
            $("#div3").animate({ marginTop: "0px" }, 500, function () {
              $("#container3").animate({ opacity: "100%" }, 2000, function () {
                $("#container4").fadeIn(2000, function () {
                  $("#discover2").animate({ opacity: "100%" });
                  $("#container5").fadeIn(2000);
                  $("#container5").animate({ marginTop: "0px" });
                });
              });
            });
          });
        });
      }
    });
  });

});
