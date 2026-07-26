#devtinder apis

//authRouter
POST/signup
POST/login
POST/logout

//profile router
POST/profile/view
POST/profile/edit
POST/profile/password

//connectionRequestRouter
POST/requested/send/interested/:userid
POST/requested/send/ignored/:userid
POST/requested/review/accepted/:userid
POST/requested/review/rejected/:userid

//userRouter
GET/user/connections
GET/user/requests
GET/user/feed--gets you profile of other user
