import express from "express";
import {posts} from "./posts.js"
const app= express();
const port= process.env.PORT || 3000;

app.use(express.static('public'));

app.get("/",(req,res)=> {
    res.render('index.ejs')
})

app.get("/blogs",(req,res)=>{
    res.render("blog_page.ejs", {allPosts:posts})
})

app.get("/posts/:postId", (req, res)=>{
    
    const requestedId = req.params.postId;
    const foundPost= posts.find(p=> p.id === requestedId);

    if(foundPost){
        res.render("post_detail.ejs",{post:foundPost });
    }else{
        res.status(404).send("<h1>Post not found!</h1><a href='/blog'>Back to blog</a>");
    }
})

app.get("/why", (req, res)=> {
    res.render("why.ejs");
})

app.get("/contacts", (req, res)=> {
    res.render("contact.ejs");
})

app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
})