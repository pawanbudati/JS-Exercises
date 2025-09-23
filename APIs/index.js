// API Basics

/**
 * GET      https://fake.jsonmockapi.com/users
 * POST     https://fake.jsonmockapi.com/users
 * PUT      https://fake.jsonmockapi.com/users 
 * DELETE   https://fake.jsonmockapi.com/users
 */

// GET      - No Body
// POST     - to create data - Body
// PUT      - to modify existing data
// DELETE   - to delete data - 


let user =  {
    "id":59,
    "firstName": "Hattie-modified",
    "lastName": "Flatley",
    "maidenName": "Will-modified",
    "age": 65,
    "gender": 0,
    "email": "Ulices.Schaden-modified@gmail.com",
    "phone": "(802) 252-8511",
    "username": "Fred91",
    "password": "MX2rPpT3dR",
    "ssn": "017-09-8921",
    "dateOfBirth": "1959-04-03",
    "address": {
      "street": "7659 Santino Plaza",
      "city": "Nelsonbury-modified",
      "state": "California",
      "country": "Lesotho",
      "zipcode": "92883-0457",
      "latitude": 62.6265,
      "longitude": -33.7126
    },
    "company": {
      "name": "Keebler, Crooks and Heller",
      "jobTitle": "International Applications Liaison"
    }
  }

let options = {
  method:"PUT",
  body: JSON.stringify(user),
  headers:{
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin':"*"
  }
}

let data = fetch('https://fake.jsonmockapi.com/users', options)

data.then(response => {console.log(response)})

