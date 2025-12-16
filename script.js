const time=document.getElementById("box")
console.log(time.textContent)
const start=document.getElementById("Start")
let k=0
const reset=document.getElementById("Reset")
const record=document.getElementById("Record")
const timestamp=document.getElementById("timestamps")
const answer=document.querySelector("h2")
let timer=null
start.addEventListener('click',()=>{
    const date=new Date()
    const time1=date.getTime()
    console.log(time1)
    timer= setInterval(()=>{
        const date1=new Date()
        const time2=date1.getTime()
        let t=time2-time1
        let hr=Math.floor(t/(1000*60*60))
        t=t%(1000*60*60)
        let min=Math.floor(t/(1000*60))
        t=t%(1000*60)
        let sec=Math.floor(t/1000)
        let result=`${hr} hr ${min} min ${sec} sec`
        box.textContent=result
        console.log(Math.floor((time2-time1)/1000))
       
       
       

    },1000)
})
record.addEventListener("click", () => {
    if (timer === null) return;

    const p = document.createElement("li");
    p.textContent = box.textContent;
    timestamp.appendChild(p);
});
reset.addEventListener('click',()=>{
            clearInterval(timer)
            timer=null
            box.textContent='0 hr 0 min 0 sec'
            timestamp.innerHTML=""
            
        })

