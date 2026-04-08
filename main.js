const keyNameImageQuotePairs = {
  "po": ["Po","img/po.png", "Buddy, I am the Dragon Warrior."],
  "tigress": ["Master Tigress","img/tigress.png", "That was pretty hardcore!"],
  "master tigress": ["Master Tigress","img/tigress.png", "That was pretty hardcore!"],
  "mantis": ["Master Mantis","img/mantis.png", "Fear the bug!"],
  "master mantis": ["Master Mantis","img/mantis.png", "Fear the bug!"],
  "monkey": ["Master Monkey","img/monkey.png", "We should hang out."],
  "master monkey": ["Master Monkey","img/monkey.png", "We should hang out."],
  "crane": ["Master Crane","img/crane.png", "You can chain my body, but you will never chain my warrior spirit!"],
  "master crane": ["Master Crane","img/crane.png", "You can chain my body, but you will never chain my warrior spirit!"],
  "viper": ["Master Viper","img/viper.png", "I don't need to bite to fight!"],
  "master viper": ["Master Viper","img/viper.png", "I don't need to bite to fight!"],
  "shifu": ["Master Shifu","img/shifu.png", "There is now a Level Zero."],
  "master shifu": ["Master Shifu","img/shifu.png", "There is now a Level Zero."],
  "ping": ["Mr. Ping","img/mr-ping.png", "We are noodle folk, broth runs through our veins!"],
  "mr. ping": ["Mr. Ping","img/mr-ping.png", "We are noodle folk, broth runs through our veins!"],
  "_": ["?????","img/question-mark.png", "Character Not Found"],
};

const charNameContainer = document.getElementById('character-name');
const mainImgContainer = document.getElementById('main-img');
const quoteContainer = document.getElementById('quote');

function searchClicked() {
  let name = document.getElementById('input-name').value.toLowerCase();

  if(!(name in keyNameImageQuotePairs)) name = "_";

  updatePage(keyNameImageQuotePairs[name][0], keyNameImageQuotePairs[name][1], keyNameImageQuotePairs[name][2]);
}

function updatePage(_name, _img, _quote){
  charNameContainer.innerHTML = _name
  mainImgContainer.src = _img;
  quoteContainer.innerHTML = _quote;
}

document.getElementById('search').addEventListener('click', searchClicked);