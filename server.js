const express = require ("express");
const app = express();
const port = process.env.PORT || 4000;              

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) => {
  res.send('About Page');
}   );  

const githubData = {
  "login": "jayesh2526",
  "id": 192867435,
  "node_id": "U_kgDOC37saw",
  "avatar_url": "https://avatars.githubusercontent.com/u/192867435?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/jayesh2526",
  "html_url": "https://github.com/jayesh2526",
  "followers_url": "https://api.github.com/users/jayesh2526/followers",
  "following_url": "https://api.github.com/users/jayesh2526/following{/other_user}",
  "gists_url": "https://api.github.com/users/jayesh2526/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/jayesh2526/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/jayesh2526/subscriptions",
  "organizations_url": "https://api.github.com/users/jayesh2526/orgs",
  "repos_url": "https://api.github.com/users/jayesh2526/repos",
  "events_url": "https://api.github.com/users/jayesh2526/events{/privacy}",
  "received_events_url": "https://api.github.com/users/jayesh2526/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 3,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2024-12-26T09:04:22Z",
  "updated_at": "2026-05-21T10:58:16Z"
}

app.get('/github', (req , res)=> {
  res.json(githubData);

})




app.listen(port, () => { 
  console.log(`Server is running on port ${port}`);
});