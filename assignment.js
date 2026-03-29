// readline
// fs

// const readline = require('readline');
// const fs = require('fs');
// try {
//
// }catch (err) { }

import readline from "readline";
import fs from "fs";

const blogPostsFile = "myBlogPosts.json";

const getPosts = () => {
    try {
        if (fs.existsSync(blogPostsFile)) {
            const fileContent = fs.readFileSync(blogPostsFile, "utf-8");
            return JSON.parse(fileContent || "[]");
        }
    } catch (error) {
        console.error("Failed to load blog posts:", error);
    }
    return [];
};

const savePosts = (posts) => {
    fs.writeFileSync(blogPostsFile, JSON.stringify(posts, null, 2), "utf-8");
};

let posts = getPosts();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const handleInput = (choice) => {
    switch (choice) {
        case "1":
            createPost();
            break;
        case "2":
            viewPosts();
            break;
        case "3":
            updatePost();
            break;
        case "4":
            deletePost();
            break;
        case "5":
            console.log("Shutting down the Blog Management System...");
            rl.close();
            break;
        default:
            console.log("Invalid selection. Please enter a valid option.");
            showMenu();
    }
};

const showMenu = () => {
    console.log(`
Welcome to the Blog Management System!
Please choose an option:
1. Create a new blog post
2. View blog posts
3. Edit blog posts
4. Delete blog posts
5. Exit

        `);
    rl.question(
        "Choose an option from the list above (1-5): ",
        (choice) => {
            handleInput(choice);
        },
    );
};

const createPost = () => {
    rl.question("Enter the title of your blog post: ", (title) => {
        rl.question("Enter the content of your blog post: ", (content) => {
            const timestamp = new Date().toLocaleString();
            posts.push({ title: title, content: content, createdAt: timestamp });
            savePosts(posts);
            console.log("Blog post created successfully.");
            showMenu();
        });
    });
};

const viewPosts = () => {
    posts = getPosts();
    console.log("\n--- My Blog Posts ---");
    if (posts.length === 0) {
        console.log(
            "\nNo blog posts found. Please create a new post to view it here.",
        );
    } else {
        posts.forEach(({ title, content, createdAt }, index) => {
            console.log(`\n[Post ${index + 1}]`);
            console.log(`Title: ${title}`);
            console.log(`Content: ${content}`);
            console.log(`Created At: ${createdAt}`);
        });
    }
    showMenu();
};

const updatePost = () => {
    if (posts.length === 0) {
        console.log(
            "\nNo blog posts found. Please create a new post before attempting an update.",
        );
        return showMenu();
    }

    rl.question(
        "Enter the ID (number) of the blog post you wish to edit: ",
        (id) => {
            const index = parseInt(id, 10) - 1;

            if (isNaN(index)) {
                console.log("\nInvalid input. Please provide a numeric value.");
                return updatePost();
            }

            if (index >= 0 && index < posts.length) {
                const targetPost = posts[index];
                console.log(`\nEditing Post [${index + 1}]:`);
                console.log(`Current Title: ${targetPost.title}`);
                console.log(`Current Content: ${targetPost.content}`);

                rl.question(
                    "Enter the new title (leave blank to retain current): ",
                    (newTitle) => {
                        rl.question(
                            "Enter the new content (leave blank to retain current): ",
                            (newContent) => {
                                posts[index] = {
                                    ...targetPost,
                                    title: newTitle || targetPost.title,
                                    content: newContent || targetPost.content,
                                };
                                savePosts(posts);
                                console.log("Blog post updated successfully.");
                                showMenu();
                            },
                        );
                    },
                );
            } else {
                console.log(
                    "\nBlog post not found. Please ensure the post ID is valid.",
                );
                showMenu();
            }
        },
    );
};

const deletePost = () => {
    if (posts.length === 0) {
        console.log(
            "\nNo blog posts found. Please create a new post before attempting deletion.",
        );
        return showMenu();
    }

    rl.question(
        "Enter the ID (number) of the blog post you wish to delete: ",
        (id) => {
            const index = parseInt(id, 10) - 1;

            if (isNaN(index)) {
                console.log("\nInvalid input. Please provide a numeric value.");
                return deletePost();
            }

            if (index >= 0 && index < posts.length) {
                posts.splice(index, 1);
                savePosts(posts);
                console.log("Blog post deleted successfully.");
            } else {
                console.log(
                    "\nBlog post not found. Please ensure the post ID is valid.",
                );
            }
            showMenu();
        },
    );
};

showMenu();