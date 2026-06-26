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



#  Carts - Docs 

The **carts** endpoint offers a dataset of sample shopping cart data, including details like cart items, quantities, prices, and user IDs, useful for testing and prototyping e-commerce functionalities such as cart management and checkout processes. 

Get all carts
```
 
              fetch('https://dummyjson.com/carts')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "carts": [
                  {
                    "id": 1,
                    "products": [
                      {
                        "id": 144,
                        "title": "Cricket Helmet",
                        "price": 44.99,
                        "quantity": 4,
                        "total": 179.96,
                        "discountPercentage": 11.47,
                        "discountedTotal": 159.32,
                        "thumbnail": "https://cdn.dummyjson.com/products/images/sports-accessories/Cricket%20Helmet/thumbnail.png"
                      },
                      {...}
                      // more products
                    ],
                    "total": 4794.8,
                    "discountedTotal": 4288.95,
                    "userId": 142,
                    "totalProducts": 5,
                    "totalQuantity": 20
                  },
                  {...},
                  {...},
                  {...}
                  // 30 items
                ],
                "total": 50,
                "skip": 0,
                "limit": 30
              }
            

```

Get a single cart
```
 
              fetch('https://dummyjson.com/carts/1')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "products": [
                  {
                    "id": 144,
                    "title": "Cricket Helmet",
                    "price": 44.99,
                    "quantity": 4,
                    "total": 179.96,
                    "discountPercentage": 11.47,
                    "discountedTotal": 159.32,
                    "thumbnail": "https://cdn.dummyjson.com/products/images/sports-accessories/Cricket%20Helmet/thumbnail.png"
                  },
                  {...}
                  // more products
                ],
                "total": 4794.8,
                "discountedTotal": 4288.95,
                "userId": 142,
                "totalProducts": 5,
                "totalQuantity": 20
              }
            

```

Get carts by a user
```
 
              // getting carts by user with id 5
              fetch('https://dummyjson.com/carts/user/5')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "carts": [
                  {
                    "id": 19,
                    "products": [
                      {
                        "id": 144,
                        "title": "Cricket Helmet",
                        "price": 44.99,
                        "quantity": 4,
                        "total": 179.96,
                        "discountPercentage": 11.47,
                        "discountedTotal": 159.32,
                        "thumbnail": "https://cdn.dummyjson.com/products/images/sports-accessories/Cricket%20Helmet/thumbnail.png"
                      },
                      {...}
                      // more products
                    ],
                    "total": 2492,
                    "discountedTotal": 2140,
                    "userId": 5, // user id is 5
                    "totalProducts": 5,
                    "totalQuantity": 14
                  }
                ],
                "total": 1,
                "skip": 0,
                "limit": 1
              }
            

```

Add a new cart

Adding a new cart will not add it into the server.   
It will simulate a POST request and will return the new created cart with a new id 

You can provide a `userId` and array of products as objects, containing `productId` & `quantity` 
```
 
              fetch('https://dummyjson.com/carts/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  userId: 1,
                  products: [
                    {
                      id: 144,
                      quantity: 4,
                    },
                    {
                      id: 98,
                      quantity: 1,
                    },
                  ]
                })
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
                {
                  "id": 51,
                  "products": [ // products were added by id
                    {
                      "id": 98,
                      "title": "Rolex Submariner Watch",
                      "price": 13999.99,
                      "quantity": 4,
                      "total": 55999.96,
                      "discountPercentage": 0.82,
                      "discountedPrice": 55541,
                      "thumbnail": "https://cdn.dummyjson.com/products/images/mens-watches/Rolex%20Submariner%20Watch/thumbnail.png"
                    },
                    {
                      "id": 144,
                      "title": "Cricket Helmet",
                      "price": 44.99,
                      "quantity": 1,
                      "total": 44.99,
                      "discountPercentage": 10.75,
                      "discountedPrice": 40,
                      "thumbnail": "https://cdn.dummyjson.com/products/images/sports-accessories/Cricket%20Helmet/thumbnail.png"
                    }
                  ],
                  "total": 56044.95, // total was calculated with quantity
                  "discountedTotal": 55581,
                  "userId": 1, // user id is 1
                  "totalProducts": 2,
                  "totalQuantity": 5 // total quantity of items
              }
            

```

Update a cart

Updating a cart will not update it into the server.   
It will simulate a PUT/PATCH request and will return updated cart with modified data 

Pass `"merge: true"` to include old products when updating 

You can provide a `userId` and array of products as objects, containing `productId` & `quantity` 
```
 
              /* adding products in cart with id 1 */
              fetch('https://dummyjson.com/carts/1', {
                method: 'PUT', /* or PATCH */
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  merge: true, // this will include existing products in the cart
                  products: [
                    {
                      id: 1,
                      quantity: 1,
                    },
                  ]
                })
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "products": [
                  {
                    "id": 1,
                    "title": "Essence Mascara Lash Princess",
                    "price": 9.99,
                    "quantity": 1,
                    "total": 9.99,
                    "discountPercentage": 7.17,
                    "discountedPrice": 9,
                    "thumbnail": "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png"
                  }
                  {...}
                  // other old products
                ],
                "total": 103784.84, // total was updated
                "discountedTotal": 89695, // discounted total was updated
                "userId": 33,
                "totalProducts": 5, // total products were updated
                "totalQuantity": 16 // total quantity was updated
              }
            

```

Delete a cart

Deleting a cart will not delete it into the server.   
It will simulate a DELETE request and will return deleted cart with `isDeleted` & `deletedOn` keys 
```
 
              fetch('https://dummyjson.com/carts/1', {
                method: 'DELETE',
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "products": [
                  {
                    "id": 168,
                    "title": "Charger SXT RWD",
                    "price": 32999.99,
                    "quantity": 3,
                    "total": 98999.97,
                    "discountPercentage": 13.39,
                    "discountedTotal": 85743.87,
                    "thumbnail": "https://cdn.dummyjson.com/products/images/vehicle/Charger%20SXT%20RWD/thumbnail.png"
                  },
                  {...},
                  // more products
                ],
                "total": 103774.85,
                "discountedTotal": 89686.65,
                "userId": 33,
                "totalProducts": 4,
                "totalQuantity": 15,
                "isDeleted": true,
                "deletedOn": /* ISOTime */
              }
            

```

[ Buy me a coffee  ](https://buymeacoffee.com/muhammadovi)

[ ](https://github.com/Ovi/DummyJSON) [ ](https://x.com/DummyJSON) [ ](https://linkedin.com/company/DummyJSON)