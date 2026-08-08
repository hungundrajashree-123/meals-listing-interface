
import {useEffect,useState} from 'react'
  function App() {
    const [meals,setMeals]=useState([]);
    useEffect(()=>{
      fetch('https://api.freeapi.app/api/v1/public/meals')
      .then((res)=>res.json())
      .then((data)=>{
        setMeals(data.data.data)
      })
    },[])
  return (
    <div>
<h1>Meals Listing Interface</h1>
{meals.map((meal)=>(
  <div key={meal.idMeal}>
    <img src={meal.strMealThumb}width="200"/>
    <h3>{meal.strMeal}</h3>
    <p>Category:{meal.strCategory}</p>
    <p>Area:{meal.strArea}</p>
    </div>
))}
    </div>
  ) 
  
}
export default App;