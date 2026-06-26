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



#  Products - Docs 

The **products** endpoint provides a comprehensive dataset of sample product information, including details like names, prices, descriptions, images, and categories, ideal for testing and prototyping e-commerce applications. 

Get all products

By default you will get 30 items, use Limit and skip to paginate through all items. 
```
 
              fetch('https://dummyjson.com/products')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "products": [
                  {
                    "id": 1,
                    "title": "Essence Mascara Lash Princess",
                    "description": "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
                    "category": "beauty",
                    "price": 9.99,
                    "discountPercentage": 7.17,
                    "rating": 4.94,
                    "stock": 5,
                    "tags": [
                      "beauty",
                      "mascara"
                    ],
                    "brand": "Essence",
                    "sku": "RCH45Q1A",
                    "weight": 2,
                    "dimensions": {
                      "width": 23.17,
                      "height": 14.43,
                      "depth": 28.01
                    },
                    "warrantyInformation": "1 month warranty",
                    "shippingInformation": "Ships in 1 month",
                    "availabilityStatus": "Low Stock",
                    "reviews": [
                      {
                        "rating": 2,
                        "comment": "Very unhappy with my purchase!",
                        "date": "2024-05-23T08:56:21.618Z",
                        "reviewerName": "John Doe",
                        "reviewerEmail": "john.doe@x.dummyjson.com"
                      },
                      {
                        "rating": 2,
                        "comment": "Not as described!",
                        "date": "2024-05-23T08:56:21.618Z",
                        "reviewerName": "Nolan Gonzalez",
                        "reviewerEmail": "nolan.gonzalez@x.dummyjson.com"
                      },
                      {
                        "rating": 5,
                        "comment": "Very satisfied!",
                        "date": "2024-05-23T08:56:21.618Z",
                        "reviewerName": "Scarlett Wright",
                        "reviewerEmail": "scarlett.wright@x.dummyjson.com"
                      }
                    ],
                    "returnPolicy": "30 days return policy",
                    "minimumOrderQuantity": 24,
                    "meta": {
                      "createdAt": "2024-05-23T08:56:21.618Z",
                      "updatedAt": "2024-05-23T08:56:21.618Z",
                      "barcode": "9164035109868",
                      "qrCode": "..."
                    },
                    "thumbnail": "...",
                    "images": ["...", "...", "..."]
                  },
                  {...},
                  {...},
                  {...}
                  // 30 items
                ],
                "total": 194,
                "skip": 0,
                "limit": 30
              }
            

```

Get a single product
```
 
              fetch('https://dummyjson.com/products/1')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "title": "Essence Mascara Lash Princess",
                "description": "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
                "category": "beauty",
                "price": 9.99,
                "discountPercentage": 7.17,
                "rating": 4.94,
                "stock": 5,
                "tags": [
                  "beauty",
                  "mascara"
                ],
                "brand": "Essence",
                "sku": "RCH45Q1A",
                "weight": 2,
                "dimensions": {
                  "width": 23.17,
                  "height": 14.43,
                  "depth": 28.01
                },
                "warrantyInformation": "1 month warranty",
                "shippingInformation": "Ships in 1 month",
                "availabilityStatus": "Low Stock",
                "reviews": [
                  {
                    "rating": 2,
                    "comment": "Very unhappy with my purchase!",
                    "date": "2024-05-23T08:56:21.618Z",
                    "reviewerName": "John Doe",
                    "reviewerEmail": "john.doe@x.dummyjson.com"
                  },
                  {
                    "rating": 2,
                    "comment": "Not as described!",
                    "date": "2024-05-23T08:56:21.618Z",
                    "reviewerName": "Nolan Gonzalez",
                    "reviewerEmail": "nolan.gonzalez@x.dummyjson.com"
                  },
                  {
                    "rating": 5,
                    "comment": "Very satisfied!",
                    "date": "2024-05-23T08:56:21.618Z",
                    "reviewerName": "Scarlett Wright",
                    "reviewerEmail": "scarlett.wright@x.dummyjson.com"
                  }
                ],
                "returnPolicy": "30 days return policy",
                "minimumOrderQuantity": 24,
                "meta": {
                  "createdAt": "2024-05-23T08:56:21.618Z",
                  "updatedAt": "2024-05-23T08:56:21.618Z",
                  "barcode": "9164035109868",
                  "qrCode": "..."
                },
                "thumbnail": "...",
                "images": ["...", "...", "..."]
              }
            

```

