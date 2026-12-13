/*
  ──────────────────────────────────────────────────────────────
  ALL OF YOUR WRITING LIVES IN THIS FILE.
  You never need to touch the HTML, CSS or the other JS files.
  ──────────────────────────────────────────────────────────────

  How to write a letter
  ---------------------
  Put your text between the backticks ( ` ` ) of `body`.
  • A blank line starts a new paragraph.
  • A single line break is kept exactly as you typed it.
  • Indentation at the start of lines is ignored, so indent freely.
  • Put *stars* around a word to make it italic.

  Fields every letter can use
  ---------------------------
    id       – short name used in the link (#/id). Letters, numbers, dashes.
    title    – shown on the sheet and at the top of the opened letter.
    body     – the letter itself (paragraphs).
    closing  – optional text shown AFTER a list / the songs.
    signoff  – optional, shown at the end in handwriting (e.g. "— yours").

  Letter types
  ------------
    type: "letter" – just paragraphs (default).
    type: "list"   – `items`: ONE THING PER LINE, numbered automatically.
    type: "songs"  – `songs`: see the example inside the songs letter.

  The order of the letters below is the reading order.
  The FIRST letter gets the "start here" note on the desk.
*/

window.COLLECTION = {
  title: "A Collection of Letters", // the browser tab name (not shown on the desk)

  /* Background music.
     Put the file in assets/music/ and write its name here.
     It never plays on its own: only when the speaker button is pressed. */
  music: {
    src: "assets/music/background.mp3",
    title: "I See the Light", // optional, shown next to the speaker while playing
    artist: `from "Tangled" · instrumental`, // optional, shown in the songs letter's player
  },

  /* Your photos, shown as little stamp prints in a pile on the desk.
     1. Put the pictures in the folder  assets/photos/
     2. Write each file name below (the order is the pile, first = bottom).
     Add a caption with { file: "...", caption: `...` }.
     Keep one photo sharp on the desk with { file: "...", pixelate: false }.
     Tapping a photo on the desk shows it full size; dragging moves it.
     Example:
       photos: [
         "first.jpg",
         { file: "flowers.jpg", caption: `` },
       ],                                                                   */
  photos: [
    "photo-01.jpg",
    "photo-02.jpg",
    "photo-03.jpg",
    "photo-04.jpg",
    "photo-05.jpg",
    { file: "photo-16.png", pixelate: false },
    "photo-07.jpg",
    "photo-08.jpg",
    "photo-09.jpg",
    "photo-10.jpg",
    "photo-11.jpg",
    "photo-12.jpg",
    "photo-13.jpg",
    { file: "photo-14.jpg", pixelate: false },
    "photo-15.jpg",
    "photo-06.jpg",
  ],
  // true = photos look pixelated on the desk (sharp when opened); false = plain
  pixelatePhotos: true,

  /* Optional: replace any drawn decoration with your own picture.
     Available names: cup, bouquet, carnation, pen, stamp, book, lamp,
     typewriter, breath, sage, seal, pressed, ring, notes, petal, petalw,
     leafy, cassette, glasses, pencil, tape, inkwell, clip, postage, postage2
     Example:  pen: "assets/my-pen.png",                                  */
  images: {},

  letters: [
    {
      id: "426-things",
      title: "426 Things I Like About You",
      type: "list",
      body: `
      `,
      items: `
      I like your eyes.
      I like your eyelashes.
      I like your eyebrows.
      I like your nose.
      I like your ears.
      I like your cheeks.
      I like your chin.
      I like how your face is shaped.
      I like your side profile.
      I like it when your hair is long.
      I like it when your hair is tied.
      I like it when you wear earrings.
      I like it when you don't wear earrings.
      I like your hands, how small they are.
      I like your nails, how neat and pretty they always look.
      I like your height.
      I like how you dress.
      I like it when you wear your "pogi" outfits.
      I like it when you wear "lady" outfits, like when you're in a dress.
      I like how you can pull off both.
      I like how you look when you dress up for an event.
      I like how you look in your uniform.
      I like how pretty you are.
      I like your lips.
      I like your smile.
      I like how you laugh.
      I like how you look when you're reviewing for an exam.
      I like how we were classmates first.
      I like how I still remember the first time I noticed your eyes.
      I like how I still remember our conversation during that IWEB exam.
      I like how seriously you were reviewing your printed notes.
      I like how you turned to me to ask about the lesson.
      I like how I still remember the way you looked at me that day.
      I like how a simple question became a memory I still carry.
      I like how something so ordinary became so special to me.
      I like how we were friends before anything else.
      I like how I got to become your friend.
      I like how I got to become someone you spend your time with.
      I like it when your voice sounds deep.
      I like it when your voice sounds girly.
      I like it when your voice gets high-pitched.
      I like how you talk.
      I like how you say my name.
      I like how you greet me.
      I like how easy you are to talk to.
      I like how you tell stories.
      I like how you tell me about your day.
      I like how you share random things with me.
      I like how you jump from one topic to another.
      I like how excited you get when you talk about the things you love.
      I like how you explain things.
      I like how you explain your reasoning.
      I like how you express your opinions.
      I like how you ask me questions.
      I like how you listen to me.
      I like how you make me want to listen.
      I like how you react to my jokes.
      I like how you tease me.
      I like how you disagree with me.
      I like how you ask for my opinion.
      I like how you tell me things I wouldn't normally know.
      I like how your eyes look when you smile.
      I like how your laugh makes me laugh too.
      I like how you laugh when you can't stop.
      I like how you try not to laugh.
      I like how expressive your face is.
      I like the faces you make.
      I like how your face changes when you're surprised.
      I like how you try to hide your reactions.
      I like how you look when you first arrive.
      I like how you look when you're thinking.
      I like how you look when you're focused.
      I like how you look when you're tired.
      I like how you look when you're excited.
      I like how you look when you're studying.
      I like how you look when you're busy with org work.
      I like how you have your own way of doing things.
      I like how you have your own preferences.
      I like how you know what you like.
      I like how you get scared.
      I like how you get nervous.
      I like how you get embarrassed.
      I like how you get excited.
      I like how you get excited over small things.
      I like how you get excited about something you're looking forward to.
      I like how you are when you're calm.
      I like how you are when you're in a good mood.
      I like how you are kind.
      I like how you are compassionate.
      I like how you are generous.
      I like how you care.
      I like how you look behind you when we're walking to see if I'm still there.
      I like how you are considerate.
      I like how gentle you are with people.
      I like how you're kind even to people you don't know well.
      I like how you show care in your own little ways.
      I like how you're thoughtful without making a big deal out of it.
      I like how you are still kind even when you're tired.
      I like how you still care even when you're busy.
      I like how you treat your friends.
      I like how you value your friendships.
      I like how you show up for your friends.
      I like how you make time for the people you care about.
      I like how you support the people you care about.
      I like how you remember the people who matter to you.
      I like how you make people feel welcome.
      I like how you make people feel seen.
      I like how you treat people with respect.
      I like how you notice when someone needs help.
      I like how you try to understand others.
      I like how you appreciate other people's efforts, even the small ones.
      I like how you give credit where it's due.
      I like how you're happy for other people.
      I like how you celebrate other people's wins like they're your own.
      I like how curious you are.
      I like how you ask when you don't understand something.
      I like how passionate you get about the things you enjoy.
      I like how you have interests of your own.
      I like how you make time for your interests.
      I like how you come up with ideas.
      I like how you're willing to try new things.
      I like how you don't need to know everything before starting.
      I like how you approach problems.
      I like how you put thought into your decisions.
      I like how you know what matters to you.
      I like how you stand up for what you believe in.
      I like how you stay committed to the things that matter to you.
      I like how you take your responsibilities seriously.
      I like how people can count on you.
      I like how you give your all to SOC Days and your org events.
      I like how you look when you're in charge at an event.
      I like how you look after the people you work with.
      I like how much you care about the things you contribute to.
      I like how you take your studies seriously.
      I like how you prepare for things.
      I like how you try to do things properly.
      I like how much effort you put into things, even when no one notices.
      I like how you don't announce how hard you're trying.
      I like how you take pride in your work.
      I like how you look when you're proud of something you did.
      I like how you look when you finally finish something you worked hard on.
      I like how you work hard for the things you want.
      I like how you keep going even when you're tired.
      I like how you handle having a lot on your plate.
      I like how you still find reasons to be excited on busy days.
      I like how you don't give up easily.
      I like how you keep trying even when things don't go as planned.
      I like how you find a way through difficult situations.
      I like how you appreciate the little victories.
      I like how you let yourself enjoy what you've worked for.
      I like how our friendship became something more.
      I like how the little things we did as friends became special in a different way.
      I like how you gave me the chance to court you.
      I like how I got to experience the excitement of courting you.
      I like how I got to know you more during those six months.
      I like how you opened up to me little by little.
      I like how you trust me with your stories.
      I like how you share your thoughts with me.
      I like how you look when you're telling me something important.
      I like how you look when you're listening to me.
      I like how you ask me how I am.
      I like how you call my name when you want my attention.
      I like how you text me.
      I like how you reply to my messages.
      I like how you introduce me to your interests.
      I like how you make me curious about the things you enjoy.
      I like how you share your recommendations with me.
      I like how you take interest in the things I enjoy.
      I like how you let me share my excitement with you.
      I like how you remember the little things I tell you.
      I like how you remember the things I like.
      I like how you look for me in a crowd.
      I like how you wait for me.
      I like how you walk beside me.
      I like how you sit beside me.
      I like how you smile when you're shy.
      I like how you smile when you're trying to hide it.
      I like how you get shy.
      I like how you hide your kilig.
      I like how you act like you're not kilig, even when I can tell you are.
      I like how you look when you catch me looking at you.
      I like how you look at me when you think I'm not looking.
      I like how you look when you're walking toward me.
      I like how you look when you're waiting for me.
      I like how you react when I give you something.
      I like how you say thank you.
      I like how I look forward to seeing you.
      I like how I smile when I see your messages.
      I like how you see things differently from me.
      I like how you make me see things from another perspective.
      I like how you challenge the way I think.
      I like how you teach me things without trying to.
      I like how I get to learn things from you.
      I like how you learn from your experiences.
      I like how you keep growing.
      I like how you are becoming the person you want to be.
      I like how you have ambitions of your own.
      I like how you make plans for your future.
      I like how you have dreams beyond what's in front of you.
      I like how determined you can be.
      I like how independent you are.
      I like how you're independent but still appreciate company.
      I like how you can be strong.
      I like how you can be soft.
      I like how you're strong, but still let yourself rest.
      I like how you can be serious one moment and playful the next.
      I like how you can be confident and still get nervous.
      I like how you have so many different sides to you.
      I like how you don't have to be perfect for me to admire you.
      I like how I got to know you before I got to call you mine.
      I like how I got to see the different sides of you as we became closer.
      I like how I got to see you become comfortable around me.
      I like how you said yes.
      I like how being friends first made being together feel natural.
      I like how we've had eight months of being together.
      I like how you call me.
      I like how you tease our callsigns and pet names.
      I like how we have our own callsigns and pet names.
      I like how our pet names would sound weird to anyone else.
      I like how you say you miss me.
      I like it when you pout.
      I like how hard it is to say no when you pout.
      I like how your eyes look when you're sleepy.
      I like how you move.
      I like how you rest.
      I like how you snore.
      I like how you sleep.
      I like how you yawn.
      I like how you stretch when you're tired.
      I like how you get sleepy.
      I like how you sound when you're sleepy.
      I like how you look when you're eating.
      I like how you choose what to eat.
      I like how you enjoy your food.
      I like how you get excited about food.
      I like how you get when you're craving something.
      I like it when you give me the food you can't finish.
      I like how you know I'll always finish it for you.
      I like it when we samgy.
      I like how samgy became one of our things.
      I like how we always eat too much at samgy.
      I like how you get excited when we're about to eat samgy.
      I like how you are when you're hungry.
      I like it when you're full.
      I like how you are after a long day.
      I like how you are even on your bad days.
      I like how I can tell when something is bothering you.
      I like how I can tell how you feel just by looking at your eyes.
      I like how I can tell when you're tired.
      I like how I can tell when you're hungry.
      I like how I can tell when you're about to laugh.
      I like how I can tell when you're nervous, even when you try to hide it.
      I like how I can tell when you need a break.
      I like how I know your little reactions by now.
      I like how I know which things make you smile.
      I like how I notice when something about you changes.
      I like how I can recognize your voice among other people.
      I like how I can recognize your laugh, even from across the room.
      I like how I can recognize your scent.
      I like how I can spot you from far away.
      I like how familiar your scent has become.
      I like how you notice when something's wrong with me.
      I like how you worry about me.
      I like how you remind me to take care of myself.
      I like how you're proud of me.
      I like how you trust me.
      I like how you let me take care of you.
      I like how comfortable I feel around you.
      I like how I can be myself around you.
      I like how your presence puts me at ease.
      I like how familiar your presence has become.
      I like how safe I feel with you.
      I like how being with you feels easy.
      I like how you make me laugh.
      I like how you make me happy without even trying.
      I like how you make me feel appreciated.
      I like how seeing you makes my day better.
      I like how you make tiring days feel lighter.
      I like how I miss you when you're not around.
      I like how I think of you throughout my day.
      I like how my day feels incomplete without hearing from you.
      I like how you're the first person I want to tell things to.
      I like how certain things make me think of you.
      I like how ordinary conversations with you are memorable.
      I like how you make ordinary days feel different.
      I like how you make me part of your everyday life.
      I like how you make room for me.
      I like how you include me in your plans.
      I like how you treat me.
      I like how proud I am of you.
      I like how you make me want to be better.
      I like how I feel at home with you.
      I like how you look at me.
      I like how you hold my hand.
      I like how small your hand feels in mine.
      I like how you lean on me.
      I like how calm I feel when you lean on me.
      I like how you get close to me.
      I like how our conversations can go on for hours.
      I like how we always find something to talk about.
      I like how we can talk about absolutely nothing.
      I like how a short conversation with you always turns into a long one.
      I like how we lose track of time when we're together.
      I like how we laugh at the simplest things.
      I like how we have jokes that only we understand.
      I like how we have stories that only make sense to us.
      I like how we tease each other.
      I like how we can be silly around each other.
      I like how we can act like kids sometimes.
      I like how we can be serious with each other.
      I like how we understand each other without explaining much.
      I like how we can disagree and still enjoy talking.
      I like how we remember conversations we've had before.
      I like how we bring up old memories out of nowhere.
      I like how one memory can make both of us laugh.
      I like how we remember little moments that happened months ago.
      I like how we look for each other when we arrive.
      I like how we can find each other even in a crowded place.
      I like how we naturally end up walking together.
      I like how we make sure the other isn't left behind.
      I like how we wait for each other.
      I like how we spend our breaks together.
      I like how we can spend time together without doing anything.
      I like how we enjoy just being beside each other.
      I like how spending time together became part of our routine.
      I like how we find little moments to see each other.
      I like how we make the most of a short time together.
      I like how we always find reasons to stay a little longer.
      I like how we make ordinary school days memorable.
      I like how we study together.
      I like how we work on things together.
      I like how we make room for each other's responsibilities.
      I like how we update each other throughout the day.
      I like how we ask about each other's day.
      I like how we send each other random thoughts.
      I like how we send each other things that remind us of each other.
      I like how we make each other laugh through a message.
      I like how we text each other even when we just saw each other.
      I like how we let each other know when we've arrived.
      I like how we tell each other when we're going home.
      I like how we check if the other got home safely.
      I like how we remind each other to eat.
      I like how we ask each other what we've eaten.
      I like how we remind each other to take breaks.
      I like how we check on each other.
      I like how we look after each other in our own ways.
      I like how we can ask each other for help.
      I like how we can rely on each other.
      I like how we listen to each other's problems.
      I like how we share our worries.
      I like how we comfort each other.
      I like how we try to understand each other.
      I like how we learn from our differences.
      I like how we make each other feel less alone.
      I like how we encourage each other.
      I like how we celebrate each other's wins, big or small.
      I like how we've been part of each other's milestones.
      I like how we've watched each other grow.
      I like how we can enjoy different things and still enjoy each other.
      I like how we can have our own interests and still share so much.
      I like how we introduce each other to things we enjoy.
      I like how we discover new things we both like.
      I like how we remember each other's preferences.
      I like how we decide what to eat together.
      I like how we share food.
      I like how we recommend food to each other.
      I like how we can be indecisive about where to eat.
      I like how we can enjoy a simple meal together.
      I like how even a quick meal with you feels special.
      I like how we take turns choosing where to go.
      I like how we make spontaneous plans.
      I like how we try new things together.
      I like how we've tried things we wouldn't have tried alone.
      I like how we discover new places together.
      I like how we take pictures together, even when the moment seems ordinary.
      I like how you look in pictures.
      I like how we can look back at old pictures and remember exactly what happened.
      I like how a picture can bring back an entire day.
      I like how certain places remind me of us.
      I like how certain songs remind me of our moments together.
      I like how certain dates have become special to us.
      I like how we make time for dates.
      I like how you dress up for our dates.
      I like how we remember the smallest details of our dates.
      I like how we remember special occasions.
      I like how we get excited to see each other.
      I like how we hold hands.
      I like how we hug.
      I like how we hold each other a little longer.
      I like how a simple hug from you can make things better.
      I like how we find excuses to be close.
      I like how we look at each other.
      I like how we steal glances at each other.
      I like how we get playful when we're together.
      I like how we have our own ways of showing affection.
      I like how we make ordinary moments feel romantic.
      I like how we miss each other even after spending the day together.
      I like how every goodbye makes us look forward to the next time.
      I like how we've shared both ordinary days and important days.
      I like how we've made memories in between our responsibilities.
      I like how we have so many stories to look back on.
      I like how every month together gave me more to like about you.
      I like how much closer we've grown since we were just classmates.
      I like how I got to see you happy, tired, excited, nervous, and everything in between.
      I like how I got to witness your ordinary days.
      I like how I got to know your habits and little mannerisms.
      I like how I still get nervous around you sometimes.
      I like how I still notice your eyes first.
      I like how you can still make me smile.
      I like how far we've come from a simple question about the lesson.
      I like how I didn't know then where that conversation would lead.
      I like how the girl I talked to during that exam became the girl I'm with.
      I like how my reasons for liking you kept growing.
      I like how the things I first noticed led me to appreciate so much more.
      I like how I notice things you probably don't realize you do.
      I like how you still manage to surprise me.
      I like how I keep finding little things to appreciate about you.
      I like how much I've learned about you in fourteen months.
      I like how there's still so much about you I can learn.
      I like how we can look back at the beginning of us.
      I like how you've become part of so many of my memories.
      I like how I have so many little things about you that I can remember.
      I like how I got to experience all these moments with you.
      I like how I could write all of this and still not run out of things to say.
      I like how all I like about you was simple, yet everything.
      I like you, simply because you're you.
      `,
      closing: `
      `,
    },

    {
      id: "whenever-i-see-you",
      title: "What I Think Whenever I See You",
      body: `
      I think what I think whenever I see you has changed quite a lot over time.

      When we were strangers, I admit that you reminded me of my crush before. You knew that already, so I'm not exactly revealing anything new here. Whenever I saw you, that was one of the first things that came to mind. You looked familiar to me, and I guess that's what initially made me notice you.

      But as we became friends, I started looking at you differently. I got to know you beyond that first impression, and somewhere along the way, I stopped thinking about my old crush whenever I saw you. I began noticing the things that made you different, the things that made you *you*. You have your own beauty, and the more I got to know you, the more I appreciated it. Especially when you take off your glasses, hehe. You're so distinct now that I feel like I could recognize you even in a crowd. Kahit sa crowd ng Lubao concert pa yan (eme naligaw nga nung sa cdc).

      I remember telling you before that whenever I see you, it feels like looking at a clear landscape, parang yong blue ng very big na dagat, or view in a mountain na abot na yong clouds. I can both describe and not describe it, pero I know how I mean it. There's something about looking at you that makes me feel calm, and it's a feeling I still have even now.

      When I was courting you, that feeling only grew. You somehow became more extraordinary to me. It's like looking at nature. The more time you spend appreciating a place, the more beautiful it seems. You start noticing details you might have missed the first time. That's how it felt getting to know you. Every conversation, every little thing I learned about you, and every time I got to see another side of you made me appreciate you even more.

      And when we were together, that feeling became peace. We had our fights and problems, and I know things weren't always easy. I don't mean that seeing you suddenly made every problem disappear. It's just that whenever we were together, whenever I got to look at you, everything seemed to quiet down for a while. Being with you gave me a kind of peace that I genuinely loved.

      Maybe that's also why it was difficult for me to look at you whenever we fought. The person I usually found so calming was right there, yet things between us weren't okay. I wish I had looked at you more. I wish I hadn't let our disagreements take away so many chances to simply appreciate the person in front of me.

      And even now, that feeling is still here. You don't remind me of someone else anymore. You're someone I'd recognize on your own, someone whose presence I could pick out even among a crowd. And whenever I see you, I still find that same calmness I told you about before.

      I guess that's what I think whenever I see you. It started with thinking you looked like someone I used to like. Then I got to know you, and eventually, you became someone I couldn't mistake for anyone else.
      `,
    },

    {
      id: "songs",
      title: "Songs That Remind Me of You",
      type: "songs",
      body: `
      These songs are little reminders of you and of us.

      Some remind me of the person you are, the things I adore about you, and the feelings I have whenever I think of you. Others bring me back to certain memories, moments, and experiences we shared. There are also songs that somehow put into words things I might not have been able to express myself.

      I guess each song holds a little piece of something. A memory, a feeling, a version of us, or simply a reminder of how much you mean to me.

      So here's a collection of songs that, in one way or another, will always remind me of you and our story.
      `,
      /* One { … } per song, numbered automatically. Only `title` is required.
           artist – who sings it
           note   – your personal note about the song
           src    – the audio file in assets/music/ : makes the song playable
                    in the letter's player (prev / play-pause / next)
           link   – optional Spotify / YouTube link ("listen" ↗)
      */
      songs: [
        { title: "My Love Mine All Mine", artist: "Mitski", src: "assets/music/my-love-mine-all-mine.mp3" },
        { title: "Lovesick", artist: "Laufey", src: "assets/music/lovesick.mp3" },
        { title: "Must Be Love", artist: "Laufey", src: "assets/music/must-be-love.mp3" },
        { title: "Paragraphs", artist: "Luke Chiang", src: "assets/music/paragraphs.mp3" },
        { title: "Never Tell", artist: "Luke Chiang", src: "assets/music/never-tell.mp3" },
        { title: "Coming Up Roses", artist: "Harry Styles", src: "assets/music/coming-up-roses.mp3" },
        { title: "Sparks", artist: "Coldplay", src: "assets/music/sparks.mp3" },
        { title: "Yellow", artist: "Coldplay", src: "assets/music/yellow.mp3" },
      ],
    },

    {
      id: "why-i-courted-you",
      title: "Why I Decided to Court You",
      body: `
      I don't think there was one particular moment that made me decide. It was more of everything that had been happening between us. We started as friends, got to know each other, shared conversations, and slowly built a connection that I found myself wanting to keep.

      I liked what we had. I liked the feelings we shared, the way we were getting closer, and how much I was learning about you. Eventually, I wanted to give those feelings a real chance. I wanted them to be more secure, less bound by the boundaries of friendship. I wanted us to do more things together, experience more, and see what else we could become.

      Hindi ko nasabi masyado noon, pero ayan, I've had relationships before, and they were serious. So naturally, the heartbreaks that came with them weren't exactly easy to deal with. Before, I think a part of me was still a little scared of opening myself up again. Maybe that's one reason I was comfortable with us starting as friends. Getting to know you first helped me take my time, and I think I needed that more than I realized.

      But somewhere along the way, you made me feel that I could still love again. Not that you had to do anything about my past or make up for what other people had done. I simply found myself looking forward to knowing you more, spending time with you, and discovering the person you were. I began to feel that maybe taking that chance again wouldn't be so bad after all.

      Tapos, it felt natural. Doing things for you felt natural. Making time for you, remembering little things, wanting to see you, and finding ways to spend more time with you didn't feel like things I had to force myself to do. I wanted to do them because they were for you. I thought you would be worth the effort, and I wanted you to know that you were someone I was willing to pursue.

      Looking back, I realize that even while I was courting you, we were already doing things that felt a little like dating. We were making memories, spending time together, and experiencing things that I now look back on with so much appreciation. Maybe I didn't fully realize it then, but I was already getting a glimpse of what it would be like to be with you. And I liked it.

      I think I was more focused on giving what we had a real chance than imagining every detail of what being your boyfriend would be like. I just knew I wanted more time with you. More opportunities to appreciate you, more things to share, and more chances to get to know you beyond what friendship had allowed us to.

      And so I decided to court you.

      I like to say, that even though what we had wasn't exactly a first, you were still the first person I really pursued that way. Unlike before, I got to take my time getting to know someone before asking for the chance to be with her. I got to intentionally pursue someone I genuinely wanted to know more.

      I don't think I knew exactly where everything would lead. I just knew that I wanted to find out. And I'm glad I gave that connection a chance. Because it led me to you, and to so many things na gusto ko panghawakan, forever.
      `,
    },

    {
      id: "everything-together",
      title: "An Appreciation of Everything We've Done Together",
      body: `
      I think one of the things I'll always appreciate about our time together is how much I got to experience because of you.

      Growing up, from elementary school until my first year in college, school was pretty much just school to me. I'd go to class, study, go home, and maybe go out with friends when there was an opportunity. Whenever people asked what I did during my free time, sinasabi ko dati, nag-aaral T.T. That was pretty much my life, and I didn't really think there was much else I was missing.

      Then I got to spend time with you.

      I don't know if I ever expressed just how much I appreciated that. You introduced me to experiences I probably wouldn't have pursued on my own. Going to cafes, eating at restaurants, trying different food places, going to KTV, traveling, attending concerts, and simply having the freedom to go somewhere because we felt like it. They might seem like ordinary things to others, but they weren't always things I was accustomed to.

      You know how frugal I can be, too. I grew up without many grand experiences, so being able to do those things, especially with you, meant a lot to me. I became more willing to spend on experiences, try places I hadn't been to, and simply enjoy things without always thinking twice. I discovered that there were so many things I never knew I wanted to experience. And I really want to thank you for that.

      I think the Lubao concert will always be one of my favorite experiences with you. Of course, it's a milestone for us, kasi doon rin tayo naging official hehe. But beyond that, I genuinely had an amazing time. I felt free. I got to experience something I normally wouldn't have allowed myself to, enjoy the moment without worrying about the usual things, and share all of that with you. I don't think I'll ever forget how that felt.

      I also appreciate all the little places we've been to. Even food courts, restaurants, and those random food trips became something I looked forward to. Giligan's, the different samgy places we've tried, and all those places I probably wouldn't have known about otherwise.

      Angry Pig, for example, became our go-to whenever we simply craved samgy. Kala mo tig-100 lang eh.

      Pero, para sa akin, yong Romantic Baboy, it's different. I don't think I can ever eat there pa without remembering you. I remember going there when we had problems, talking things through, and somehow leaving with things feeling okay again. It became a place I associate with reconciliation, with finding our way back to each other after a difficult moment. I guess that's why it means something different to me.

      I also appreciate that I got to experience your world, including the people around you. At first, I admit I was probably quiet whenever I was with your friends. I mostly just watched you guys. You all seemed so free, so comfortable with one another. Eventually, I got to enjoy being around them, too. I think some of that feeling rubbed off on me. And you were always by my side whenever we went out, whether you were there as my friend or my girlfriend. I appreciated that more than I probably showed. Even now, I appreciate the connections I've made with them and the fact that we can still stay close in our own way.

      And it's not only about going somewhere new or doing something exciting. I appreciate our ordinary days, too. Having someone to look for whenever I arrived at school, someone to spend my breaks with, someone to walk alongside, and someone to accompany after a long day. Having you around gave me something to look forward to, even on days that were otherwise just another school day. Sometimes, we didn't even have to do anything particularly special. Just being able to spend that time together was already something I enjoyed.

      Looking back, I realize that our time together gave me so many memories beyond the ones I initially thought I'd have. I got to meet people, discover places, try different things, and become more open to experiences I might have otherwise missed. There were so many little firsts, and there were also things that eventually became familiar routines because we kept doing them together.

      I'm not sure if I made you realize how much I appreciated all of these while they were happening. Maybe I enjoyed them so naturally that I didn't always express how much they meant to me. But I really, really did. And I still do.

      Thank you for sharing those experiences with me. Thank you for letting me be part of your world, for taking me places, for introducing me to people, and for making room for me in all those little moments.

      Feel ko ngayon, I have so many more stories to tell. So many places I remember, foods I associate with certain memories, and experiences that will always remind me of our time together.

      Ayon, I guess I didn't know there was so much more I wanted to experience until I got to experience it with you. And for all of that, thank you.
      `,
    },

    {
      id: "celebrate-you",
      title: "A Letter to Celebrate You",
      body: `
      I just want to take this time to tell you how proud I am of you.

      You're one of the most dedicated people I've ever known, especially when it comes to the things you take responsibility for. I admire how much you put into your work, how seriously you take your commitments, and how you always seem to know what needs to be done.

      Ang ganda ng CDays this year. Ang ganda rin ng CDays last year. And honestly, ang galing ng bawat hahawakan mo. I know there's so much that goes into making these events happen, and I know you're someone who doesn't just settle for getting things done. You're very hands-on. You know the details, you know what needs to be checked, what needs to be found, and what needs attention. You're someone people can rely on, someone they can depend on to get things done.

      SoC-Days 2026, GA, Freshie Orie from both CG and CSC, project sa ALFI, our partnership films in CG. Alam ko marami pa, every event, every activity, and every output you've handled or managed is lucky to have you.

      I think that's also why I understand whenever you get frustrated with people who seem neglectful of their responsibilities. You care so much about the things you handle, and you give them the attention they deserve. You know how much work goes into making something happen, and I think you naturally hope that the people around you will care about it just as much. I hope you never lose that dedication, even when other people don't always share the same level of commitment.

      I also want you to know how much I admire what you've found in CSC. I feel like you've found a place where you can genuinely feed your passion, take on responsibilities, meet people, and discover more of what you're capable of. I hope you continue finding opportunities to lead, create, contribute, and grow. I hope you get to work with people who recognize your effort and appreciate everything you bring to the table. And most importantly, I hope you never let anyone take away the passion you have for the things you love.

      I know you've accomplished so much already, and I hope you give yourself credit for all of it. Sometimes, you might be so focused on the next responsibility, the next event, or the next thing that needs to be done that you forget to appreciate how far you've come. I hope you get to pause sometimes and look at everything you've accomplished. You deserve to be proud of yourself, too.

      And I want to say that I'm sorry I didn't express how proud I was of you enough, especially during this year's CDays. Looking back, I wish I had made it more obvious. I saw how beautiful the event was, and I knew how much work went into it. I should've told you how proud I was while you were experiencing it yourself. I don't want that appreciation to go unsaid anymore.

      I also hope you know that I'm proud of you beyond the events you organize or the responsibilities you take on. I'm proud of the things you accomplish, the effort you put into your work, the things you learn, and the person you're becoming. You don't have to accomplish something extraordinary every time for me to be proud of you. Even the little victories, the things that might go unnoticed by everyone else, are worth celebrating.

      I hope you also give yourself room to rest, enjoy what you've accomplished, and take things at your own pace. You deserve to experience the good parts of all the hard work you put in, too.

      Congratulations on everything you've accomplished, Dannah. I'm genuinely excited to see what else you'll do, what else you'll take on, and all the places your dedication will bring you.
      `,
    },

    {
      id: "wishes",
      title: "My Wishes for You",
      body: `
      I have always wished for good things for you. Even before, when we were still getting to know each other, I wanted you to be happy, to reach your goals, and to experience the things you've always wanted. And I still wish for those things now.

      One thing I really hope for you is that you never lose the things you're passionate about. I know your course isn't exactly what you initially wanted. I know you love culinary. I can see rin talaga yong future mo na ganon, kitang-kita naman how good you are at cooking. I hope you never feel like you have to give that dream up just because life took you in a different direction.

      You can still pursue it. You can become a chef, have your own business, or build a life siguro where cooking remains a big part of what you do. Nothing is impossible, and I hope you never convince yourself that it's too late to pursue something you genuinely love. I hope practicality never takes away that part of you. Yayaman and gagaan din ang buhay, and you'll finally get to do all those things you've imagined.

      I'm also still hoping to taste more of your food someday heiheu. Wa-wait ko yang kimchi jiggae mo. Whatever our relationship may look like, I hope I get that chance. And if you ever decide to pursue culinary more seriously, sabihin mo lang. I'd be happy to help however I can. I'd genuinely love to see you make something out of a dream you've had for so long.

      I also hope you take good care of yourself. I wish you good health, good luck, and safety wherever you go. I hope your everyday journeys are safe, that you always have somewhere comfortable to come home to, and that you have enough time to enjoy the things you love. I hope life becomes a little easier for you as the years go by. I hope you get to travel more, explore places more, try new things, and experience all the little luxuries you might have once thought twice about.

      But more than anything, I hope you find peace. I hope you have days when you don't have to worry too much about what's coming next. Days when you can wake up, enjoy your work, cook something you're excited about, spend time with your friends, and simply appreciate where you are in life. I hope you have people around you who make things feel lighter, people you can laugh with, talk to, and lean on whenever you need them.

      And I hope you never feel like you have to hide the parts of yourself that aren't always okay. Your feelings are valid simply because you're feeling them. You don't always have to be strong, have everything figured out, or find a way to make sense of everything. I hope you continue to be vulnerable with the people who value you, especially your friends. I know how much they care about you, and I hope you never hesitate to let them be there for you. You deserve to be heard, understood, and cared for, whatever you're going through.

      I hope you find happiness in the little things, too. I hope you never run out of reasons to get excited, things to look forward to, places to visit, and food to try. I hope you get to celebrate your accomplishments, enjoy your successes, and have enough time to appreciate everything you've worked so hard for.

      I know life won't always go according to plan. There will be difficult days, unexpected changes, and moments when things might not turn out the way you hoped. But whatever situation you find yourself in, I hope you find comfort. I hope you find good people, good opportunities, and little reminders that life still has so much to offer.

      I hope you become everything you've always wanted to be. I hope you get to pursue your dreams, build the life you've imagined, and discover even more things that make you happy along the way.

      I don't know exactly where life will take you, or what things will look like years from now. But I genuinely wish you the best in all of it.

      You deserve a good life talaga, sobra. A happy, safe, comfortable, and peaceful life. And I hope you get to experience all of that and more.

      Whatever life may throw at you, I will always wish the best for you.
      `,
    },

    {
      id: "never-been-less",
      title: "I want you to know that my love for you has never been less.",
      body: `
      I want you to know that my love for you has never been less.

      I know that might be difficult to believe, especially when there were times you probably didn't feel as loved as you should have. I know there were moments when my actions didn't reflect how much I cared about you, when I wasn't as present, attentive, or expressive as I could have been. And I know that you felt those things, perhaps more than I ever realized at the time.

      I think somewhere along the way, I became so occupied with everything else that I failed to show you enough of what I was feeling. My responsibilities, the things I had to work on, and all the other things happening around me took so much of my attention. I kept thinking that you knew how much I loved you, that you understood how much you meant to me. But I realize now that I shouldn't have left you to figure that out for yourself.

      I know that loving you and making you feel loved are two different things. And even if my feelings never changed, I understand that it doesn't erase the times I fell short. I don't want to use how much I loved you as an excuse for the ways I hurt you. You deserved to feel that love, not just know that it existed somewhere within me.

      I also think about the times when you needed me to understand you. I wanted you to be strong because I genuinely believed that mindset would help you get through difficult things. I didn't realize that, in doing so, I sometimes made it harder for you to express when you weren't okay. I should have given you more room to feel, to be vulnerable, and to simply have someone listen without immediately trying to make things better. You deserved that from me, too.

      And I wish I had been more intentional. I wish I had noticed more, asked more, listened better, and made more time for you. I wish I had continued doing the little things that made you feel appreciated. I wish I had never allowed the familiarity of having you in my life to make me forget just how special it was to have you there. Because you really were, and still are, someone I appreciate so much.

      I hope these letters have given you even a glimpse of that. I've spent so much time remembering the things I love about you, the way I see you, why I chose to pursue you, and all the experiences I'm grateful to have shared with you. I've thought about the things that make me proud of you and all the things I wish for your future. And even after writing all of those, there are still so many things I could say.

      I guess that's one of the things I want you to understand. My appreciation for you was never limited to the moments when I managed to express it. My love wasn't dependent on how often I said it, how much time we spent together, or how perfectly I managed to show it. It was there even during the times I failed to make it visible.

      I still love you. I still see the same person I wanted to know more about, the person I was so happy to pursue, the person whose presence gave me so much peace, and the person I got to experience so many firsts with. I still see someone I'm proud of, someone I admire, and someone I genuinely want the best for.

      I still hope that someday, I'll be given another opportunity. An opportunity to do better, to be more present, to understand you better, and to show you through my actions just how much I appreciate you. I want to experience more things with you, make more memories, and give you more reasons to feel loved. Not just by telling you that I love you, but by making sure you can actually feel it.

      I know that's something I cannot simply ask of you or expect you to give me. I understand that it would take more than these letters, and more than promises, to show that I can do better. I just want you to know that the hope is still there. And if that opportunity ever comes, I would never want to take it for granted.

      But whatever happens, I hope you never doubt that what we had meant so much to me. I hope you never think that the love I gave you was any less genuine because I failed to express it properly toward the end. You were important to me then, you are important to me now, and I will always be grateful that I got to love you.

      I'm proud of you. I appreciate you. I admire you. I love you.

      I hope this isn't where our story has to end. I know that's not something I can decide on my own, and I respect that. Still, I hope life gives us another chance to find our way to each other, this time with more understanding, more care, and the kind of love we both deserve.

      My love for you has never been less. And I still have so much hope for what it could become.
      `,
    },
  ],
};
