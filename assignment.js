// readline
// fs

// const readline = require('readline');
// const fs = require('fs');
// try {
//
// }catch (err) { }

import readline from "readline";
import fs from "fs";

const DATA_FILE_PATH = "myBlogPosts.json";

const loadBlogPosts = () => {
    try {
        if (fs.existsSync(DATA_FILE_PATH)) {
            const fileContent = fs.readFileSync(DATA_FILE_PATH, "utf-8");
            return JSON.parse(fileContent || "[]");
        }
    } catch (error) {
        console.error("Failed to load blog posts:", error);
    }
    return [];
};

const saveBlogPosts = (postsData) => {
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(postsData, null, 2), "utf-8");
};

let cachedBlogPosts = loadBlogPosts();

const cliInterface = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const processCommand = (userInput) => {
    switch (userInput) {
        case "1":
            handleCreatePost();
            break;
        case "2":
            handleViewPosts();
            break;
        case "3":
            handleUpdatePost();
            break;
        case "4":
            handleDeletePost();
            break;
        case "5":
            console.log("Shutting down the Blog Management System...");
            cliInterface.close();
            break;
        default:
            console.log("Invalid selection. Please enter a valid option.");
            renderMainMenu();
    }
};

const renderMainMenu = () => {
    console.log(`
Welcome to the Blog Management System!
Please choose an option:
1. Create a new blog post
2. View blog posts
3. Edit blog posts
4. Delete blog posts
5. Exit

        `);
    cliInterface.question(
        "Choose an option from the list above (1-5): ",
        (userInput) => {
            processCommand(userInput);
        },
    );
};

const handleCreatePost = () => {
    cliInterface.question("Enter the title of your blog post: ", (postTitle) => {
        cliInterface.question("Enter the content of your blog post: ", (postContent) => {
            const timestamp = new Date().toLocaleString();
            cachedBlogPosts.push({ title: postTitle, content: postContent, createdAt: timestamp });
            saveBlogPosts(cachedBlogPosts);
            console.log("Blog post created successfully.");
            renderMainMenu();
        });
    });
};

const handleViewPosts = () => {
    cachedBlogPosts = loadBlogPosts();
    console.log("\n--- My Blog Posts ---");
    if (cachedBlogPosts.length === 0) {
        console.log(
            "\nNo blog posts found. Please create a new post to view it here.",
        );
    } else {
        cachedBlogPosts.forEach(({ title, content, createdAt }, index) => {
            console.log(`\n[Post ${index + 1}]`);
            console.log(`Title: ${title}`);
            console.log(`Content: ${content}`);
            console.log(`Created At: ${createdAt}`);
        });
    }
    renderMainMenu();
};

const handleUpdatePost = () => {
    if (cachedBlogPosts.length === 0) {
        console.log(
            "\nNo blog posts found. Please create a new post before attempting an update.",
        );
        return renderMainMenu();
    }

    cliInterface.question(
        "Enter the ID (number) of the blog post you wish to edit: ",
        (inputIndex) => {
            const parsedIndex = parseInt(inputIndex, 10) - 1;

            if (isNaN(parsedIndex)) {
                console.log("\nInvalid input. Please provide a numeric value.");
                return handleUpdatePost();
            }

            if (parsedIndex >= 0 && parsedIndex < cachedBlogPosts.length) {
                const targetPost = cachedBlogPosts[parsedIndex];
                console.log(`\nEditing Post [${parsedIndex + 1}]:`);
                console.log(`Current Title: ${targetPost.title}`);
                console.log(`Current Content: ${targetPost.content}`);

                cliInterface.question(
                    "Enter the new title (leave blank to retain current): ",
                    (updatedTitle) => {
                        cliInterface.question(
                            "Enter the new content (leave blank to retain current): ",
                            (updatedContent) => {
                                cachedBlogPosts[parsedIndex] = {
                                    ...targetPost,
                                    title: updatedTitle || targetPost.title,
                                    content: updatedContent || targetPost.content,
                                };
                                saveBlogPosts(cachedBlogPosts);
                                console.log("Blog post updated successfully.");
                                renderMainMenu();
                            },
                        );
                    },
                );
            } else {
                console.log(
                    "\nBlog post not found. Please ensure the post ID is valid.",
                );
                renderMainMenu();
            }
        },
    );
};

const handleDeletePost = () => {
    if (cachedBlogPosts.length === 0) {
        console.log(
            "\nNo blog posts found. Please create a new post before attempting deletion.",
        );
        return renderMainMenu();
    }

    cliInterface.question(
        "Enter the ID (number) of the blog post you wish to delete: ",
        (inputIndex) => {
            const parsedIndex = parseInt(inputIndex, 10) - 1;

            if (isNaN(parsedIndex)) {
                console.log("\nInvalid input. Please provide a numeric value.");
                return handleDeletePost();
            }

            if (parsedIndex >= 0 && parsedIndex < cachedBlogPosts.length) {
                cachedBlogPosts.splice(parsedIndex, 1);
                saveBlogPosts(cachedBlogPosts);
                console.log("Blog post deleted successfully.");
            } else {
                console.log(
                    "\nBlog post not found. Please ensure the post ID is valid.",
                );
            }
            renderMainMenu();
        },
    );
};

renderMainMenu();