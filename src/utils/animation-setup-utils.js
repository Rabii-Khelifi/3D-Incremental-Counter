export function animationSetup () {
    if(document.querySelector('.firstNumberSlice').dataset.clockwise === 'true') {
      if(document.querySelector('.secondNumberSlice').dataset.clockwise === 'false') {

        document.querySelector('.secondNumberSlice').style.visibility = 'hidden'  
        document.querySelector('.secondNumberSlice > span:nth-child(2)').classList.remove('rotationNumber') 
        document.querySelector('.secondNumberSlice > span:nth-child(1)').classList.remove('rotationNumber') 
      }

      document.querySelector('.firstNumberSlice').style.visibility = 'visible'   

      document.querySelector('.firstNumberSlice > span:nth-child(2)').classList.add('rotationNumber')
      document.querySelector('.firstNumberSlice > span:nth-child(1)').classList.add('rotationNumber')

      document.querySelector('.firstNumberSlice').setAttribute('data-clockwise', 'false')
      document.querySelector('.secondNumberSlice').setAttribute('data-clockwise', 'true') 

    } else if(document.querySelector('.secondNumberSlice').dataset.clockwise === 'true') {
      if(document.querySelector('.firstNumberSlice').dataset.clockwise === 'false') {

        document.querySelector('.firstNumberSlice').style.visibility = 'hidden'  
        document.querySelector('.firstNumberSlice > span:nth-child(2)').classList.remove('rotationNumber') 
        document.querySelector('.firstNumberSlice > span:nth-child(1)').classList.remove('rotationNumber') 
      }

      document.querySelector('.secondNumberSlice').style.visibility = 'visible'    


      document.querySelector('.secondNumberSlice > span:nth-child(2)').classList.add('rotationNumber')  
      document.querySelector('.secondNumberSlice > span:nth-child(1)').classList.add('rotationNumber') 

      document.querySelector('.firstNumberSlice').setAttribute('data-clockwise', 'true') 
      document.querySelector('.secondNumberSlice').setAttribute('data-clockwise', 'false')   
    }
}
