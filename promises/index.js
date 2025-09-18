


const url = 'https://jsonplaceholder.typicode.com/posts'

let response = fetch(url)
// let response = Promise.reject("String...");

// response.then(processResult)



// function processResult(result){
//   let jsonResponse = result.json();
//   console.log(typeof jsonResponse)
//   jsonResponse.then(printJsonResponse);
// }


// function printJsonResponse(response){
//   console.log(response)
// }


// response.then(response => {
//   return new Promise.reject()
// })
// .then(data => console.log(data))
// .catch(err => console.log("Error from first catch"))
// .catch(err => console.log("Error from Second catch"))



// response.then(response => {
  //   response.json().then(data => console.log(data))
  //             .catch(err => console.log("Error..",err))
  // }).catch(error => console.log(error))
  



  // response.then(response => {
  //   // return Promise.reject("Rejecting...response.")
  //   return response.json()
  // })
  // .then(data => console.log(data))
  // .catch(err => console.log("Error from first catch"))
  // .catch(err => console.log("Error from Second catch"))
  // .finally(() => console.log("Finally executed..."))

  // let res = Promise.resolve("Resolvedddddd")