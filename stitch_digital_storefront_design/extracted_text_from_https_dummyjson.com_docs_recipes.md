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



#  Recipes - Docs 

The **recipes** endpoint offers a dataset of sample recipe data, including details like recipe names, ingredients, instructions, and images, useful for testing and prototyping cooking and food-related applications. 

Get all recipes

By default you will get 30 items, use Limit and skip to paginate through all items. 
```
 
              fetch('https://dummyjson.com/recipes')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "recipes": [
                  {
                    "id": 1,
                    "name": "Classic Margherita Pizza",
                    "ingredients": [
                      "Pizza dough",
                      "Tomato sauce",
                      "Fresh mozzarella cheese",
                      "Fresh basil leaves",
                      "Olive oil",
                      "Salt and pepper to taste"
                    ],
                    "instructions": [
                      "Preheat the oven to 475°F (245°C).",
                      "Roll out the pizza dough and spread tomato sauce evenly.",
                      "Top with slices of fresh mozzarella and fresh basil leaves.",
                      "Drizzle with olive oil and season with salt and pepper.",
                      "Bake in the preheated oven for 12-15 minutes or until the crust is golden brown.",
                      "Slice and serve hot."
                    ],
                    "prepTimeMinutes": 20,
                    "cookTimeMinutes": 15,
                    "servings": 4,
                    "difficulty": "Easy",
                    "cuisine": "Italian",
                    "caloriesPerServing": 300,
                    "tags": [
                      "Pizza",
                      "Italian"
                    ],
                    "userId": 45,
                    "image": "https://cdn.dummyjson.com/recipe-images/1.webp",
                    "rating": 4.6,
                    "reviewCount": 3,
                    "mealType": [
                      "Dinner"
                    ]
                  },
                  {...},
                  {...},
                  {...}
                  // 30 items
                ],
              
                "total": 100,
                "skip": 0,
                "limit": 30
              }
            

```

Get a single recipe
```
 
              fetch('https://dummyjson.com/recipes/1')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "name": "Classic Margherita Pizza",
                "ingredients": [
                  "Pizza dough",
                  "Tomato sauce",
                  "Fresh mozzarella cheese",
                  "Fresh basil leaves",
                  "Olive oil",
                  "Salt and pepper to taste"
                ],
                "instructions": [
                  "Preheat the oven to 475°F (245°C).",
                  "Roll out the pizza dough and spread tomato sauce evenly.",
                  "Top with slices of fresh mozzarella and fresh basil leaves.",
                  "Drizzle with olive oil and season with salt and pepper.",
                  "Bake in the preheated oven for 12-15 minutes or until the crust is golden brown.",
                  "Slice and serve hot."
                ],
                "prepTimeMinutes": 20,
                "cookTimeMinutes": 15,
                "servings": 4,
                "difficulty": "Easy",
                "cuisine": "Italian",
                "caloriesPerServing": 300,
                "tags": [
                  "Pizza",
                  "Italian"
                ],
                "userId": 45,
                "image": "https://cdn.dummyjson.com/recipe-images/1.webp",
                "rating": 4.6,
                "reviewCount": 3,
                "mealType": [
                  "Dinner"
                ]
              }
            

```

Search recipes
```
 
              fetch('https://dummyjson.com/recipes/search?q=Margherita')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "recipes": [
                  {
                    "id": 1,
                    "name": "Classic Margherita Pizza",
                    "ingredients": [
                      "Pizza dough",
                      "Tomato sauce",
                      "Fresh mozzarella cheese",
                      "Fresh basil leaves",
                      "Olive oil",
                      "Salt and pepper to taste"
                    ],
                    "instructions": [
                      "Preheat the oven to 475°F (245°C).",
                      "Roll out the pizza dough and spread tomato sauce evenly.",
                      "Top with slices of fresh mozzarella and fresh basil leaves.",
                      "Drizzle with olive oil and season with salt and pepper.",
                      "Bake in the preheated oven for 12-15 minutes or until the crust is golden brown.",
                      "Slice and serve hot."
                    ],
                    "prepTimeMinutes": 20,
                    "cookTimeMinutes": 15,
                    "servings": 4,
                    "difficulty": "Easy",
                    "cuisine": "Italian",
                    "caloriesPerServing": 300,
                    "tags": [
                      "Pizza",
                      "Italian"
                    ],
                    "userId": 45,
                    "image": "https://cdn.dummyjson.com/recipe-images/1.webp",
                    "rating": 4.6,
                    "reviewCount": 3,
                    "mealType": [
                      "Dinner"
                    ]
                  },
                  {...},
                  {...},
                  {...}
                  // 1 result
                ],
                "total": 1,
                "skip": 0,
                "limit": 1
              }
            

```

