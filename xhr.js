console.clear();
// event - onload() onabort() onerror() onload()  onloadend() onloadstart() onprogress() onreadystatechange() ontimeout()
// property - response responseText responseType responseURL responseXML status
// function - open() send() setRequestHeader()

const makeRequest = (method, url, data) =>{
    const xhr = new XMLHttpRequest();
    xhr.open(method, url);
    
    xhr.setRequestHeader('Content-type', 'application/json; charset=UTF-8');

    xhr.onload = ()=>{
        console.log(JSON.parse(xhr.response));
    }
    xhr.send(data )
}

const getData = ()=>{
    makeRequest("GET",'https://jsonplaceholder.typicode.com/posts')
}
getData();

const postData = ()=>{
    makeRequest('POST','https://jsonplaceholder.typicode.com/posts', JSON.stringify({
        title: 'fooo',
        body: 'bar',
        userID: 1
    }))
}
postData();

const updateData = ()=>{
    makeRequest('PUT','https://jsonplaceholder.typicode.com/posts/2', JSON.stringify({
        id: 2,
        title: 'fooo',
        body: 'bar',
        userID: 1
    }))
}
updateData();

const updateSingleData = ()=>{
    makeRequest('PATCH','https://jsonplaceholder.typicode.com/posts/1', JSON.stringify({
        title: 'this is patch method'
    }))
}
updateSingleData();

const deleteData = ()=>{
    makeRequest('DELETE','https://jsonplaceholder.typicode.com/posts/2')
}
deleteData();