alert("Game on!!");

var gamePattern =[];
var buttonColors = ["red", "blue", "green", "yellow"];

var userClickedPattern = [];

var started = false;
var level = 0;

var highScore = 0;

//load high score in local storage
var highScore = localStorage.getItem("highScore") || 0;
$("#high-score").text("Highest Score: " + highScore);

//start game on key press
$(document).keydown (function(){
    if (!started){
        $("#level-title").text("Level " + level);
        nextSequence();
        started=true;
    }
    });

//detect button clicks
$(".btn").click(function(){
    var userChosenColor = $(this).attr("id");
    userClickedPattern.push(userChosenColor);

    playSound(userChosenColor);
    animatePress(userChosenColor);
    
    checkAnswer(userClickedPattern.length - 1);
})

function animatePress(currentColor){
    $("#" + currentColor).addClass("pressed");

    setTimeout(function() {
        $("#" + currentColor).removeClass("pressed");
    }, 100);
}

function nextSequence(){
    userClickedPattern = [];
    level++;
    $("#level-title").text("Level "  + level);

    var randomNumber = Math.floor(Math.random() * 4); //generate a random number between 0 and 3
    var randomChosenColor = buttonColors[randomNumber]; 

    gamePattern.push(randomChosenColor);

   $("#" + randomChosenColor).fadeOut(100).fadeIn(100); //flash
   animatePress(userChosenColor);

   playSound(randomChosenColor);
}

function checkAnswer(currentLevel){
    if (userClickedPattern[currentLevel] === gamePattern[currentLevel]){
        console.log("success!");

        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(function() {
                nextSequence();
            }, 1000);
        }
    } else{
        // Play wrong sound
        playSound("wrong");

        // Flash red background
        $("body").addClass("game-over");

        setTimeout(function() {
            $("body").removeClass("game-over");
        }, 200);

         // Change title to notify user
        $("#level-title").text("Game Over. Press Any Key to Restart");

        //show highest score
        if (level > highScore) {
            highScore = level;
            $("#high-score").text("High Score: " + highScore);
        }

        //update high score
        if (level - 1 > highScore) {
            highScore = level - 1;
            localStorage.setItem("highScore", highScore);
            $("#high-score").text("High Score: " + highScore);
        }
        // Reset game variables
        startOver();
    }
}


function startOver() {
    level = 0;
    gamePattern = [];
    started = false;
}

function playSound(name) {
    var audio = new Audio("sounds/" + name + ".mp3"); //sound
    audio.play();
};