Limit and skip recipes

You can pass `limit` and `skip` params to limit and skip the results for pagination, and use `limit=0` to get all items. 

You can pass `select` as query params with comma-separated values to select specific data 
```
 
              fetch('https://dummyjson.com/recipes?limit=10&skip;=10&select;=name,image')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "recipes": [
                  {
                    "id": 11, // first 10 items are skipped
                    "name": "Chicken Biryani",
                    "image": "https://cdn.dummyjson.com/recipe-images/11.webp",
                  },
                  {...},
                  {...},
                  {...}
                  // 10 items
                ],
              
                "total": 50,
                "skip": 10,
                "limit": 10
              }
            

```

Sort recipes

You can pass `sortBy` and `order` params to sort the results, `sortBy` should be field name and `order` should be "asc" or "desc" 
```
 
              fetch('https://dummyjson.com/recipes?sortBy=nameℴ=asc')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "recipes": [
                  {
                    "id": 13,
                    "name": "Aloo Keema", // sorted by name in ascending order
                    "image": "https://cdn.dummyjson.com/recipe-images/13.webp",
                    "difficulty": "Medium",
                    "cuisine": "Pakistani"
                    /* rest recipe data */
                  },
                  {
                    "id": 8,
                    "name": "Beef and Broccoli Stir-Fry", // sorted by name in ascending order
                    "image": "https://cdn.dummyjson.com/recipe-images/13.webp",
                    "difficulty": "Medium",
                    "cuisine": "Asian"
                    /* rest recipe data */
                  },
                  {...}
                  // 30 items
                ],
                "total": 50,
                "skip": 0,
                "limit": 30
              }
            

```

Get all recipes tags
```
 
              fetch('https://dummyjson.com/recipes/tags')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              [
                "Pizza",
                "Italian",
                "Vegetarian",
                "Stir-fry",
                "Asian",
                "Cookies",
                "Dessert",
                "Baking",
                "Pasta",
                "Chicken",
                "Salsa",
                "Salad",
                "Quinoa",
                "Bruschetta",
                "Beef",
                "Caprese",
                "Shrimp",
                "Biryani",
                "Main course",
                "Indian",
                "Pakistani",
                "Karahi",
                "Keema",
                ...
                ...
                ...
              ]
            

```

Get recipes by a tag
```
 
              fetch('https://dummyjson.com/recipes/tag/Pakistani')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "recipes": [
                  {
                    "id": 11,
                    "name": "Chicken Biryani",
                    "tags": [
                      "Biryani",
                      "Chicken",
                      "Main course",
                      "Indian",
                      "Pakistani",
                      "Asian"
                    ],
                    ...
                    ...
                  }
                ],
                "total": 7,
                "skip": 0,
                "limit": 7
              }
            

```

Get recipes by a meal
```
 
              fetch('https://dummyjson.com/recipes/meal-type/snack')
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "recipes": [
                  {
                    "id": 3,
                    "name": "Chocolate Chip Cookies",
                    "mealType": [
                    "Snack",
                    "Dessert"
                    ]
                    ...
                    ...
                  },
                  {...},
                  {...},
                ],
                "total": 3,
                "skip": 0,
                "limit": 3
              }
            

```

Add Recipe

Adding a recipe will not add it into the server.   
It will simulate a POST request and will return a new created recipe with a new id 
```
 
              fetch('https://dummyjson.com/recipes/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  name: 'Tasty Pizza'
                  /* other recipe data */
                })
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 51,
                "name": "Tasty Pizza",
                {...}
              }
            

```

Update Recipe

Updating a recipe will not update it into the server.   
It will simulate a PUT/PATCH request and will return updated recipe with modified data 
```
 
              /* updating name of recipe with id 1 */
              fetch('https://dummyjson.com/recipes/1', {
                method: 'PUT', /* or PATCH */
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  name: 'Tasty Pizza'
                })
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                "name": "Tasty Pizza",
                {...}
              }
            

```

Delete Recipe

Deleting a recipe will not delete it into the server.   
It will simulate a DELETE request and will return deleted recipe with `isDeleted` & `deletedOn` keys 
```
 
              /* deleting recipe with id 1 */
              fetch('https://dummyjson.com/recipes/1', {
                method: 'DELETE'
              })
              .then(res => res.json())
              .then(console.log);
            

```

Show Output
```
 
              {
                "id": 1,
                {...}
                "isDeleted": true,
                "deletedOn": /* ISOTime */
              }
            

```

[ Buy me a coffee  ](https://buymeacoffee.com/muhammadovi)

[ ](https://github.com/Ovi/DummyJSON) [ ](https://x.com/DummyJSON) [ ](https://linkedin.com/company/DummyJSON)