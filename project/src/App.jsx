import { useEffect, useState } from "react"

function App()
{
  
  let[food,setfood]=useState("");
  let [foodname,setfoodname]=useState([]);
let [foodlist,setfoodlist]=useState([]);
  async function getuserdata(food)
  {
   let url=`https://api.frontendeval.com/fake/food/${food}`;
   let response= await fetch(url);
    response = await response.json();
    setfoodname(response);
  }
  function handleinput(e)
  {
    setfood(e.target.value);
    console.log(e.target.value);
    
  }

  useEffect(()=>{
    if( food.length>=2){
      getuserdata(food);
    }
  },[food])

  function handleitem(e){
    let ide=e.target.getAttribute('data-id');
    let foodobj={
      id:ide,
      fullName:foodname[ide] ,
      isblur : false
    }
     
    let dummyfoodlist=[...foodlist];  // t+hree steps are trickey 38,39,40
    dummyfoodlist.push(foodobj);

    setfoodlist(dummyfoodlist);
    setfood("");
  }
  function handletextblur(ides){
    let newfoodlist=[...foodlist];
    newfoodlist.forEach((itemes)=>{
      if(itemes.id===ides)
      {
        itemes.isblur=!itemes.isblur;
      }
    })
     setfoodlist(newfoodlist);
  }
  function handledeletitem(ides){
  let newsfoodlist=[...foodlist];
    let filtedfoodlist= newsfoodlist.filter((item)=>{
    return ( item.id!=ides)
  })
  setfoodlist(filtedfoodlist);
  }
  return(
    <>
   <div className="flex flex-col  justify-center items-center">
    
      <h1 className="text-3xl mt-7 font-bold">My Shopping List</h1>
     <input type="text" value={food}  className="border outline-0 rounded-lg text-2xl px-4 py-3 w-90 mt-10"onChange={handleinput} placeholder="enter "/>
     {
      food.length>=2 ?
        (<div className="bg-blue-200  mt-3 w-90 text-2xl space-y-1.5 rounded-lg p-3 h-50 overflow-auto  " onClick={handleitem} >
      {
        foodname.map((item,index)=>{
             return  <div data-id={index} key={index} className=" pl-7 py-2  flex rounded-xl hover:bg-blue-500  items-start" >
              {item}
           </div> ;
        })
      }
     </div>):null
     }
     <div className=" mt-3">
      {
        foodlist.map((item,index)=>{
          return <div key={index} className="flex gap-3 justify-between  bg-green-300 w-100  rounded-2xl mt-3 hover:bg-green-400">
            <button className=" ml-2.5 px-3.5 mt-1 mb-1  rounded-full hover:bg-white font-bold " onClick={()=>handletextblur(item.id)}>✓</button>
            <h1 className={`p-2 text-2xl ${(item.isblur==false)? "":"line-through text-gray-500"}`}>{item.fullName}</h1>
              

            <button className=" mr-2.5 px-3.5 mt-1 mb-1  rounded-full hover:bg-white font-bold " onClick={()=>handledeletitem(item.id)}>X</button>

          </div>

           
        })
      }
     </div>
     
    </div>

   
    </>
  )
}
export default App

