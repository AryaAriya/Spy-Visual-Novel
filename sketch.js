const gameWidth = 1280;
const gameHeight = 720;

let currentSpeaker = "";
let currentText = "";
let currentResponse = "";

let currentSceneName = "scene1";
let currentScene = scene1;
let dialogueIndex = 0;

let currentChoices = [];

let gameState = "TITLE";

let musicCreditIndex = 0;
let nextSceneAfterCredits = "";

let musicTracks = {};
let currentMusic = null;
let currentMusicName = "";

let soundEffects = {};

let currentTitleCard = "";
let nextSceneAfterTitle = "";

let currentLocation = "Downtown Chicago";
let currentTime = "04:05 PM"

let dialogueFont; 
let uiFont;  
let uiFontBold; 

let downtownBackground;
let museumBackground;
let streetBackground;
let alleyBackground;
let searsBackground;
let lobbyBackground;
let viewBackground;
let skylineBackground;
let quincyBackground;
let livingroomtvBackground;
let livingroomnotvBackground;

let currentBackgroundName = "downtown";
let backgroundImages = {};

let characterSprites = {
  Dustin: {},
  Helena: {},
  Frank: {},
  SCYTHEHenchmen: {}
}

let currentDustinSprite;
let currentHelenaSprite;
let currentFrankSprite;
let currentSCYTHEHenchmenSprite;

let securityCodeReturnIndex = 0;
let spotDifferenceReturnIndex = 0;
let wireGameReturnIndex = 0;

let footerButtons = [];
let autoMode = false;
let autoDelay = 2000;
let autoLastAdvance = 0;
let menuOverlay = "none";
let overlayButtons = [];
let musicVolume = 0.35;
let sfxVolume = 0.7;
let dialogueHistory = [];

const characterStyles = {
  "DUSTIN": {
    nameplateColor: "#D4A544",
    nameTextColor: "#343638",
    shadowColor: "#A94438"
  },
  "TEXT FROM DUSTIN": {
    nameplateColor: "#F1E4C8",
    nameTextColor: "#D4A544", 
    shadowColor: "#343638"    
  },
 "HELENA": {
   nameplateColor: "#76A8C3",
   nameTextColor: "#192B40", 
   shadowColor: "#343638"    
 },
 "FRANK": {
   nameplateColor: "#69734C",
   nameTextColor: "#F1E4C8",
   shadowColor: "#343638" 
 },
 "TEXT FROM FRANK": {
   nameplateColor: "#F1E4C8",
   nameTextColor: "#69734C",
   shadowColor: "#343638"
 },
 "C.A.S.T.L.E.": {
   nameplateColor: "#343638",
   nameTextColor: "#D4A544",
   shadowColor: "#F1E4C8"
 },
  "NARRATOR": { 
    nameplateColor: "#F1E4C8",
    nameTextColor: "#192B40",
    shadowColor: "#343638"
 },
  "S.C.Y.T.H.E. HENCHMAN":{
    nameplateColor: "#192B40",
    nameTextColor: "#A94438",
    shadowColor: "#343638"
 }
}

