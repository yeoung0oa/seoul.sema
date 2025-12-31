$(document).ready(function(){

  /* edu contents___________________________________________ */
  let firstTab = $(".edu-tab li.active");
  let tabMove = 475 + 150 * firstTab.index();
  $(".edu-header .tab-line").css("left", tabMove + "px");
  
  $(".edu-tab li").click(function(){
    let tabNum = $(this).index();
    let tabMove = 475 + 150*tabNum;

    $(".edu-header .tab-line").animate({left:tabMove});
    $(this).addClass("active");
    $(this).siblings().removeClass("active");

    let tabResult = $(this).attr("data-alt");
    $(".edu-contents > div").removeClass("active");
    $("#"+tabResult).addClass("active");

  });

  $(window).scroll(function(){
    let pos = $(this).scrollTop();

    if(pos>150){
      $("body").addClass("active");
    }else{
      $("body").removeClass("active");
    };
  });


  
});