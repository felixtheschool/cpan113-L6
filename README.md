# CPAN 113 Lab 6 - Promises and Async/Await

This project demonstrates the concepts of JavaScript Promises, async/await, and the performance differences between sequential and parallel data fetching.

## Project Overview

This assignment explores:
- Creating and working with Promises
- Using async/await syntax
- Sequential vs Parallel data fetching
- Error handling in asynchronous operations
- Simulating API calls with delays

## Features

- **Sequential Fetch**: Fetches user data, posts, and comments one after another
- **Parallel Fetch**: Fetches data concurrently where possible for better performance
- **Error Handling**: Gracefully handles random failures (30% chance) in comment fetching
- **Timing Comparison**: Displays execution time to compare sequential vs parallel approaches
- **Interactive UI**: Clean, styled interface with responsive design

## Project Structure

```
Lab6/
├── index.html      # Main HTML file with UI structure
├── script.js       # JavaScript implementation with all functionality
├── .gitignore      # Git ignore file
└── README.md       # This file
```

## How to Use

1. Open `index.html` in a web browser
2. Open browser console (F12) to see detailed logs
3. Click "Sequential Fetch" to see data loaded step-by-step
4. Click "Parallel Fetch" to see data loaded concurrently
5. Compare the timing results between both methods

## Key Concepts Demonstrated

### Data Fetching Functions

- `fetchUserProfile(userId)` - Simulates fetching user information (1s delay)
- `fetchUserPosts(userId)` - Simulates fetching user posts (1.5s delay)
- `fetchPostComments(postId)` - Simulates fetching comments (2s delay, 30% failure rate)

### Sequential vs Parallel

**Sequential Fetch**:
- Total time: ~1s + 1.5s + (2s × 3 posts) = ~8.5s
- Waits for each operation to complete before starting the next

**Parallel Fetch**:
- Total time: ~max(1s, 1.5s) + 2s = ~3.5s
- Fetches user and posts simultaneously
- Fetches all comments simultaneously

### Error Handling

- Individual comment fetch failures don't crash the entire operation
- Errors are displayed to the user with meaningful messages
- Partial data is still displayed when some operations succeed

## Testing Checklist

- [x] Sequential fetch works and shows correct timing
- [x] Parallel fetch works and is faster than sequential
- [x] Random errors are handled gracefully
- [x] Console logs show the step-by-step process
- [x] Results display properly in the HTML page
- [x] Code is pushed to GitHub
- [ ] GitHub Pages is live and working (to be set up)

## Setup Instructions

### Local Setup
1. Clone this repository
2. Open `index.html` in a web browser
3. No build process or dependencies required!

### GitHub Pages Deployment
1. Push code to GitHub repository
2. Go to repository Settings
3. Navigate to Pages section
4. Select branch (main/master) and root folder
5. Save and wait for deployment

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Promises
- Async/Await

## Author

CPAN 113 Student - Fall 2025

## License

This is a student project for educational purposes.