function preload() {
  dialogueFont = loadFont("Fonts/Jost-VariableFont_wght.ttf");
  uiFont = loadFont("Fonts/NimbusSanL-Regu.ttf");
  uiFontBold = loadFont("Fonts/NimbusSanL-Bold.ttf");

  //Music
   musicTracks.scene1 = loadSound("assets/music/codename-dougwood.mp3");
   musicTracks.scene2 = loadSound("assets/music/opening-move.mp3");
   musicTracks.scene2Mid = loadSound("assets/music/Hitman.mp3");
   musicTracks.scene3 = loadSound("assets/music/Feral-Chase.mp3");
   musicTracks.scene4 = loadSound("assets/music/signs-to-nowhere.mp3");
   musicTracks.scene5 = loadSound("assets/music/2021-07-23_-_Sleek_Panther_-_www.FesliyanStudios.com.mp3");
   musicTracks.scene5Mid = loadSound("assets/music/2016-11-24_-_Ticking_-_David_Fesliyan.mp3");
   musicTracks.goodEnd = loadSound("assets/music/Study20Relax.mp3");
   musicTracks.badEnd = loadSound("assets/music/Hidden-Agenda.mp3");
   musicTracks.keyMusic = loadSound("assets/music/Cool-Vibes.mp3");
   musicTracks.diffMusic = loadSound("assets/music/Covert-Affair.mp3");
   musicTracks.satMusic = loadSound("assets/music/A-Mission.mp3");

  //Sound Effects
  soundEffects.beeping = loadSound("assets/soundEffects/49053354-radar-ping-306440.mp3");
  soundEffects.phone = loadSound("assets/soundEffects/universfield-new-notification-063-494543.mp3");
  soundEffects.gunshot = loadSound("assets/soundEffects/dragon-studio-distant-gunshots-631485.mp3");
  soundEffects.hum = loadSound("assets/soundEffects/freesound_community-washing-machine-ambience-3-74687.mp3");
  soundEffects.click = loadSound("assets/soundEffects/floraphonic-analog-appliance-button-15-186961.mp3");
  soundEffects.turnOn = loadSound("assets/soundEffects/freesound_community-pc-start-63725.mp3");
  soundEffects.hiss = loadSound("assets/soundEffects/dragon-studio-steam-hissing-2-386162.mp3");
  soundEffects.shutDown = loadSound("assets/soundEffects/freesound_community-turning-down-power-48657.mp3");
  soundEffects.explosion = loadSound("assets/soundEffects/soundreality-explosion-fx-343683.mp3");
  soundEffects.sparking = loadSound("assets/soundEffects/freesound_community-sparksfly6-27447.mp3");
  soundEffects.keySound = loadSound("assets/soundEffects/mr_berrydev-single-keypad-beep-433456.mp3");
  soundEffects.keyWrong = loadSound("assets/soundEffects/freesound_community-error-2-36058.mp3");
  soundEffects.keyRight = loadSound("assets/soundEffects/freesound_community-correct-38597.mp3");
  soundEffects.keySecret = loadSound("assets/soundEffects/soundreality-evil-bell-343686.mp3");
  soundEffects.satCut = loadSound("assets/soundEffects/freesound_community-cutting-clipping-wire-copper-80373.mp3");
  soundEffects.satNope = loadSound("assets/soundEffects/fxprosound-electronic-element-burn-spark-1-248606.mp3"); 
  soundEffects.diffSucess = loadSound("assets/soundEffects/meldix-success-340660.mp3");                                                                                    
                                                                                                 
  //Backgrounds
  downtownBackground = loadImage("assets/backgrounds/Downtown_Chicago.png");
  museumBackground = loadImage("assets/backgrounds/Chicago_Museum.png");
  streetBackground = loadImage("assets/backgrounds/Museum_Street.png");
  alleyBackground = loadImage("assets/backgrounds/Alleyway.png");
  searsBackground = loadImage("assets/backgrounds/Sears_Tower.png");
  lobbyBackground = loadImage("assets/backgrounds/Skyscraper_Lobby.png");
  viewBackground = loadImage("assets/backgrounds/Chicago_View.png");
  skylineBackground = loadImage("assets/backgrounds/Chicago_Skyline.png");
  quincyBackground = loadImage("assets/backgrounds/Quincy_CTA.png");
  livingroomnotvBackground = loadImage("assets/backgrounds/Livingroom_NoTV.png");
  livingroomtvBackground = loadImage("assets/backgrounds/Livingroom_YesTV.png");

  //Dustin
  characterSprites.Dustin.coffee = loadImage("assets/sprites/Dustin/Dustin_Coffee.png");
  characterSprites.Dustin.holo = loadImage("assets/sprites/Dustin/Dustin_Holo.png");
  characterSprites.Dustin.neutral = loadImage("assets/sprites/Dustin/Dustin_Neutral.png");
  characterSprites.Dustin.phone = loadImage("assets/sprites/Dustin/Dustin_Phone.png");
  characterSprites.Dustin.annoyed = loadImage("assets/sprites/Dustin/Dustin_Annoyed.png");
  characterSprites.Dustin.surprised = loadImage("assets/sprites/Dustin/Dustin_Surprised.png");
  characterSprites.Dustin.map = loadImage("assets/sprites/Dustin/Dustin_Map.png");
  characterSprites.Dustin.bribe = loadImage("assets/sprites/Dustin/Dustin_Bribe.png");
  characterSprites.Dustin.relaxed = loadImage("assets/sprites/Dustin/Dustin_Relaxed.png");
  characterSprites.Dustin.releived = loadImage("assets/sprites/Dustin/Dustin_Releived.png");
  characterSprites.Dustin.resigned = loadImage("assets/sprites/Dustin/Dustin_Resigned.png"); 
  characterSprites.Dustin.serious = loadImage("assets/sprites/Dustin/Dustin_Serious.png");
  characterSprites.Dustin.watch = loadImage("assets/sprites/Dustin/Dustin_Watch.png");
  characterSprites.Dustin.annoyedHolo = loadImage("assets/sprites/Dustin/Dustin_AnnoyedHolo.png");
  characterSprites.Dustin.resignedHolo = loadImage("assets/sprites/Dustin/Dustin_ResignedHolo.png");    
  characterSprites.Dustin.annoyedPhone = loadImage("assets/sprites/Dustin/Dustin_AnnoyedPhone.png");                                                                                           
  characterSprites.Dustin.seriousMap = loadImage("assets/sprites/Dustin/Dustin_SeriousMap.png");                                                                                              

  //Helena
  characterSprites.Helena.annoyed = loadImage("assets/sprites/Helena/Helena_Annoyed.png");
  characterSprites.Helena.excited = loadImage("assets/sprites/Helena/Helena_Excited.png");
  characterSprites.Helena.happy = loadImage("assets/sprites/Helena/Helena_Happy.png");
  characterSprites.Helena.hotdog = loadImage("assets/sprites/Helena/Helena_Hotdog.png");
  characterSprites.Helena.journal = loadImage("assets/sprites/Helena/Helena_Journal.png");
  characterSprites.Helena.manual = loadImage("assets/sprites/Helena/Helena_Manual.png");
  characterSprites.Helena.neutral = loadImage("assets/sprites/Helena/Helena_Neutral.png");
  characterSprites.Helena.readingManual = loadImage("assets/sprites/Helena/Helena_ReadingManual.png");
  characterSprites.Helena.scared = loadImage("assets/sprites/Helena/Helena_Scared.png");
  characterSprites.Helena.smug = loadImage("assets/sprites/Helena/Helena_Smug.png");
  characterSprites.Helena.surprised = loadImage("assets/sprites/Helena/Helena_Surprised.png");
  characterSprites.Helena.thinking = loadImage("assets/sprites/Helena/Helena_Thinking.png");
  characterSprites.Helena.thinkingHotdog = loadImage("assets/sprites/Helena/Helena_ThinkingHotdog.png");
  characterSprites.Helena.thinkingJournal = loadImage("assets/sprites/Helena/Helena_ThinkingJournal.png");
  characterSprites.Helena.smugJournal = loadImage("assets/sprites/Helena/Helena_SmugJournal.png");
  characterSprites.Helena.happyJournal = loadImage("assets/sprites/Helena/Helena_HappyJournal.png");
  characterSprites.Helena.annoyedJournal = loadImage("assets/sprites/Helena/Helena_AnnoyedJournal.png");   
  characterSprites.Helena.excitedJournal = loadImage("assets/sprites/Helena/Helena_ExcitedJournal.png");
  characterSprites.Helena.surprisedJournal = loadImage("assets/sprites/Helena/Helena_SurprisedJournal.png");
  characterSprites.Helena.thinkingManual = loadImage("assets/sprites/Helena/Helena_ThinkingManual.png");    
  characterSprites.Helena.smugManual = loadImage("assets/sprites/Helena/Helena_SmugManual.png");

  //Frank                                                                             
  characterSprites.Frank.angry = loadImage("assets/sprites/Frank/Frank_Angry.png");
  characterSprites.Frank.armsCrossed = loadImage("assets/sprites/Frank/Frank_Armscrossed.png");
  characterSprites.Frank.Angryarmscrossed = loadImage("assets/sprites/Frank/Frank_AngryArmscrossed.png");
  characterSprites.Frank.friendly = loadImage("assets/sprites/Frank/Frank_Friendly.png");
  characterSprites.Frank.neutral = loadImage("assets/sprites/Frank/Frank_Neutral.png");
  characterSprites.Frank.suspicous = loadImage("assets/sprites/Frank/Frank_Suspicous.png");
  characterSprites.Frank.unimpressed = loadImage("assets/sprites/Frank/Frank_Unimpressed.png");

  //S.C.Y.T.H.E. Henchmen
  characterSprites.SCYTHEHenchmen.staring = loadImage("assets/sprites/Henchmen/SCYTHE_Henchmen.png"); 
}

