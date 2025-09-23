const fetchTodosData = () => {
  let reqObj = {
    method:"GET"
  }

  const url = "https://jsonplaceholder.typicode.com/todos"

  let response = fetch(url, reqObj);

  response.then(res => {
    res.json().then(
      data => console.log(data)
    )
  })
}

const getUsers = async () => {
  let url = 'https://jsonplaceholder.typicode.com/users'
  let response = await fetch(url);
  let jsonData = await response.json();
  console.log(jsonData)
}

getUsers()


