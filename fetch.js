console.clear();

fetch('https://jsonplaceholder.typicode.com/posts/1',{
      method : 'PUT',
        headers: {
    'Content-type': 'application/json; charset=UTF-8',
     },
      body : JSON.stringify({
      title: 'puma',
      body: 'barma',
      userId: 1,
    }), 
   
})
.then((res) => {
    if(!res.ok){
        const msg = `Error: ${res.status}`

        throw new Error(msg)
    }
    return res.json();
})
.then((res)=> console.log(res))
.catch((err) => console.log(err))



const makeRequest = async(url, config)=>{
    const res = await fetch(url, config)
    if(!res.ok){
        const message = `Error: ${res.status}`
        throw new Error(message)
    }
    
    const data = await res.json()
    return data
}

const getData = ()=>{
    makeRequest('https://jsonplaceholder.typicode.com/posts')
    .then((res)=>{
        console.log(res);
    })
    .catch((err)=> console.log(err))
}
getData()