const scenes = {
  scene1,
  scene2,
  scene2_birthdayCard,
  scene2_longStory,
  scene3,
  scene4,
  scene4_refuse,
  scene4_accept,
  scene4_continuation,
  scene5,
  goodEnding,
  badEnding
};

function showTitleCard(titleCardName, nextScene) {
  currentTitleCard = titleCardName;
  nextSceneAfterTitle = nextScene;
  gameState = "TITLE";
}

function loadScene(sceneName) {
  if (!scenes[sceneName]) {
    console.error("Scene not found:", sceneName);
    return;
  }

  currentSceneName = sceneName;
  currentScene = scenes[sceneName];
  dialogueIndex = 0;
  gameState = "DIALOGUE";
  currentChoices = [];

  showCurrentDialogue();
}

function showCurrentDialogue() {
  const line = currentScene[dialogueIndex];

  if (!line) return;

  autoLastAdvance = millis();

  if(line.music === "stop"){
    stopMusic();
  } else if (line.music){
    playMusic(line.music);
  }

  if(line.sfx){
    playSFX(line.sfx);
  }

  if(line.location){
    currentLocation = line.location;
  }

  if (line.time){
    currentTime = line.time;
  }

  if(line.background){
    currentBackgroundName = line.background;
  }

  // Start the spot the difference minigame when the scene reaches this entry 
  if (line.type === "minigame" && line.game === "spotDifference") {
    spotDifferenceReturnIndex = dialogueIndex + 1;
    setupSpotDifference();    
    gameState = "SPOT_DIFFERENCE";
    console.log("ENTERING SPOT DIFFERENCE");
    return;
  }                                     

  // Start the keypad minigame when the scene reaches this entry
  if (line.type === "minigame" && line.game === "securityCode") {
    startSecurityCode();
    return;
  }

  if(line.type == "minigame" && line.game === "wireGame"){
    wireGameReturnIndex = dialogueIndex + 1;
    startWireMinigame();
    return;
  }

  currentSpeaker = line.speaker;
  currentText = line.text;

  if (line.hasOwnProperty("dustinSprite")) {
    currentDustinSprite = line.dustinSprite ? characterSprites.Dustin[line.dustinSprite] : null;
  }

  if(line.helenaSprite){
    currentHelenaSprite = characterSprites.Helena[line.helenaSprite];
  }

  if (line.hasOwnProperty("frankSprite")) {
    currentFrankSprite = line.frankSprite ? characterSprites.Frank[line.frankSprite] : null;
  } 
 
  if(line.hasOwnProperty("SCYTHEHenchmenSprite")){
    currentSCYTHEHenchmenSprite = line.SCYTHEHenchmenSprite ? characterSprites.SCYTHEHenchmen[line.SCYTHEHenchmenSprite] : null;
  }

  if (line.choices) {
    currentChoices = line.choices;
    gameState = "CHOICE";
  } else {
    currentChoices = [];
    gameState = "DIALOGUE";
  }
}

