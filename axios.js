console.clear();

// axios
// .put("https://jsonplaceholder.typicode.com/posts/1", {
//       method: 'PUT',
//   body: JSON.stringify({
//     id: 0.1,
//     title: 'rahat',
//     body: 'ban',
//     userId: 1,
//   }),
// })
// .then((res)=> console.log(res.data))
// .catch((err) => console.log(err));

const makeRequest = async(config) =>{
    return await axios(config)
};
const deleteData=()=>{
    makeRequest({
        url:"https://jsonplaceholder.typicode.com/posts/1",
        method:"DELETE"
    })
    .then((res)=> console.log(res))
    .catch((err) => console.log(err))
};
deleteData();

// const updateData=()=>{
//     makeRequest({
//         url:"https://jsonplaceholder.typicode.com/posts/1",
//         method:"PUT",
//         data: JSON.stringify({
//            id: 1,
//            title: 'its rahat',
//            body: 'bangladesh',
//            userId: 1,
//         }),
//     })
//     .then((res)=> console.log(res))
//     .catch((err) => console.log(err))
// };
// updateData();

// const createData=()=>{
//     makeRequest({
//         url:"https://jsonplaceholder.typicode.com/posts",
//         method:"POST",
//         data: JSON.stringify({
//            id: 1,
//            title: 'foo',
//            body: 'bar',
//            userId: 1,
//         }),
//     })
//     .then((res)=> console.log(res))
//     .catch((err) => console.log(err))
// };
// createData();

// const getData=()=>{
//     makeRequest("https://jsonplaceholder.typicode.com/posts")
//     .then((res)=> console.log(res))
//     .catch((err) => console.log(err))
// };
// getData();
