import React, { useState } from 'react'

const App = () => {

const [title, settitle] = useState('')
const [details, setdetails] = useState('')

const [task, settask] = useState([])

function clickmebuddy(e){
  e.preventDefault();
  console.log(title,details)

  const taskmanager = [...task];

  taskmanager.push({title ,details});
  settask(taskmanager)
  console.log(taskmanager)

  settitle('')
  setdetails('')


}

const deletenotes = (idx)=>{

  const taskmanager =[...task];

  taskmanager.splice(idx,1)
  settask(taskmanager);
}


  return (
    <div className='h-screen   lg:flex bg-black items-start text-white'>
      
<form onSubmit={(e)=>{
  clickmebuddy(e);


}} className='flex  gap-5   w-120 items-start flex-col p-10'>
   <h1 className='text-xl font-bold  ' >Add Notes</h1>

  
{/* first box */}

    <input type ="text" 
  placeholder="Enter Your Heading"
  className='px-5 py-2 w-full border-2 rounded'
  value={title}
  onChange={(e)=>{
    settitle(e.target.value)

  }}

  />

{/* second box */}

   <textarea type ="text"
    placeholder="Enter Your Details"
    className='px-5 py-2 h-30  w-full border-2 rounded'

    value={details}
    onChange={(e)=>{
      setdetails(e.target.value)

    }}
    
    />
    <button className=' active:scale-95 w-full bg-white text-black font-bold px-5 py-2 border-2 rounded'>Add Note</button>
    

    


  
</form>
 <div className='border-l-2 min-h-screen flex-1'>
  <h1 className='text-xl font-bold px-10 pt-6' >Your Notes</h1>
  <div className='flex  items-start flex-wrap   px-10  gap-4 mt-4'>

    {task.map(function(elem,idx){

return  <div key={idx} className=' overflow-y-auto h-50 w-35 flex flex-col justify-between rounded-2xl bg-white bg-no-repeat bg-center bg-[url(https://c8.alamy.com/comp/2F8F55M/note-book-paper-texture-vector-background-2F8F55M.jpg)] '>
  <h1 className=' leading-tight text-amber-950 opacity-55 font-bold p-3'>{elem.title}</h1>
  <h2 className=' leading-tight text-black font-bold p-3'>{elem.details}</h2>
  <button onClick={()=>{
    deletenotes(idx);

  }} className=' active:scale-95 bg-red-700 w-full rounded-2xl py-1 text-xs font-bold' >Delete Notes</button>
</div>


 
  


    })}


  </div>

 </div>


    </div>
  )
}

export default App
