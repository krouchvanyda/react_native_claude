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



#  Auth - Docs 

The **auth** endpoint provides details about the user authentication and authorization and refresh tokens. 

Login user and get tokens

You can use any user's credentials from [dummyjson.com/users](/users). Tokens are returned in the response and set as cookies. 
```
 
              fetch('https://dummyjson.com/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  
                  username: 'emilys',
                  password: 'emilyspass',
                  expiresInMins: 30, // optional, defaults to 60
                }),
                credentials: 'include' // Include cookies (e.g., accessToken) in the request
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

Get current auth user
```
 
              /* providing accessToken in bearer */
              fetch('https://dummyjson.com/auth/me', {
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
                "username": "emilys",
                "email": "emily.johnson@x.dummyjson.com",
                "firstName": "Emily",
                "lastName": "Johnson",
                "gender": "female",
                "image": "https://dummyjson.com/icon/emilys/128"
                ... // other user fields
              }
            

```

Refresh auth session

Extend the session and create a new access token without username and password. Tokens can also be passed using cookies.
```
 
              fetch('https://dummyjson.com/auth/refresh', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  refreshToken: '/* YOUR_REFRESH_TOKEN_HERE */', // Optional, if not provided, the server will use the cookie
                  expiresInMins: 30, // optional (FOR ACCESS TOKEN), defaults to 60 
                }),
                credentials: 'include' // Include cookies (e.g., accessToken) in the request
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", // new accessToken (returned in both response and cookies)
                "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." // new refreshToken (returned in both response and cookies)
              }
            

```

[ Buy me a coffee  ](https://buymeacoffee.com/muhammadovi)

[ ](https://github.com/Ovi/DummyJSON) [ ](https://x.com/DummyJSON) [ ](https://linkedin.com/company/DummyJSON)