[Get Free Temporary & Disposable Emails. dummyinbox.com](https://dummyinbox.com?utm_source=dummyjson)

[DummyJSON](/)

  * [Home](/)
  * [Docs](/docs)
  * [Tools](/tools)
  * [ GitHub ](https://github.com/Ovi/DummyJSON)



  * [ Intro ](/docs)
    * [ Test ](/docs/#intro-test)
    * [ Limiting Resources ](/docs/#intro-limit)
    * [ Delay Responses ](/docs/#intro-delay)
    * [ Resources as Auth User ](/docs/#intro-auth)
    * [ IP Address ](/docs/#intro-ip)
  * [ Tools ](/docs/tools)
    * [ 2FA TOTP ](/docs/tools#tools-2fa-get)
    * [ Custom Response ](/docs/tools#tools-custom-generate)
  * [ Dynamic Image ](/docs/image)
    * [ Generate square image ](/docs/image/#image-square)
    * [ Custom width / height ](/docs/image/#image-custom-size)
    * [ Custom text ](/docs/image/#image-custom-text)
    * [ Custom Custom Background and Text Color ](/docs/image/#image-custom-color)
    * [ Different file formats ](/docs/image/#image-format)
    * [ Custom font family ](/docs/image/#image-font-family)
    * [ Custom font size ](/docs/image/#image-font-size)
    * [ Create identicon ](/docs/image/#image-identicon)
  * [ Auth ](/docs/auth)
    * [ Login and get tokens ](/docs/auth/#auth-login)
    * [ Get auth user ](/docs/auth/#auth-me)
    * [ Refresh tokens ](/docs/auth/#auth-refresh)
  * [ Products ](/docs/products)
    * [ Get all products ](/docs/products/#products-all)
    * [ Get a single product ](/docs/products/#products-single)
    * [ Search products ](/docs/products/#products-search)
    * [ Limit & Skip products ](/docs/products/#products-limit_skip)
    * [ Sort products ](/docs/products/#products-sort)
    * [ Get all products categories ](/docs/products/#products-categories)
    * [ Get products category list ](/docs/products/#products-category_list)
    * [ Get products by category ](/docs/products/#products-category)
    * [ Add a product ](/docs/products/#products-add)
    * [ Update a product ](/docs/products/#products-update)
    * [ Delete a product ](/docs/products/#products-delete)
  * [ Carts ](/docs/carts)
    * [ Get all carts ](/docs/carts/#carts-all)
    * [ Get a single cart ](/docs/carts/#carts-single)
    * [ Get carts by user ](/docs/carts/#carts-user)
    * [ Add a cart ](/docs/carts/#carts-add)
    * [ Update a cart ](/docs/carts/#carts-update)
    * [ Delete a cart ](/docs/carts/#carts-delete)
  * [ Recipes ](/docs/recipes)
    * [ Get all recipes ](/docs/recipes/#recipes-all)
    * [ Get a single recipe ](/docs/recipes/#recipes-single)
    * [ Search recipes ](/docs/recipes/#recipes-search)
    * [ Limit & Skip recipes ](/docs/recipes/#recipes-limit_skip)
    * [ Sort recipes ](/docs/recipes/#recipes-sort)
    * [ Get all recipes tags ](/docs/recipes/#recipes-tags)
    * [ Get recipes by tag ](/docs/recipes/#recipes-tag)
    * [ Get recipes by meal ](/docs/recipes/#recipes-meal)
    * [ Add a recipe ](/docs/recipes/#recipes-add)
    * [ Update a recipes ](/docs/recipes/#recipes-update)
    * [ Delete a recipe ](/docs/recipes/#recipes-delete)
  * [ Users ](/docs/users)
    * [ Get all users ](/docs/users/#users-all)
    * [ Login user ](/docs/users/#users-login)
    * [ Get auth user ](/docs/users/#users-me)
    * [ Get a single user ](/docs/users/#users-single)
    * [ Search users ](/docs/users/#users-search)
    * [ Filter users ](/docs/users/#users-filter)
    * [ Limit & Skip users ](/docs/users/#users-limit_skip)
    * [ Sort users ](/docs/users/#users-sort)
    * [ Get all posts tags ](/docs/posts/#posts-tags)
    * [ Get posts tag list ](/docs/posts/#posts-tag_list)
    * [ Get posts by tag ](/docs/posts/#posts-tag)
    * [ Get user's carts ](/docs/users/#users-carts)
    * [ Get user's posts ](/docs/users/#users-posts)
    * [ Get user's todos ](/docs/users/#users-todos)
    * [ Add a user ](/docs/users/#users-add)
    * [ Update a user ](/docs/users/#users-update)
    * [ Delete a user ](/docs/users/#users-delete)
  * [ Posts ](/docs/posts)
    * [ Get all posts ](/docs/posts/#posts-all)
    * [ Get a single post ](/docs/posts/#posts-single)
    * [ Search posts ](/docs/posts/#posts-search)
    * [ Limit & Skip posts ](/docs/posts/#posts-limit_skip)
    * [ Sort posts ](/docs/posts/#posts-sort)
    * [ Get post by user id ](/docs/posts/#posts-user)
    * [ Get post's comments ](/docs/posts/#posts-comments)
    * [ Add a post ](/docs/posts/#posts-add)
    * [ Update a post ](/docs/posts/#posts-update)
    * [ Delete a post ](/docs/posts/#posts-delete)
  * [ Comments ](/docs/comments)
    * [ Get all comments ](/docs/comments/#comments-all)
    * [ Get a single comment ](/docs/comments/#comments-single)
    * [ Limit & Skip comments ](/docs/comments/#comments-limit_skip)
    * [ Get comment by post id ](/docs/comments/#comments-post)
    * [ Add a comment ](/docs/comments/#comments-add)
    * [ Update a comment ](/docs/comments/#comments-update)
    * [ Delete a comment ](/docs/comments/#comments-delete)
  * [ Todos ](/docs/todos)
    * [ Get all todos ](/docs/todos/#todos-all)
    * [ Get a single todo ](/docs/todos/#todos-single)
    * [ Get a random todo ](/docs/todos/#todos-random)
    * [ Limit & Skip todos ](/docs/todos/#todos-limit_skip)
    * [ Add a todo ](/docs/todos/#todos-add)
    * [ Update a todo ](/docs/todos/#todos-update)
    * [ Delete a todo ](/docs/todos/#todos-delete)
  * [ Quotes ](/docs/quotes)
    * [ Get all quotes ](/docs/quotes/#quotes-all)
    * [ Get a single quote ](/docs/quotes/#quotes-single)
    * [ Get a random quote ](/docs/quotes/#quotes-random)
    * [ Limit & Skip quotes ](/docs/quotes/#quotes-limit_skip)
  * [ Mock HTTP ](/docs/http)
    * [ Mock HTTP Response ](/docs/http/#http-mock)
    * [ Custom HTTP Response ](/docs/http/#http-custom)



#  Users - Docs 

The **users** endpoint provides a versatile dataset of sample user information and related data like carts, posts, and todos, making it ideal for testing and prototyping user management functionalities in web applications. 

Get all users

By default you will get 30 items, use Limit and skip to paginate through all items. 
```
 
              fetch('https://dummyjson.com/users')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "users": [
                  {
                    "id": 1,
                    "firstName": "Emily",
                    "lastName": "Johnson",
                    "maidenName": "Smith",
                    "age": 28,
                    "gender": "female",
                    "email": "emily.johnson@x.dummyjson.com",
                    "phone": "+81 965-431-3024",
                    "username": "emilys",
                    "password": "emilyspass",
                    "birthDate": "1996-5-30",
                    "image": "...",
                    "bloodGroup": "O-",
                    "height": 193.24,
                    "weight": 63.16,
                    "eyeColor": "Green",
                    "hair": {
                      "color": "Brown",
                      "type": "Curly"
                    },
                    "ip": "42.48.100.32",
                    "address": {
                      "address": "626 Main Street",
                      "city": "Phoenix",
                      "state": "Mississippi",
                      "stateCode": "MS",
                      "postalCode": "29112",
                      "coordinates": {
                        "lat": -77.16213,
                        "lng": -92.084824
                      },
                      "country": "United States"
                    },
                    "macAddress": "47:fa:41:18:ec:eb",
                    "university": "University of Wisconsin--Madison",
                    "bank": {
                      "cardExpire": "03/26",
                      "cardNumber": "9289760655481815",
                      "cardType": "Elo",
                      "currency": "CNY",
                      "iban": "YPUXISOBI7TTHPK2BR3HAIXL"
                    },
                    "company": {
                      "department": "Engineering",
                      "name": "Dooley, Kozey and Cronin",
                      "title": "Sales Manager",
                      "address": {
                        "address": "263 Tenth Street",
                        "city": "San Francisco",
                        "state": "Wisconsin",
                        "stateCode": "WI",
                        "postalCode": "37657",
                        "coordinates": {
                          "lat": 71.814525,
                          "lng": -161.150263
                        },
                        "country": "United States"
                      }
                    },
                    "ein": "977-175",
                    "ssn": "900-590-289",
                    "userAgent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.93 Safari/537.36",
                    "crypto": {
                      "coin": "Bitcoin",
                      "wallet": "0xb9fc2fe63b2a6c003f1c324c3bfa53259162181a",
                      "network": "Ethereum (ERC20)"
                    },
                    "role": "admin" // or "moderator", or "user"
                  },
                  {...},
                  {...}
                  // 30 items
                ],
                "total": 208,
                "skip": 0,
                "limit": 30
              }
            

```

Login user and get tokens

You can use any user's credentials from [dummyjson.com/users](/users). Tokens are returned in the response and set as cookies. 
```
 
              fetch('https://dummyjson.com/user/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  
                  username: 'emilys',
                  password: 'emilyspass',
                  expiresInMins: 30, // optional, defaults to 60
                }),
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "username": "emilys",
                "email": "emily.johnson@x.dummyjson.com",
                "firstName": "Emily",
                "lastName": "Johnson",
                "gender": "female",
                "image": "https://dummyjson.com/icon/emilys/128",
                "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", // JWT accessToken (for backward compatibility) in response and cookies
                "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." // refreshToken in response and cookies
              }
            

```

Get current authenticated user

You can either pass the access token via the Authorization header (JWT) or use cookies for automatic handling.
```
 
              /* providing access token in bearer */
              fetch('https://dummyjson.com/user/me', {
                method: 'GET',
                headers: {
                  'Authorization': 'Bearer /* YOUR_ACCESS_TOKEN_HERE */', // Pass JWT via Authorization header
                },
                credentials: 'include' // Include cookies (e.g., accessToken) in the request
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "firstName": "Emily",
                "lastName": "Johnson",
                "maidenName": "Smith",
                "age": 28,
                "gender": "female",
                "email": "emily.johnson@x.dummyjson.com",
                "image": "...",
                /* rest user data */
              }
            

```

Get a single user
```
 
              fetch('https://dummyjson.com/users/1')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "firstName": "Emily",
                "lastName": "Johnson",
                "maidenName": "Smith",
                "age": 28,
                "gender": "female",
                "email": "emily.johnson@x.dummyjson.com",
                "phone": "+81 965-431-3024",
                "username": "emilys",
                "password": "emilyspass",
                "birthDate": "1996-5-30",
                "image": "...",
                "bloodGroup": "O-",
                "height": 193.24,
                "weight": 63.16,
                "eyeColor": "Green",
                "hair": {
                  "color": "Brown",
                  "type": "Curly"
                },
                "ip": "42.48.100.32",
                "address": {
                  "address": "626 Main Street",
                  "city": "Phoenix",
                  "state": "Mississippi",
                  "stateCode": "MS",
                  "postalCode": "29112",
                  "coordinates": {
                    "lat": -77.16213,
                    "lng": -92.084824
                  },
                  "country": "United States"
                },
                "macAddress": "47:fa:41:18:ec:eb",
                "university": "University of Wisconsin--Madison",
                "bank": {
                  "cardExpire": "03/26",
                  "cardNumber": "9289760655481815",
                  "cardType": "Elo",
                  "currency": "CNY",
                  "iban": "YPUXISOBI7TTHPK2BR3HAIXL"
                },
                "company": {
                  "department": "Engineering",
                  "name": "Dooley, Kozey and Cronin",
                  "title": "Sales Manager",
                  "address": {
                    "address": "263 Tenth Street",
                    "city": "San Francisco",
                    "state": "Wisconsin",
                    "stateCode": "WI",
                    "postalCode": "37657",
                    "coordinates": {
                      "lat": 71.814525,
                      "lng": -161.150263
                    },
                    "country": "United States"
                  }
                },
                "ein": "977-175",
                "ssn": "900-590-289",
                "userAgent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.93 Safari/537.36",
                "crypto": {
                  "coin": "Bitcoin",
                  "wallet": "0xb9fc2fe63b2a6c003f1c324c3bfa53259162181a",
                  "network": "Ethereum (ERC20)"
                },
                "role": "admin" // or "moderator", or "user"
              }
            

```

Search users
```
 
              fetch('https://dummyjson.com/users/search?q=John')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "users": [
                  {
                    "id": 50,
                    "firstName": "Emily",
                    "lastName": "Johnson", // name matched the search query
                    /* rest user data */
                  },
                  {...},
                  {...}
                  // 3 items
                ],
                "total": 3,
                "skip": 0,
                "limit": 3
              }
            

```

Filter users

You can pass key (nested keys with `.`) and value as params to filter users. (key and value are case-sensitive) 

`limit`, `skip` and `select` works too. 
```
 
              fetch('https://dummyjson.com/users/filter?key=hair.color&value;=Brown')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "users": [
                  {
                    "firstName": "Emily",
                    "hair": {
                      "color": "Brown", // filter matched hair color
                      type: "Curly"
                    },
                    "id": 1,
                    "lastName": "Johnson"
                    /* rest user data */
                  },
                  {...},
                  {...}
                  // 23 items
                ],
                "total": 23,
                "skip": 0,
                "limit": 23
              }
            

```

Limit and skip users

You can pass `limit` and `skip` params to limit and skip the results for pagination, and use `limit=0` to get all items. 

You can pass `select` as query params with comma-separated values to select specific data 
```
 
              fetch('https://dummyjson.com/users?limit=5&skip;=10&select;=firstName,age')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "users": [
                  {
                    "id": 11, // 10 items were skipped
                    "firstName": "Liam",
                    "age": 29
                  },
                  {
                    "id": 12,
                    "firstName": "Mia",
                    "age": 24
                  },
                  {
                    "id": 13,
                    "firstName": "Noah",
                    "age": 40
                  },
                  {
                    "id": 14,
                    "firstName": "Charlotte",
                    "age": 36
                  },
                  {
                    "id": 15,
                    "firstName": "William",
                    "age": 32
                  }
                ],
                "total": 208,
                "skip": 10, // 10 items were skipped
                "limit": 5 // limit was applied
              }
            

```

Sort and order users

You can pass `sortBy` and `order` params to sort the results, `sortBy` should be field name and `order` should be "asc" or "desc" 
```
 
              fetch('https://dummyjson.com/users?sortBy=firstNameℴ=asc')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "users": [
                  {
                    "id": 84,
                    "firstName": "Aaliyah", // sorted by firstName in ascending order
                    "lastName": "Hanson",
                    "maidenName": ""
                    /* rest user data */
                  },
                  {
                    "id": 176,
                    "firstName": "Aaliyah", // sorted by firstName in ascending order
                    "lastName": "Martinez",
                    "maidenName": "Adams"
                    /* rest user data */
                  },
                  {...}
                  // 30 items
                ],
                "total": 208,
                "skip": 0,
                "limit": 30
              }
            

```

Get user's carts by user id
```
 
              /* getting carts of user with id 6 */
              fetch('https://dummyjson.com/users/6/carts')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "carts": [
                  {
                    "id": 24,
                    "products": [
                      {
                        "id": 108,
                        "title": "iPhone 12 Silicone Case with MagSafe Plum",
                        "price": 29.99,
                        "quantity": 5,
                        "total": 149.95,
                        "discountPercentage": 14.68,
                        "discountedTotal": 127.94,
                        "thumbnail": "..."
                      },
                      {...},
                      {...}
                    ],
                    "total": 1749.9,
                    "discountedTotal": 1594.33,
                    "userId": 6, // user id is 6
                    "totalProducts": 3,
                    "totalQuantity": 10
                  }
                ],
                "total": 1,
                "skip": 0,
                "limit": 1
              }
            

```

Get user's posts by user id
```
 
              /* getting posts of user with id 5 */
              fetch('https://dummyjson.com/users/5/posts')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "posts": [
                  {
                    "id": 61,
                    "title": "I'm going to hire professional help tomorrow.",
                    "body": "I'm going to hire professional help tomorrow. /*... more data */  ",
                    "userId": 5, // user id is 5
                    "tags": [
                    "fiction"
                      "classic"
                      "american"
                    ],
                    "reactions": {
                      "likes": 1127,
                      "dislikes": 40
                    }
                  },
                  {...}
                ],
                "total": 2,
                "skip": 0,
                "limit": 2
              }
            

```

Get user's todos by user id
```
 
              /* getting todos of user with id 5 */
              fetch('https://dummyjson.com/users/5/todos')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "todos": [
                  {
                    "id": 19,
                    "todo": "Create a compost pile",
                    "completed": true,
                    "userId": 5 // user id is 5
                  },
                  {
                    "id": 85,
                    "todo": "Make a budget",
                    "completed": true,
                    "userId": 5
                  },
                  {
                    "id": 103,
                    "todo": "Go to a local thrift shop",
                    "completed": true,
                    "userId": 5
                  }
                ],
                "total": 3,
                "skip": 0,
                "limit": 3
              }
            

```

Add a new user

Adding a new user will not add it into the server.   
It will simulate a POST request and will return the new created user with a new id 
```
 
              fetch('https://dummyjson.com/users/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  firstName: 'Muhammad',
                  lastName: 'Ovi',
                  age: 250,
                  /* other user data */
                })
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 209,
                "firstName": "Muhammad",
                "lastName": "Ovi",
                "age": 250,
                /* rest user data */
              }
            

```

Update a user

Updating a user will not update it into the server.   
It will simulate a PUT/PATCH request and will return updated user with modified data 
```
 
              /* updating lastName of user with id 2 */
              fetch('https://dummyjson.com/users/2', {
                method: 'PUT', /* or PATCH */
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  lastName: 'Owais'
                })
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": "2",
                "firstName": "Michael",
                "lastName": "Owais", // only lastName is updated
                "gender": "male",
                /* other user data */
              }
            

```

Delete a user

Deleting a user will not delete it into the server.   
It will simulate a DELETE request and will return deleted user with `isDeleted` & `deletedOn` keys 
```
 
              fetch('https://dummyjson.com/users/1', {
                method: 'DELETE',
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "firstName": "Emily",
                "lastName": "Johnson",
                "maidenName": "Smith",
                "age": 28,
                "gender": "female",
              
                /* other user data */
              
                "isDeleted": true,
                "deletedOn": /* ISOTime */
              }
            

```

[ Buy me a coffee  ](https://buymeacoffee.com/muhammadovi)

[ ](https://github.com/Ovi/DummyJSON) [ ](https://x.com/DummyJSON) [ ](https://linkedin.com/company/DummyJSON)