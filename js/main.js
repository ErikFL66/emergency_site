function FadeEnd() {
  document.querySelector(".info-text").classList.remove("fadeIn");
}

// husknap

document.querySelector("#housespot").addEventListener("mouseover", hushotspotover);

function hushotspotover() {
  console.log("hushotspotover");
  document.querySelector("#housecircle").style.fill = "#fff100";
  document.querySelector("#housestar").style.fill = "#fd4c85";
}

document.querySelector("#housespot").addEventListener("mouseout", hushotspotout);

function hushotspotout() {
  console.log("hushotspotout");
  document.querySelector("#housecircle").style.fill = "#fd4c85";
  document.querySelector("#housestar").style.fill = "#fff100";
}

document.querySelector("#housespot").addEventListener("click", clickhouse);

function clickhouse() {
  console.log("clickhouse");
  document.querySelector(".info-text").classList.add("fadeIn");
  document.querySelector(".info-text").classList.remove("hide");
  document.querySelector(".info-text").addEventListener("animationend", FadeEnd);
  document.querySelector(".info-text h2").textContent = "Shelter";
  document.querySelector(".info-text .placeholder").textContent = "So, you’ve survived the apocalypse this long—why ruin it now with good decisions? Let’s explore some truly terrible shelter strategies. First, always pick the loudest location possible. Abandoned malls with creaky escalators? Perfect. Bonus points if there’s a flickering light and mysterious whispering—very cozy. Second, ignore structural stability. If the roof looks like it might collapse, that just means natural skylight. Ventilation! Third, never check for other occupants. Survivors, zombies, mutant raccoons—surprises keep life exciting.";
  document.querySelector(".info-text #efficiency").textContent = "Here’s a handy shelter selection diagram:";
  var img = document.createElement("img");
  img.src = "images/instruction.jpg";
  var src = document.getElementById("efficiency");
  src.appendChild(img);
  document.querySelector(".info-text #requirement").textContent = "Finally, make yourself visible. Build fires indoors, hang bright flags, and scream occasionally so everyone knows you’re thriving. Remember: in the apocalypse, bad choices make great stories… for whoever finds your diary later.";
}

// vandknap

document.querySelector("#waterspot").addEventListener("mouseover", waterhotspotover);

function waterhotspotover() {
  console.log("waterhotspotover");
  document.querySelector("#watercircle").style.fill = "#fff100";
  document.querySelector("#waterstar").style.fill = "#fd4c85";
}

document.querySelector("#waterspot").addEventListener("mouseout", waterhotspotout);

function waterhotspotout() {
  console.log("waterhotspotout");
  document.querySelector("#watercircle").style.fill = "#fd4c85";
  document.querySelector("#waterstar").style.fill = "#fff100";
}

document.querySelector("#waterspot").addEventListener("click", clickwater);

function clickwater() {
  console.log("clickwater");
  document.querySelector(".info-text").classList.add("fadeIn");
  document.querySelector(".info-text").classList.remove("hide");
  document.querySelector(".info-text").addEventListener("animationend", FadeEnd);
  document.querySelector(".info-text h2").textContent = "Staying Hydrated";
  document.querySelector(".info-text .placeholder").textContent = "Congratulations, survivor! You’ve made it through the atomic apocalypse—so why not sabotage yourself with truly terrible hydration habits? First, drink anything that glows. Neon green puddle? That’s basically a sports drink now. If it hums, even better—extra electrolytes. Second, avoid “boring” clean water. If it doesn’t taste like metal or regret, what’s the point? Rusty pipes add character and mystery minerals. Third, trust abandoned containers. That dusty bottle labeled “DO NOT OPEN”? Obviously a refreshing surprise. Labels are just suggestions.";
  document.querySelector(".info-text #efficiency").textContent = "Here’s a quick hydration guide:";
  var img = document.createElement("img");
  img.src = "images/water.jpg";
  var src = document.getElementById("efficiency");
  src.appendChild(img);
  document.querySelector(".info-text #requirement").textContent = "Finally, ration poorly. Chug everything at once, then spend three days licking condensation off old bunkers.Stay reckless out there. After all, proper hydration is overrated—delirium adds spice to survival.";
}

// beingknap
document.querySelector("#beingspot").addEventListener("mouseover", beinghotspotover);

function beinghotspotover() {
  console.log("beinghotspotover");
  document.querySelector("#beingcircle").style.fill = "#fff100";
  document.querySelector("#beingstar").style.fill = "#fd4c85";
}

document.querySelector("#beingspot").addEventListener("mouseout", beinghotspotout);

function beinghotspotout() {
  console.log("hotspotout");
  document.querySelector("#beingcircle").style.fill = "#fd4c85";
  document.querySelector("#beingstar").style.fill = "#fff100";
}

document.querySelector("#beingspot").addEventListener("click", clickbeing);

function clickbeing() {
  console.log("clickbeing");
  document.querySelector(".info-text").classList.add("fadeIn");
  document.querySelector(".info-text").classList.remove("hide");
  document.querySelector(".info-text").addEventListener("animationend", FadeEnd);
  document.querySelector(".info-text h2").textContent = "Creatures!";
  document.querySelector(".info-text .placeholder").textContent = "Ah, the atomic apocalypse—where every shadow has teeth and every puddle might blink. Encountering new creatures? Exciting! Here’s how to handle it poorly. First, approach confidently. If it’s growling, hissing, or radiating a soft green aura, that’s just shyness. Close the distance quickly—creatures love enthusiasm. Second, make eye contact. Unbroken, intense staring shows dominance. Or invites attack. Who can say? Third, offer snacks—from your own hand. If it bites you, congratulations: you’ve made a connection.";
  document.querySelector(".info-text #efficiency").textContent = "Observe this helpful interaction chart:";
  var img = document.createElement("img");
  img.src = "images/creature.jpg";
  var src = document.getElementById("efficiency");
  src.appendChild(img);
  document.querySelector(".info-text #requirement").textContent = "Finally, ignore warning signs like extra limbs or dripping acid. Evolution is beautiful. Remember: in the wasteland, every encounter is a chance to learn something—usually seconds before it eats you.";
}