function drawCharacters(){
  if(currentDustinSprite){
    image(currentDustinSprite, 880, -20, 360, 640);
  }

  if(currentHelenaSprite){
    image(currentHelenaSprite, 500, 10, 360, 640);
  }

  if(currentFrankSprite){                        
    image(currentFrankSprite, -10, 0, 360, 640);
  }

  if(currentSCYTHEHenchmenSprite){
    image(currentSCYTHEHenchmenSprite, -10, 30, 360, 640);
  }
}

function showMusicCredits(nextScene){
  musicCreditIndex = 0;
  nextSceneAfterCredits = nextScene;
  gameState = "MUSIC_CREDITS";
}

function advanceMusicCredits() {
  musicCreditIndex ++;
  if(musicCreditIndex >= 9){
    showTitleCard("title2", nextSceneAfterCredits)
  }
}

function updateAutoAdvance() {
  if (!autoMode) return;
  if (gameState !== "DIALOGUE") return;
  if (menuOverlay !== "none") return;
  if (millis() - autoLastAdvance >= autoDelay) {
    advanceDialogue();
  }
}

function playMusic(trackName){
  let track = musicTracks[trackName];

  if(!track){
    console.warn("Music track not found", trackName);
    return;
  }

  if(currentMusicName === trackName && track.isPlaying()){
    return;
  }

  if(currentMusic && currentMusic.isPlaying()){
    currentMusic.stop();
  }

  currentMusic = track;
  currentMusicName = trackName;

  currentMusic.setVolume(musicVolume);
  currentMusic.loop();
}

function stopMusic(){
  if(currentMusic && currentMusic.isPlaying()){
    currentMusic.stop();
  }

  currentMusic = null;
  currentMusicName = "";
}

function playSFX(effectName, volume = sfxVolume){
  let effect = soundEffects[effectName];

  if(!effect){
    console.warn("Sound effect not found:", effectName);
    return;
  }
  effect.setVolume(volume);
  effect.play();
}

function finishSpotDifference(){
  dialogueIndex = spotDifferenceReturnIndex;
  if (dialogueIndex >= currentScene.length){
    handleSceneEnd();
    return;
  }

  showCurrentDialogue();
}

function advanceDialogue() {
  if (gameState !== "DIALOGUE") return;

  saveDialogueState();
  dialogueIndex++;

  if (dialogueIndex >= currentScene.length) {
    handleSceneEnd();
    return;
  }
  showCurrentDialogue();
}

function drawWrappedDialogue() {
  const x = 180;
  const y = 525;
  const maxWidth = 850;
  const maxHeight = 140;

  let fontSize = 28;
  let leading = 1.35;

  textFont(dialogueFont);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);

  while (fontSize > 18) {
    textSize(fontSize);
    textLeading(fontSize * leading);

    let lines = getWrappedLines(currentText, maxWidth);

    let totalHeight = lines.length * fontSize * leading;

    if (totalHeight <= maxHeight) {
      break;
    }

    fontSize--;
  }

  textSize(fontSize);
  textLeading(fontSize * leading);
  fill('#F1E4C8');

  text(currentText, x, y, maxWidth, maxHeight);
}

