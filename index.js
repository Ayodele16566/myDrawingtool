const canvas=document.getElementById('canvas_id')
const DownloadButton= document.getElementById('downloadButton')
const UndoButton= document.getElementById('undoButton')
// canvas dimesion/
const canvasHeight= window.innerHeight*0.7
// const canvasWidth= window.innerWidth*0.7
const canvasWidth=(window.innerWidth <= 500)? window.innerWidth * 0.8:window.innerWidth*0.5
canvas.height=canvasHeight
canvas.width= canvasWidth
const context1=canvas.getContext('2d')
UndoButton.disable=true
 let isDrawing=false
 let drawingPath=[]
/** 
 * @desc-It listens to user event 
 * @param=null
 * @returns=null
*/
const addEventListner=()=>{
canvas.onmousedown=(e)=>{
 isDrawing=true
const rect = canvas.getBoundingClientRect()
    // console.log(rect.left,vect.top)
    const x=e.clientX- rect.left
     const y=e. clientY-rect.top
     const array_mouse=[x,y] //mouse location
     drawingPath.push([array_mouse])

}
canvas.onmousemove=(e)=>{
    if(isDrawing == true){
        
const rect = canvas.getBoundingClientRect()
    // console.log(rect.left,vect.top)
     const x= Math.round(e.clientX - rect.left)
     const y= Math.round(e.clientY-rect.top)
     const array_mouse=[x,y] //mouse location
    const lastPath = drawingPath[drawingPath.length -1]
     lastPath.push(array_mouse)
     draw()
        
       

}
}
canvas.onmouseup=()=>{
isDrawing=false
}
canvas.ontouchstart=(e)=>{
    const touch=e.touches[0]//first touch
    canvas.onmousedown(touch)
}
canvas.ontouchmove=(e)=>{
const touch=e.touches[0]
    canvas.onmousemove(touch)
}
canvas.ontouchend=()=>{
    canvas.onmouseup()
}
}
const drawingPathFunction=(ctx,path,color)=>{
   
ctx.strokeStyle=color
ctx.lineWidth=1
ctx.beginPath()
ctx.moveTo(...path[0])
for(let i=1;i<path.length;i++)
{
ctx.lineTo(...path[i])
}
ctx.stroke()
}
 
// const drawline=()=>{
//   const context=canvas.getContext("2d")
//   context.beginPath()
//   context.moveTo(50,90)
//   context.lineTo(120,440)
//   context.stroke()
// }
// drawline()
    const sketch =(ctx1, drawingPath,color = "black")=>{
        for(const path of drawingPath){
            drawingPathFunction(ctx1,path,color)
        }
    }
    const draw=()=>{
        if (drawingPath===0)
            UndoButton.disabled=true
        else{
        UndoButton.disable=false}
        context1.clearRect(0,0,canvas.width,canvas.height)
        
        sketch(context1, drawingPath, "black")
    }
addEventListner()

UndoButton.onclick =()=>{
    drawingPath.pop()
    draw()
    addEventListner()
}
/** 
 * @desc-function to download drawn image
 * @ params-null
 * @return-null
*/
DownloadButton.onclick=()=>{
  //check for empty canvas download  
if(drawingPath.length===0){
  return alert("Sketch before download") 
} 
  const tempcanvas=document.createElement('canvas')
  //temporarycanvas download
  tempcanvas.width=canvas.width
  tempcanvas.height=canvas.height
  const context = tempcanvas.getContext("2d")
  context.fillStyle="#ffffff"
  context.fillRect(0,0,tempcanvas.width,tempcanvas.height)
  context.drawImage(canvas,0,0)//draw what's on the original canvas
  const  imageFormat="image/jpeg"
  const canvasInfo=tempcanvas.toDataURL(imageFormat)
  const link=document.createElement('a')
  link.href=canvasInfo
  link.download="sketch.jpeg"
  link.click()
}