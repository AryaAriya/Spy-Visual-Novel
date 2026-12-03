const scene4 = [
{
     speaker: "C.A.S.T.L.E.",
     text: "Agent Camelot, urgent update.",
     dustinSprite: "watch",
     helenaSprite: "neutral",
     music: "scene4",
     sfx: "beeping"
},
{
     speaker: "DUSTIN",
     text: "Go ahead.",
     dustinSprite: "holo"
},
{
     speaker: "C.A.S.T.L.E.",
     text: "We've identified a new transmission originating from the satellite device. Its location has changed.",
     dustinSprite: "holo"
},
{
     speaker: "C.A.S.T.L.E.",
     text: "Our latest intelligence places the device on the 110th floor of the Sears Tower.",
     dustinSprite: "map"
},
{
     speaker: "DUSTIN",
     text: "The 110th floor? That’s a maintenance floor. All access is restricted.",
     dustinSprite: "seriousMap"
},
{
     speaker: "C.A.S.T.L.E.",
     text: "Correct. We suspect S.C.Y.T.H.E. has established a temporary control facility there.",
     dustinSprite: "map"
},
{
     speaker: "DUSTIN",
     text: "Any estimate on enemy personnel?",
     dustinSprite: "map"
},
{
     speaker: "C.A.S.T.L.E.",
     text: "Unknown. Several possible operatives have been identified, but we cannot confirm their exact numbers.",
     dustinSprite: "map"
},
{
     speaker: "DUSTIN",
     text: "Understood.",
     dustinSprite: "map"
},
{
    speaker: "C.A.S.T.L.E.",
    text: "Be advised, Camelot. Final activation preparations are underway. Time is limited.",
    dustinSprite: "map"
},
{
    speaker: "HELENA",
    text: "The Sears Tower?",
    helenaSprite: "thinking"
},
{
    speaker: "DUSTIN",
    text: "That's what the map says.",
    dustinSprite: "neutral"
},
{
    speaker: "HELENA",
    text: "The 110th floor?"
},
{
    speaker: "DUSTIN",
    text: "Yes."
},
{
    speaker: "HELENA",
    text: "The maintenance floor that's not supposed to be accessible to regular people?"
},
{
    speaker: "DUSTIN",
    text: "Precisely."
},
{
    speaker: "HELENA",
    text: "This is officially the coolest Thursday of my entire life.",
    helenaSprite: "excited"
},
{
    speaker: "DUSTIN",
    text: "It's also potentially the last Thursday of several million people's lives and the entire global communications systems if we don't get moving. Phone service. Internet. Emergency systems. Your video games, pirated movie sites that you watch to avoid Netflix, cable TV, and your Tumblr blog and anything else. Everything.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "That’s bad.",
    helenaSprite: "surprised"
},
{
    speaker: "DUSTIN",
    text: "Very bad.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "So what's the plan?"
},
{
    speaker: "DUSTIN",
    text: "There isn’t a ‘we’."
},
{
    speaker: "HELENA",
    text: "Excuse me?"
},
{
    speaker: "DUSTIN",
    text: "You're going home."
},
{
    speaker: "HELENA",
    text: "Nope.",
    helenaSprite: "annoyed"
},
{
    speaker: "DUSTIN",
    text: "Helena.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Dustin.",
    helenaSprite: "annoyed"
},
{
    speaker: "DUSTIN",
    text: "You're sixteen. And a civilian.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "And you're a secret agent. Congratulations, your secret isn't a secret anymore.",
    helenaSprite: "annoyed"
},
{
    speaker: "DUSTIN",
    text: "That isn’t helping your case.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Actually, I think it does.",
    helenaSprite: "smug"
},
{
    speaker: "DUSTIN",
    text: "How?",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Because now it's not an I. It's a WE.",
    helenaSprite: "smug"
},
{
    speaker: "CHOICE",
    text: "What should Dustin say?",
    choices: [
      {
        text: "Absolutely not. You’re going home.",
        next: "scene4_refuse"
      },
      {
        text:"I suppose I could use an extra pair of eyes.",
        next:"scene4_accept"
      }
    ]
  }
]

const scene4_refuse = [
{
    speaker: "HELENA",
    text: "Excuse me?",
    helenaSprite: "annoyed"
},
{
    speaker: "DUSTIN",
    text: "You heard me.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "We’re having this conversation again?",
    helenaSprite: "annoyed"
},
{
    speaker: "DUSTIN",
    text: "Apparently because you don’t understand the gravity of this situation.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Oh, I understand it perfectly well.",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "Do you really? Because there’s a huge difference between watching James Bond movies and playing spy video games and actually being involved in an actual international espionage mission.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "I KNOW THAT!",
    helenaSprite: "annoyed"
},
{
    speaker: "DUSTIN",
    text: "Perfect. Then you’ll understand why you’re not coming.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Aw, c’mon! I just found out my cousin is actually a secret agent, there’s a global criminal organization in Chicago, and there’s some satellite thingy that’s threatening the world! Don’t rain on my parade!",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "Oh, I can - by making you go home.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "You’re impossible.",
    helenaSprite: "annoyed"
},
{
    speaker: "DUSTIN",
    text: "I’m experienced.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "You’re remarkably stubborn.",
    helenaSprite: "annoyed"
},
{
    speaker: "DUSTIN",
    text: "I’m responsible.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "You’re annoying.",
    helenaSprite: "annoyed"
},
{
    speaker: "DUSTIN",
    text: "And you’re sixteen.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "And you’re thirty-two. What’s your point?",
    helenaSprite: "annoyed"
},
{
    speaker: "DUSTIN",
    text: "The point is that I’m responsible for getting you home before your curfew.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "Well, that’s really difficult if you’re halfway across Chicago trying to save the world.",
    helenaSprite: "smug"
},
{
    speaker: "DUSTIN",
    text: "Helena…",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Just admit it - you need a bit of help.",
    helenaSprite: "smug"
},
]