function getWrappedLines(content, maxWidth) {
  let words = content.split(/\s+/);
  let lines = [];
  let currentLine = "";

  for (let word of words) {
    let testLine = currentLine
      ? currentLine + " " + word
      : word;

    if (textWidth(testLine) <= maxWidth) {
      currentLine = testLine;
    } else {
      if (currentLine) {
        lines.push(currentLine);
      }

      currentLine = word;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

function drawNameplate() {
  let style = characterStyles[currentSpeaker] || characterStyles["NARRATOR"];

  textFont(uiFontBold);
  textSize(34);
  textStyle(BOLD);

  let nameWidth = textWidth(currentSpeaker);
  let plateWidth = Math.max(240, nameWidth + 60);

  // Keep the nameplate within the screen
  plateWidth = Math.min(plateWidth, 500);

  // Shadow
  noStroke();
  fill(style.shadowColor);
  rect(173, 458, plateWidth, 58);

  // Gold nameplate
  fill(style.nameplateColor);
  rect(165, 450, plateWidth, 58);

  // Character name
  fill(style.nameTextColor);
  textAlign(LEFT, CENTER);
  text(currentSpeaker, 195, 479);
}

function handleSceneEnd() {
  const transitions = {
    scene1: ["credits", "scene2"],
    scene2_birthdayCard : ["title3", "scene3"],
    scene2_longStory: ["title3", "scene3"],
    scene3: ["title4", "scene4"],
    scene4_refuse: [null, "scene4_continuation"],
    scene4_accept: [null, "scene4_continuation"],
    scene4_continuation: ["title5", "scene5"],
    goodEnding: ["theEnd", null],
    badEnding: ["theEnd", null]
  };

  const next = transitions[currentSceneName];

  if (!next) {
    console.log("No transitions defined for:", currentSceneName);
    return;
  }

  if(next[0] === "credits"){
    showMusicCredits(next[1]);
    return;
  }

  if (next[0] === null){
    loadScene(next[1]);
  } else {
    showTitleCard(next[0], next[1]);
  }
}

function selectChoice(choice) {
  saveDialogueState();
  loadScene(choice.next);
}

function drawPlayerChoices() {
  noStroke();               
  fill("#343638");          
  rect(138, 483, 1020, 220);
     
  noStroke();               
  fill('#192B40');          
  rect(130, 475, 1020, 220);

  noStroke();             
  fill("#A94438");        
  rect(173, 458, 240, 58);
         
  noStroke();               
  fill('#D4A544');        
  rect(165, 450, 240, 58);

  drawNameplate();

  drawWrappedDialogue();

  for (let i = 0; i < currentChoices.length; i++) {
    let b = choiceButtons[i];

    let hovering =
      mouseX >= b.x &&
      mouseX <= b.x + b.w &&
      mouseY >= b.y &&
      mouseY <= b.y + b.h;

      noStroke();
      fill('#192b40');
      rect(b.x + 8, b.y + 8, b.w, b.h);

    if (hovering){
      fill("#343638");
    } else {
      fill("#A94438")
    } 

    rect(b.x, b.y, b.w, b.h);

    fill('#F1E4C8');
    textFont(dialogueFont);
    textSize(21);
    textAlign(LEFT, CENTER);
    text("▲" + currentChoices[i].text, b.x + 35, b.y + b.h / 2);
  }

  drawFooter();
}

function mousePressed() {
   if(gameState === "WIRE_GAME"){
    handleWireGameClick();
    return;
   }

  if(gameState === "SPOT_DIFFERENCE"){
    handleSpotDifferenceClick();
    return;
  }

  if (gameState === "SECURITY_CODE") {
    handleSecurityCodeClick();
    return;
  }

  if(gameState === "MUSIC_CREDITS"){
    advanceMusicCredits();
    return;
  }

  if (gameState === "TITLE") {
  userStartAudio();
  if (nextSceneAfterTitle === null){
    return;
  }
  loadScene(nextSceneAfterTitle);
  return;
  }

  if(menuOverlay != "none"){
    handleOverlayClick();
    return;
  }

  if (gameState === "DIALOGUE" || gameState === "CHOICE") {
    for (let b of footerButtons) {
      if (
        mouseX >= b.x &&
        mouseX <= b.x + b.w &&
        mouseY >= b.y &&
        mouseY <= b.y + b.h
      ) {
        if (b.label === "BACK ▲") {
          autoMode = false; 
          goBack();
        } else if (b.label === "AUTO ▲") {
          autoMode = !autoMode;
          autoLastAdvance = millis();
        } else if (b.label === "SETTINGS ▲") {
          menuOverlay = "settings";
        } else if (b.label === "QUIT") {
          menuOverlay = "quit";
        }
        return;
      }
    }
  } 

  if (gameState === "DIALOGUE") {
    advanceDialogue();
  } else if (gameState === "CHOICE") {
    for (let i = 0; i < currentChoices.length; i++) {
      let b = choiceButtons[i];

      if (
        mouseX >= b.x &&
        mouseX <= b.x + b.w &&
        mouseY >= b.y &&
        mouseY <= b.y + b.h
      ) {
        selectChoice(currentChoices[i]);
        return;
      }
    }
  }
}

 function handleWireGameClick() {       
  if (wireState !== "playing") return;                              
                                        
  let currentTarget = wires[clueIndex]; 
                                                                           
  if (!currentTarget) return;           
                                                                           
  let d = dist(                         
    mouseX,                             
    mouseY,                             
    currentTarget.x2,                   
    currentTarget.y2                    
  );                                                                     
                                        
  if (d < 20) {                         
    currentTarget.found = true;         
    clueIndex++;                                                        
                                        
    if (clueIndex >= targets.length) {  
      finishFinalMinigame(true, timeLeft);
    }                                   
  } else {                              
    message = "No, that's not the one!";
    messageUntil = millis() + 1200;     
  }                                     
}                                       

function keyPressed() {

  if(keyCode === ESCAPE && menuOverlay != "none"){
    menuOverlay = "none";
    return;
  }

  //Dev keys
  if(key === "1"){
    userStartAudio();
    menuOverlay = "none";
    playMusic("diffMusic");
    setupSpotDifference();
    gameState = "SPOT_DIFFERENCE";
    return;
  }

  if(key === "2"){
    userStartAudio();
    menuOverlay = "none";
    playMusic("keyMusic");
    startSecurityCode();
    return;
  }

  if(key === "3"){
    userStartAudio();
    menuOverlay = "none";
    playMusic("satMusic");
    startWireMinigame();
    return;
  }

  if (key === " " && gameState === "DIALOGUE" && menuOverlay == "none"){
    advanceDialogue();
  }
}

function finishFinalMinigame(success, timeLeft) {
  if (wireState != "playing") return;
 
  wireState = "finished";

  if (success && timeLeft > 10) {
    showTitleCard("goodEnding", "goodEnding");
  } else {
    showTitleCard("badEnding", "badEnding");
  }
}

const choiceButtons = [
  { x: 275, y: 125, w: 730, h: 75 },
  { x: 275, y: 215, w: 730, h: 75}
];

function setup() {
  createCanvas(gameWidth, gameHeight);
 
  backgroundImages = {
    downtown: downtownBackground,
    museum: museumBackground,
    street: streetBackground,
    alley: alleyBackground,
    sears: searsBackground,
    lobby: lobbyBackground,
    view: viewBackground,
    skyline: skylineBackground,
    quincy: quincyBackground,
    livingroomNoTV: livingroomnotvBackground,
    livingroomTV: livingroomtvBackground
  }



  textFont(dialogueFont);
  showTitleCard("title1", "scene1");
}

function draw() {
  background(30);

  if(gameState === "WIRE_GAME"){  
     updateWireTimer();            
     if (gameState == "WIRE_GAME"){
       drawHatch();                
       drawCompartment();          
       drawClutter();
       drawTargetWires();
       drawHUD();
       drawDialogue();                             
     }  
     return;                           
   } 
   
  if(gameState === "MUSIC_CREDITS"){
    if(musicCreditIndex === 0){
      drawPresents();
    } else if(musicCreditIndex === 1){
      drawcardTitle();  
    } else if(musicCreditIndex === 2){  
      drawstarDustin();                 
    } else if(musicCreditIndex === 3){
      drawstarHelena();  
    } else if(musicCreditIndex === 4){  
      drawstarOthers();                 
    } else if(musicCreditIndex === 5){
      drawmainCredits();
    } else if(musicCreditIndex === 6){
      drawMusicTarget();
    } else if(musicCreditIndex == 7){
      drawMusicTime();
    } else if(musicCreditIndex == 8){
      drawMusicEye();
    }
    return;
  }

  if (gameState === "TITLE") {
    console.log("Title card:", currentTitleCard);


    if (currentTitleCard === "title1") {
      drawTitleCard1();
    }

    else if (currentTitleCard === "title2") {
      drawTitleCard2();
    }

    else if (currentTitleCard === "title3") {
      drawTitleCard3();
    }

    else if (currentTitleCard === "title4") {
      drawTitleCard4();
    }

    else if (currentTitleCard === "title5") {
      drawTitleCard5();
    }

    else if (currentTitleCard === "goodEnding") {
      drawTitleGoodEnding();
    }

    else if (currentTitleCard === "badEnding") {
      drawTitleBadEnding();
    } else if(currentTitleCard === "theEnd"){
      drawtheEnd();
    }
    return;
  }

  if (gameState === "SPOT_DIFFERENCE") {
   drawSpotDifference();
   return;
  }

  if (gameState === "SECURITY_CODE") {
    drawSecurityCode();
    return;
  }

    drawBackground(); 
    drawCharacters();  
    drawLocationLabel();

  if (gameState === "DIALOGUE") {
    drawDialogueBox();
  }


  if (gameState === "CHOICE") {
    drawPlayerChoices();
  }
  updateAutoAdvance();

  if(menuOverlay != "none"){
    drawMenuOverlay();
  }
}

function updateWireTimer() {
  if (wireState !== "playing") return;

  timeLeft -= (millis() - lastTime) / 1000;
  timeLeft = max(0, timeLeft);
  lastTime = millis();

  if (timeLeft <= 0) {
    timeLeft = 0;
    finishFinalMinigame(false, 0);
  }
}

function startWireMinigame() {
  makeWires();

  clueIndex = 0;
  timeLeft = 45;
  lastTime = millis();

  wireState = "playing";
  message = "";
  messageUntil = 0;

  gameState = "WIRE_GAME";
}

function drawBackground() {
   let bg = backgroundImages[currentBackgroundName];

   if(!bg){
    bg = downtownBackground
   }

   image(bg, 0, 0, gameWidth, gameHeight);
}

function drawLocationLabel() {

  let labelText = currentLocation + " ▲ " + currentTime;
  
  textFont(uiFontBold);
  textSize(13);
  textAlign(LEFT, CENTER);

  let labelWidth = textWidth(labelText) + 40;
  
  noStroke();
  fill('#192B40');
  rect(20, 4, labelWidth, 24);

  noStroke(); 
  fill('#76A8C3');
  text(labelText, 35, 16);

  noStroke();
  fill('#A94438')
  rect(12, 4, 8, 24);
}

function drawDialogueBox() {
  //shadow
  noStroke();
  fill("#343638");
  rect(138, 483, 1020, 220);

 // Main dialogue panel
  noStroke();
  fill('#192B40');
  rect(130, 475, 1020, 220);

  // Nameplate
  drawNameplate();

  // Dialogue text
  drawWrappedDialogue();

  // Continue arrow
  noStroke();
  push();
  fill('#A94438');
  translate(1062, 650); 
  scale(0.8); 
  triangle(-12, -20, 26, 0, -14, 20); 
  pop();

  drawFooter();
} 

function saveDialogueState(){
  dialogueHistory.push({
    sceneName: currentSceneName,
    dialogueIndex: dialogueIndex,
    speaker: currentSpeaker,
    text: currentText,
    location: currentLocation,
    time: currentTime,
    background: currentBackgroundName,
    dustinSprite: currentDustinSprite,
    helenaSprite: currentHelenaSprite,
    frankSprite: currentFrankSprite,
    henchmenSprite: currentSCYTHEHenchmenSprite,
    choices: [...currentChoices],
    gameState: gameState
  });
}

function goBack(){
  if (dialogueHistory.length === 0) return;

  let previous = dialogueHistory.pop();

  currentSceneName = previous.sceneName;
  currentScene = scenes[previous.sceneName];
  dialogueIndex = previous.dialogueIndex;

  currentSpeaker = previous.speaker;
  currentText = previous.text;

  currentLocation = previous.location;
  currentTime = previous.time;
  currentBackgroundName = previous.background;

  currentDustinSprite = previous.dustinSprite;
  currentHelenaSprite = previous.helenaSprite;
  currentFrankSprite = previous.frankSprite;
  currentSCYTHEHenchmenSprite = previous.henchmenSprite;

  currentChoices = previous.choices;
  gameState = previous.gameState;

  autoLastAdvance = millis();
}

function drawMenuOverlay() {
  noStroke();
  fill(0, 175);
  rect(0, 0, width, height);

  overlayButtons = [];

  if (menuOverlay === "settings") {
    fill("#343638");
    rect(348, 138, 600, 460);

    fill("#192B40");
    rect(340, 130, 600, 460);

    noFill();
    stroke("#D4A544");
    strokeWeight(3);
    rect(340, 130, 600, 460);
    noStroke();

    textFont(uiFontBold);
    textAlign(CENTER, CENTER);
    fill("#D4A544");
    textSize(28);
    text("MISSION SETTINGS", 640, 175);

    fill("#A94438");
    rect(440, 200, 400, 4);

    let musicBlocks = Math.round(musicVolume * 10);
    fill("#F1E4C8");
    textSize(17);
    text("MUSIC VOLUME: " + Math.round(musicVolume * 100) + "%", 640, 240);
    drawOverlayButton("MUSIC −", 385, 265, 115, 38);
    drawSettingMeter(516, 273, musicBlocks, 10);
    drawOverlayButton("MUSIC +", 780, 265, 115, 38);

    let sfxBlocks = Math.round(sfxVolume * 10);
    fill("#F1E4C8");
    textSize(17);
    text("SOUND EFFECTS: " + Math.round(sfxVolume * 100) + "%", 640, 335);
    drawOverlayButton("SFX −", 385, 360, 115, 38);
    drawSettingMeter(516, 368, sfxBlocks, 10);
    drawOverlayButton("SFX +", 780, 360, 115, 38);

    let speedBlocks = Math.round(11 - autoDelay / 1000);
    fill("#F1E4C8");
    textSize(17);
    text("AUTO ADVANCE: " + (autoDelay / 1000).toFixed(1) + "s", 640, 435);
    drawOverlayButton("SLOWER", 385, 455, 115, 38);
    drawSettingMeter(516, 463, speedBlocks, 10);
    drawOverlayButton("FASTER", 780, 455, 115, 38);

    drawOverlayButton("RETURN TO MISSION", 515, 530, 250, 40);
  }

  else if (menuOverlay === "quit") {
    fill("#343638");
    rect(398, 238, 500, 250);

    fill("#192B40");
    rect(390, 230, 500, 250);

    noFill();
    stroke("#D4A544");
    strokeWeight(3);
    rect(390, 230, 500, 250);
    noStroke();

    textFont(uiFontBold);
    textAlign(CENTER, CENTER);
    fill("#D4A544");
    textSize(28);
    text("ABORT MISSION?", 640, 280);

    fill("#F1E4C8");
    textFont(dialogueFont);
    textSize(19);
    text("Return to the opening title screen?", 640, 335);

    drawOverlayButton("YES", 475, 395, 130, 44);
    drawOverlayButton("NO", 675, 395, 130, 44);
  }
}

function drawOverlayButton(label, x, y, w, h) {
  let hovering =
    mouseX >= x &&
    mouseX <= x + w &&
    mouseY >= y &&
    mouseY <= y + h;

  noStroke();
  fill("#343638");
  rect(x + 4, y + 4, w, h);

  fill(hovering ? "#D4A544" : "#A94438");
  rect(x, y, w, h);

  fill(hovering ? "#192B40" : "#F1E4C8");
  textFont(uiFontBold);
  textSize(14);
  textAlign(CENTER, CENTER);
  text(label, x + w / 2, y + h / 2);

  overlayButtons.push({
    label: label,
    x: x,
    y: y,
    w: w,
    h: h
  });
}

function drawSettingMeter(startX, y, filledCount, totalCount) {
  let blockW = 20;
  let blockH = 22;
  let gap = 5;

  for (let i = 0; i < totalCount; i++) {
    let bx = startX + i * (blockW + gap);

    noStroke();
    if (i < filledCount) {
      fill(i === filledCount - 1 ? "#D4A544" : "#76A8C3");
    } else {
      fill("#343638");
    }
    rect(bx, y, blockW, blockH);

    noFill();
    stroke("#F1E4C8");
    strokeWeight(1);
    rect(bx, y, blockW, blockH);
  }
  noStroke();
}

function handleOverlayClick() {
  for (let b of overlayButtons) {
    if (
      mouseX >= b.x &&
      mouseX <= b.x + b.w &&
      mouseY >= b.y &&
      mouseY <= b.y + b.h
    ) {
      if (menuOverlay === "settings") {
        if (b.label === "MUSIC −") {
          musicVolume = max(0, Number((musicVolume - 0.1).toFixed(2)));
          if (currentMusic) currentMusic.setVolume(musicVolume);
        }
        else if (b.label === "MUSIC +") {
          musicVolume = min(1, Number((musicVolume + 0.1).toFixed(2)));
          if (currentMusic) currentMusic.setVolume(musicVolume);
        }
        else if (b.label === "SFX −") {
          sfxVolume = max(0, Number((sfxVolume - 0.1).toFixed(2)));
          playSFX("click");
        }
        else if (b.label === "SFX +") {
          sfxVolume = min(1, Number((sfxVolume + 0.1).toFixed(2)));
          playSFX("click");
        }
        else if (b.label === "SLOWER") {
          autoDelay = min(10000, autoDelay + 500);
        }
        else if (b.label === "FASTER") {
          autoDelay = max(1000, autoDelay - 500);
        }
        else if (b.label === "RETURN TO MISSION") {
          menuOverlay = "none";
        }
      }

      else if (menuOverlay === "quit") {
        if (b.label === "YES") {
          dialogueHistory = [];
          autoMode = false;
          menuOverlay = "none";
          currentDustinSprite = null;
          currentHelenaSprite = null;
          currentFrankSprite = null;
          currentSCYTHEHenchmenSprite = null;
          stopMusic();
          showTitleCard("title1", "scene1");
        }
        else if (b.label === "NO") {
          menuOverlay = "none";
        }
      }

      return;
    }
  }
}

function drawFooter() {
  const labels = ["BACK ▲", "AUTO ▲", "SETTINGS ▲", "QUIT"];
  fill('#F1E4C8');
  textAlign(LEFT, CENTER);
  textFont(uiFontBold);
  textSize(12);
  let gap = 22;
  let totalWidth = 0;

  for(let label of labels){
    totalWidth += textWidth(label);
  }
  totalWidth += gap * (labels.length - 1);
  let x = (width - totalWidth) / 2;
  footerButtons = [];

  for (let label of labels) {
    let w = textWidth(label);

    let hovering =
      mouseX >= x - 5 &&
      mouseX <= x + w + 5 &&
      mouseY >= 665 &&
      mouseY <= 695;

    noStroke();

    if (hovering || (label == "AUTO ▲" && autoMode)) {
      fill("#D4A544");
    } else {
      fill("#F1E4C8");
    }

    text(label, x, 680);

    footerButtons.push({
      label: label,
      x: x - 5,
      y: 665,
      w: w + 10,
      h: 30
    });
   x += w + gap;
  }
}
