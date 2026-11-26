import React, { useState } from "react";

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submithandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({title,details});

    setTask(copyTask);

    // console.log(copyTask);
    
   

    setTitle('')
    setDetails('')
    
  };


  return (
    <div className="h-screen bg-black lg:flex text-white">
      <form
        onSubmit={(e) => {
          submithandler(e);
        }}
        className="flex items-start lg:w-1/2 p-10 flex-col gap-3"
      >
        <h1 className="text-2xl font-bold">Add Notes</h1>

        {/* Phela Input wala */}
        <input
          type="text"
          placeholder="Enter Task"
          className="px-5 py-2 w-1/2 rounded border-2 h-20 outline-none"
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
        />

        {/* Detailed input wala  */}
        <textarea
          type="text"
          placeholder="Write Details"
          className="px-5  h-20 py-2 w-1/2 rounded border-2 outline-none"
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
        />

        <button className="bg-white active:scale-98 text-black px-5 py-2 rounded w-1/2 outline-none">
          Add Notes
        </button>
      </form>

      <div className="p-10  border-l-2 lg:w-1/2  ">
        <h1 className="text-3xl font-bold">Your Notes</h1>
        <div className="flex  flex-wrap gap-10  mt-5 overflow-auto h-full">
          {/* <div className="h-52 w-40 bg-white  rounded-2xl"></div> */}
          {task.map(function(elem,idx){
            return <div key={idx} className="h-52 w-40 text-black p-4 bg-cover bg-[url('data:image/webp;base64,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')] rounded-2xl">
              <h1 className="leading-tight text-2xl font-bold">{elem.title}</h1>
              <p className="leading-tight font-medium text-gray-600 mt-2">{elem.details}</p>
            </div>
          })}
          
          
        </div>
      </div>
    </div>
  );
};

export default App;