const scene4_accept = [
  {
    speaker: "HELENA",
    text: "Wait, seriously?",
    helenaSprite: "surprised"
},
{
    speaker: "DUSTIN",
    text: "Yes, seriously, before I change my mind. Don’t push it.",
    dustinSprite: "resigned"
},
{
    speaker: "HELENA",
    text: "I thought you’d spend another 20 minutes arguing with me.",
    helenaSprite: "happy"
},
{
    speaker: "DUSTIN",
    text: "I’m beginning to regret this right now.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Yet we're starting to get along nicely.",
    helenaSprite: "smug"
},
{
    speaker: "DUSTIN",
    text: "Let’s not get carried away.",
    dustinSprite: "neutral"
},
{
    speaker: "HELENA",
    text: "So…does this make me kinda your sidekick or something?",
    helenaSprite: "thinking"
},
{
    speaker: "DUSTIN",
    text: "Absolutely not.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "Junior Agent?",
    helenaSprite: "thinking"
},
{
    speaker: "DUSTIN",
    text: "No.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "Rookie?",
    helenaSprite: "thinking"
},
{
    speaker: "DUSTIN",
    text: "Nope.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "Intern?",
    helenaSprite: "thinking"
},
{
    speaker: "DUSTIN",
    text: "Absolutely not.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "What about assistant?",
    helenaSprite: "thinking"
},
{
    speaker: "DUSTIN",
    text: "Helena.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Fine. I'll work on the job title later.",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "You're not working on any job title. You're staying close, keeping your head down, and following instructions.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "Got it.",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "And I mean it. This isn't a game. These people are dangerous, and I won't have you getting hurt because of my mission.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "I know, Dustin.",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "Good.",
    dustinSprite: "serious"
},
]

const scene4_continuation = [
 {
    speaker: "DUSTIN",
    text: "...",
    dustinSprite: "resigned"
},
{
    speaker: "DUSTIN",
    text: "Frank is gonna kill me.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Frank doesn't even know.",
    helenaSprite: "smug"
},
{
    speaker: "DUSTIN",
    text: "That's the whole point.",
    dustinSprite: "neutral"
},
{
    speaker: "HELENA",
    text: "Besides, I know Chicago better than you.",
    helenaSprite: "smug"
},
{
    speaker: "DUSTIN",
    text: "I grew up here. Like you.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Yeah, Einstein, everyone knows you’re from here and from the South Side, but I know the shortcuts, the weird little streets, the stations, all the different neighborhoods, the places tourists don't know about. Northside, Southside, Westside, the Loop.",
    helenaSprite: "smug"
},
{
    speaker: "DUSTIN",
    text: "I know my way around Chicago perfectly well.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Then why are we still standing here?",
    helenaSprite: "smug"
},
{
    speaker: "DUSTIN",
    text: "....",
    dustinSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "...I really don't have a choice, do I?",
    dustinSprite: "resigned"
},
{
    speaker: "HELENA",
    text: "Not even a little.",
    helenaSprite: "smug"
},
{
    speaker: "DUSTIN",
    text: "Fine. But you're staying behind me. You do exactly what I tell you, and you do not touch anything that looks expensive, dangerous, or remotely interesting.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "That's a very broad category.",
    helenaSprite: "smug"
},
{
    speaker: "DUSTIN",
    text: "Helena.",
    helenaSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Fine.",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "We're going to stop S.C.Y.T.H.E., prevent a global communications blackout, and get you home before your 10:30 curfew.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "And get pizza?",
    helenaSprite: "happy"
},
{
    speaker: "DUSTIN",
    text: "If we're lucky.",
    dustinSprite: "neutral"
},
{
    speaker: "HELENA",
    text: "Cool.",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "And Helena?",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "Yeah?",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "Not one word of this to Frank.",
    dustinSprite: "serious"
},
{
    speaker: "HELENA",
    text: "Duh.",
    helenaSprite: "smug"
},
{
    speaker: "DUSTIN",
    text: "Excellent. We’re near the Randolph/Wabash station. We’ll take the Pink Line to Quincy Station, which is the nearest CTA station to the Sears Tower. It’ll be a five-minute walk from there.",
    dustinSprite: "relaxed"
},
{
    speaker: "HELENA",
    text: "We’re taking the L and then walking? Seriously?",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "Helena, this is Chicago. What did you expect?",
    dustinSprite: "neutral"
},
{
    speaker: "HELENA",
    text: "I dunno. A car with awesome spy gadgets like an ejector seat and machine guns. Or a helicopter. You’re a super spy after all.",
    helenaSprite: "thinking"
},
{
    speaker: "DUSTIN",
    text: "Were you expecting a car that turns into a submarine? We don’t really go in for that anymore.",
    dustinSprite: "annoyed"
},
{
    speaker: "HELENA",
    text: "Shame.",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "Besides, it’s not the 60s anymore. It’s 2015.",
    dustinSprite: "neutral"
},
{
    speaker: "HELENA",
    text: "Even more shame.",
    helenaSprite: "neutral"
},
{
    speaker: "DUSTIN",
    text: "…God.",
    dustinSprite: "resigned"
},
{
    speaker: "NARRATOR",
    text: "And so, through a combination of bad luck, poor timing, and family obligations, Dustin Hoffmann acquired a sidekick."
},
{
    speaker: "NARRATOR",
    text: "He had a mission to complete, an enemy organization to stop, and a satellite device to locate."
},
{
    speaker: "NARRATOR",
    text: "And now, he had a sixteen-year-old cousin to look after."
},
]   