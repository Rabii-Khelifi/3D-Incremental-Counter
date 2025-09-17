import { useState, useEffect, useRef } from 'react'
import { animationSetup } from '../../utils/animation-setup-utils'
import './counter.css' 

const Counter = () => {
  const backCounter = useRef(0) 
  const [firstCounter, setFirstCounter] = useState(0) 
  const [secondCounter, setSecondCounter] = useState(1) 

  useEffect(()=>{
    document.querySelector('.firstNumberSlice > span:nth-child(2)').setAttribute('firstcountnum', backCounter.current + 1) 
    document.querySelector('.secondNumberSlice > span:nth-child(2)').setAttribute('secondcountnum', backCounter.current + 2)  
  }, [])

  function clickHandler () { 
    if(backCounter.current + 1 > 9) {
      alert('The counter is mainly developed for practicing 3D animations and ends with 9.') 
      return; 
    } 

    animationSetup()

    setTimeout(()=>{

      if(backCounter.current + 1 > 9) {
        alert('The counter is mainly developed for practicing 3D animations and ends with 9.')
        return; 
      }

      backCounter.current = backCounter.current + 1
      setFirstCounter(backCounter.current)                                                                                        
      setSecondCounter(backCounter.current) 

      if(document.querySelector('.firstNumberSlice').dataset.clockwise === 'false') {
        document.querySelector('.firstNumberSlice > span:nth-child(2)').setAttribute('firstcountnum', backCounter.current )  
        document.querySelector('.secondNumberSlice > span:nth-child(2)').setAttribute('secondcountnum', backCounter.current +1)
      } 

    }, 250)   
  } 

  return (
    <>
    <div className='flippingNumberContainer'>
      <div className='numberWrapper'>
        <span className='firstNumberSlice' data-clockwise="true"> 
          <span>
            {firstCounter} 
          </span>
          <span>
          </span>
          
        </span>
        <span className='secondNumberSlice' data-clockwise="false"> 
          <span>
            {secondCounter}
          </span>
          <span></span>    
        </span> 
        <span className='backNumber'>{backCounter.current}</span>
        <span className='separator'></span> 
      </div> 
      <button type='button' onClick={clickHandler}>ADD</button> 


    </div>

    </>
  )
}

export default Counter 