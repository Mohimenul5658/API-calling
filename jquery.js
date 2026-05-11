
console.log(window);

const makeRequest = async (url, method, data) => {
    const result = await $.ajax({
        url : url,
        method: method,
        data: data,
    })
    // console.log(result);
    return result;
}
const createData = () =>{
    makeRequest('https://jsonplaceholder.typicode.com/posts','POST', {
              title: 'foo',
              body: 'bar',
              userId: 1,
             })
    .then((res)=> console.log(res))
    .catch((err)=> console.log(err))
    
}
createData()
// const getData = () =>{
//     makeRequest('https://jsonplaceholder.typicode.com/posts/1','GET')
//     .then((res)=> console.log(res))
//     .catch((err)=> console.log(err))
    
// }
// getData()