let streak, max_streak = 0
let streak_text, max_text
let next

let left, right

let left_img, left_text, left_stat, left_answer, right_img, right_text, right_stat, right_answer

function startUp(){
    left = document.getElementById("left")
    left_img = left.children[0]
    left_text = left.children[1]

    right = document.getElementById("right")
    right_img = right.children[0]
    right_text = right.children[1]

    next = document.getElementById("next")

    streak_text = document.getElementById("streak")
    max_text = document.getElementById("max")

    streak = 0
    max_streak = 0

    newOne()
}

function newOne(){
    left_text.style.color = 'black'
    right_text.style.color = 'black'

    let left_choice, right_choice
    left_choice = options[Math.floor(Math.random()*options.length)]
    right_choice = left_choice
    while(right_choice === left_choice){
        right_choice = options[Math.floor(Math.random()*options.length)]
    }

    left_img.src = left_choice[3]
    left_answer = left_choice[2]
    left_text.textContent = left_choice[1]
    left_stat = left_choice[0]

    right_img.src = right_choice[3]
    right_answer = right_choice[2]
    right_text.textContent = right_choice[1]
    right_stat = right_choice[0]

    next.style.display = 'none';
}

function chooseLeft(){
    if (next.style.display === 'block'){return}

    if(left_stat >= right_stat){
        streak += 1
    }
    else{
        streak = 0
    }
    max_streak = Math.max(max_streak, streak)
    showStats()
}

function chooseRight(){
    if (next.style.display === 'block'){return}

    if(left_stat <= right_stat){
        streak += 1
    }
    else{
        streak = 0
    }
    max_streak = Math.max(max_streak, streak)
    showStats()
}

function showStats(){
    next.style.display = 'block';

    left_text.textContent = left_answer
    right_text.textContent = right_answer
    streak_text.textContent = "Score: " + streak
    max_text.textContent = "Highscore: " + max_streak


    if (left_stat > right_stat){
        left_text.style.color = 'green'
        right_text.style.color = 'red'
    }
    else if (left_stat < right_stat){
        left_text.style.color = 'red'
        right_text.style.color = 'green'
    }
    else{
        left_text.style.color = 'green'
        right_text.style.color = 'green'
    }
}