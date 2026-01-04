console.log('Write the javascript code');

  let currentSong = new Audio();
  let songs;


function secondsToMinutesSeconds(seconds) {
  if(isNaN(seconds) || seconds < 0){
    return "Invalid Input";
  }
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  const formattedMins = String(mins).padStart(2, '0');
  const formattedSecs = String(secs).padStart(2, '0');

  return `${formattedMins}:${formattedSecs}`;
}

// function formatTime(seconds) {
//     let mins = Math.floor(seconds / 60);
//     let secs = seconds % 60;

//     // Pad with leading zero if less than 10
//     let formattedMins = mins.toString().padStart(2, '0');
//     let formattedSecs = secs.toString().padStart(2, '0');

//     return `${formattedMins}:${formattedSecs}`;
// }

// Example usage:
// console.log(convertToMinutesSeconds(12));   // "00:12"
// console.log(convertToMinutesSeconds(75));   // "01:15"
// console.log(convertToMinutesSeconds(360));  // "06:00"

// Example usage:
// console.log(convertSecondsToMinutes(19)); // "00:19"
// console.log(convertSecondsToMinutes(125)); // "02:05"



async function getSongs(){
    // let a = await fetch("C:\Users\KIIT0001\Desktop\Programing\WEB DEVELOPMENT\spotify\songs")


     let a = await fetch("http://127.0.0.1:3000/songs/")
    let response = await a.text();
    // console.log(response)
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    
  let songs = []
  for(let index = 0; index < as.length; index++) {
    const element =  as[index];
    if(element.href.endsWith(".mp3")){
        songs.push(element.href.split("/songs/")[1])
    }
}
return songs
}
const playMusic = (track, pause=false)=>{
  // let audio = new Audio("/songs/" + track)
  currentSong.src  =  "/songs/" + track
  if(!pause){
    currentSong.play()
    play.src="pause.png"
  }
  // play.src="pause.png"
  document.querySelector(".songinfo").innerHTML = decodeURI(track)
  document.querySelector(".songtime").innerHTML = "00:00 / 00:00"

}

async function main(){  
  // let currentS:
  // Pong = new Audio();
    //  // get the list of all the songs
     songs = await getSongs()
    // play.src = "pause.png"
playMusic(songs[0], true)

    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0]
    for (const song of songs ) {

        songUL.innerHTML = songUL.innerHTML + `<li>  <img  height="40" src="musicIcon.png" alt="error"> 
       
                    <div class="info">
                        <div> ${song.replaceAll("%20"," ")}</div>
                        <div> Harry </div>
                      </div>
                      <div class="playnow">
                        <span>Play now</span>
                      <img height="20" src="play.png" alt="">
                      </div>
       </li>`;
        
    }

// Attach an event listener to each songs
 Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e=>{

      e.addEventListener("click", element=>{

        console.log(e.querySelector(".info").firstElementChild.innerHTML)
        playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
      })

 })

//  attach an event to play nxt and previous
play.addEventListener("click", ()=>{
  if(currentSong.paused){
    currentSong.play()
    play.src = "pause.png"
  }else{
    currentSong.pause()
    play.src="play.png"
  }
})

currentSong.addEventListener("timeupdate", ()=>{
  console.log(currentSong.currentTime, currentSong.duration)
  document.querySelector(".songtime").innerHTML  = `${secondsToMinutesSeconds(currentSong
    .currentTime)}/${secondsToMinutesSeconds(currentSong.duration)}`

    // document.querySelector(".circle").style.left = (currentSong.currentTime/ 
      // currentSong.duration)* 100 + "%";
    document.querySelector(".circle").style.left = (currentSong.currentTime/  currentSong.
      duration) * 100 + "%";
    
 })
      document.querySelector(".seekbar").addEventListener("click", e=>{
        let percent = (e.offsetX/e.target.getBoundingClientRect().width) *  100;   
            
  document.querySelector(".circle").style.left = percent + "%";
  currentSong.currentTime =((currentSong.duration)* percent)/100
      
  //  document.querySelector(".circle").style.left = (e.offsetX/e.target.getBoundingClientRect().width) * 100 + "%";

})
document.querySelector(".hamburger").addEventListener("click", ()=>{
  document.querySelector(".left").style.left = "0"
})

document.querySelector(".close").addEventListener("click", ()=>{
  document.querySelector(".left").style.left = "-110%"
})

previous.addEventListener("click", ()=>{
  console.log("previous clicked")
  console.log(currentSong)
    let index= songs.indexOf(currentSong.src.split("/").slice(-1) [0])
  if((index-1)>=0){
    playMusic(songs[index-1])
  }
})
next.addEventListener("click", ()=>{
  console.log("next clicked")


  let index= songs.indexOf(currentSong.src.split("/").slice(-1) [0])
  if((index+1)<songs.length){
    playMusic(songs[index+1])
  }
})

document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",(e)=>{
console.log("Setting valume to", e.target.value, "/ 100")
currentSong.volume = parseInt(e.target.value)/100
})


}   

main()
// currentSong.addEventListener("timeupdate", ()=>{
//   console.log(currentSong.currentTime, currentSong.duration)
//   document.querySelector(".songtime").innerHTML  = `${formatTime(currentSong
//     .currentTime)} / ${formatTime(currentSong.duration)}`

// })
// } 













