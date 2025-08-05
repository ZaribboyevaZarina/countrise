let text =document.getElementById('ul')
let lod =document.getElementById('lod')
let inp=document.getElementById('inp')
let btn=document.getElementById('btn')
let request = new XMLHttpRequest()


request.addEventListener('readystatechange',()=>{

    if(request.readyState==4){
        let getData =JSON.parse(request.responseText)
        console.log(getData);
        lod.classList.add('hidden')
        
    
        getData.forEach((item, index)=>{


            text.innerHTML+=`
            <li class='text'> 
            <img src=${item.flags.png} />
            <h2> ${item.name.common}  </h2>
            </li>`
       



        })
    }
   else if(request.readyState ==1){
    lod.classList.remove('hidden')
   }
inp.addEventListener('input',()=>{
    let text=document.querySelectorAll('.text')
    let val =inp.value.toLowerCase()
    
    text.forEach((item)=>{
        if(item.lastElementChild.textContent.toLowerCase().includes(val)){
            item.classList.remove('hidden')

        }else{
            item.classList.add('hidden')
        }
    })
})


})

request.open('GET','https://restcountries.com/v3.1/all?fields=name,flags')
request.send()