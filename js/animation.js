$(function(){
  
  let ani = $(".ani");

  $(window).on("load scroll", function(){ 

    $.fn.scrollMoving = function(){
      let elementTop = $(this).offset().top; 
      let elementBottom = elementTop + $(this).outerHeight();

      let viewportTop = $(window).scrollTop();
      let viewportMiddle = viewportTop + ($(window).height() * 0.7);
      
      return (viewportTop < elementBottom) && (elementTop < viewportMiddle);
    };

    $(window).on('load scroll',function(){

      ani.each(function(){
        if($(this).scrollMoving()){
          $(this).addClass("moving");
        }else{
          $(this).removeClass("moving");
        };
      });
    });
  });

});