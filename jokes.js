const jokes=['A student said she was late because the sign said School Ahead Go Slow so she followed it!','Eggs dont tell jokes because they might crack up laughing.','A bear with no teeth is called a gummy bear.','Skeletons never fight because they dont have the guts.','Cheese that isnt yours is called nacho cheese.','The math book was sad because it had too many problems.','The bicycle fell down because it was too tired.'];
const text=document.getElementById('paragraph');
const button=document.getElementById('btn');

button.addEventListener("click",()=>{
    const randomIndex=Math.floor(Math.random()*jokes.length);
    text.textContent=jokes[randomIndex];
});