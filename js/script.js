$(document).ready(function(){
    // preloder .delay(5000)
    $(window).load(function(){
        $(".preloder").fadeOut();
    });





    // animation With Button
    $(".bttop").click(function(){
        $("html, body").animate({scrollTop:0},1000);
    });



    // Scroll and menu Fixed
    $(window).scroll(function(){
        let scrolling = $(this).scrollTop();
        // console.log(scrolling);
        if(scrolling >= 140){
            $(".menu-bg").addClass("menu-fixed");
        }
        else{
            $(".menu-bg").removeClass("menu-fixed");
        }

        if(scrolling >= 350){
            $(".bttop").fadeIn(500);
        }
        else{
            $(".bttop").fadeOut(500);
        }
    });

    // pop 
    $(".fulbody").addClass("pop").delay(200);
    $('.pop-up-bg').delay(100).fadeIn(500);


    $(".pop-close").click(function(){
        $(".pop-up").fadeOut(50);
        $('.pop-up-bg').fadeOut(100);
        $(".fulbody").removeClass("pop").delay(150);
    });
});