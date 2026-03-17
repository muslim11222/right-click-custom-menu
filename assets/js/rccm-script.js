jQuery(document).ready(function($){

    // Create menu HTML
    let menu = `
        <div id="rccm-menu">
            <ul>
                <li id="rccm-refresh">🔄 Refresh Page</li>
                <li id="rccm-top">⬆️ Go to Top</li>
                <li id="rccm-alert">💬 Show Message</li>
            </ul>
        </div>
    `;

    $("body").append(menu);

    // Right click event
    $(document).on("contextmenu", function(e){
        e.preventDefault();

        $("#rccm-menu")
            .css({
                top: e.pageY + "px",
                left: e.pageX + "px"
            })
            .show();
    });

    // Hide menu on click
    $(document).click(function(){
        $("#rccm-menu").hide();
    });

    // Actions
    $(document).on("click", "#rccm-refresh", function(){
        location.reload();
    });

    $(document).on("click", "#rccm-top", function(){
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    $(document).on("click", "#rccm-alert", function(){
        alert("Hello from Custom Menu 😄");
    });

});