Search products
```
 
              fetch('https://dummyjson.com/products/search?q=phone')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "products": [
                  {
                    "id": 101,
                    "title": "Apple AirPods Max Silver",
                    "category": "mobile-accessories"
                    ...
                  },
                  {...},
                  {...},
                  {...}
                  // 23 results
                ],
                "total": 23,
                "skip": 0,
                "limit": 23
              }
            

```

Limit and skip products

You can pass `limit` and `skip` params to limit and skip the results for pagination, and use `limit=0` to get all items. 

You can pass `select` as query params with comma-separated values to select specific data 
```
 
              fetch('https://dummyjson.com/products?limit=10&skip;=10&select;=title,price')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "products": [
                  {
                    "id": 11, // first 10 items are skipped
                    "title": "Annibale Colombo Bed",
                    "price": 1899.99
                  },
                  {...},
                  {...},
                  {...}
                  // 10 items
                ],
                "total": 194,
                "skip": 10,
                "limit": 10
              }
            

```

Sort products

You can pass `sortBy` and `order` params to sort the results, `sortBy` should be field name and `order` should be "asc" or "desc" 
```
 
              fetch('https://dummyjson.com/products?sortBy=titleℴ=asc')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "products": [
                  {
                    "id": 167,
                    "title": "300 Touring", // sorted by title in ascending order
                    "price": 28999.99
                    /* rest product data */
                  },
                  {
                    "id": 99,
                    "title": "Amazon Echo Plus", // sorted by title in ascending order
                    "price": 99.99
                    /* rest product data */
                  },
                  {...}
                  // 30 items
                ],
                "total": 194,
                "skip": 0,
                "limit": 30
              }
            

```

Get all products categories
```
 
              fetch('https://dummyjson.com/products/categories')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              [
                {
                  "slug": "beauty",
                  "name": "Beauty",
                  "url": "https://dummyjson.com/products/category/beauty"
                },
                {
                  "slug": "fragrances",
                  "name": "Fragrances",
                  "url": "https://dummyjson.com/products/category/fragrances"
                },
                {
                  "slug": "furniture",
                  "name": "Furniture",
                  "url": "https://dummyjson.com/products/category/furniture"
                },
                {...},
                {...},
                {...}
                // more items
              ]
            

```

Get products category list
```
 
              fetch('https://dummyjson.com/products/category-list')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              [
                "beauty",
                "fragrances",
                "furniture",
                "groceries",
                "home-decoration",
                "kitchen-accessories",
                "laptops",
                "mens-shirts",
                "mens-shoes",
                "mens-watches",
                "mobile-accessories",
                "motorcycle",
                "skin-care",
                "smartphones",
                "sports-accessories",
                "sunglasses",
                "tablets",
                "tops",
                "vehicle",
                "womens-bags",
                "womens-dresses",
                "womens-jewellery",
                "womens-shoes",
                "womens-watches"
              ]
            

```

Get products by a category
```
 
              fetch('https://dummyjson.com/products/category/smartphones')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "products": [
                  {
                    "id": 122,
                    "title": "iPhone 6",
                    "category": "smartphones",
                    ...
                  },
                  {...}
                  // 16 items
                ],
                "total": 16,
                "skip": 0,
                "limit": 16
              }
            

```

Add a new product

Adding a new product will not add it into the server.   
It will simulate a POST request and will return the new created product with a new id 
```
 
              fetch('https://dummyjson.com/products/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  title: 'BMW Pencil',
                  /* other product data */
                })
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 195,
                "title": "BMW Pencil",
                /* other product data */
              }
            

```

Update a product

Updating a product will not update it into the server.   
It will simulate a PUT/PATCH request and will return updated product with modified data 
```
 
              /* updating title of product with id 1 */
              fetch('https://dummyjson.com/products/1', {
                method: 'PUT', /* or PATCH */
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  title: 'iPhone Galaxy +1'
                })
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "title": "iPhone Galaxy +1", // only title was updated
                /* other product data */
              }
            

```

Delete a product

Deleting a product will not delete it into the server.   
It will simulate a DELETE request and will return deleted product with `isDeleted` & `deletedOn` keys 
```
 
              fetch('https://dummyjson.com/products/1', {
                method: 'DELETE',
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "title": "Essence Mascara Lash Princess",
                /* other product data */
                "isDeleted": true,
                "deletedOn": /* ISOTime */
              }
            

```

[ Buy me a coffee  ](https://buymeacoffee.com/muhammadovi)

[ ](https://github.com/Ovi/DummyJSON) [ ](https://x.com/DummyJSON) [ ](https://linkedin.com/company/DummyJSON)