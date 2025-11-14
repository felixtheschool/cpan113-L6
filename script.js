// ============================================
// Part 2: Data Fetching Functions
// ============================================

/**
 * Fetches user profile information
 * @param {number} userId - The ID of the user to fetch
 * @returns {Promise} Promise that resolves with user object
 */
function fetchUserProfile(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = {
        id: userId,
        name: `User ${userId}`,
        email: `user${userId}@example.com`,
        username: `user_${userId}`
      };
      resolve(user);
    }, 1000);
  });
}

/**
 * Fetches all posts for a given user
 * @param {number} userId - The ID of the user
 * @returns {Promise} Promise that resolves with array of posts
 */
function fetchUserPosts(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const posts = [
        {
          postId: 1,
          userId: userId,
          title: 'My First Post',
          content: 'This is the content of my first post. Learning about promises!'
        },
        {
          postId: 2,
          userId: userId,
          title: 'Understanding Async/Await',
          content: 'Async/await makes asynchronous code look synchronous and easier to read.'
        },
        {
          postId: 3,
          userId: userId,
          title: 'JavaScript Promises',
          content: 'Promises are objects representing the eventual completion or failure of an async operation.'
        }
      ];
      resolve(posts);
    }, 1500);
  });
}

/**
 * Fetches comments for a specific post
 * @param {number} postId - The ID of the post
 * @returns {Promise} Promise that resolves with array of comments
 */
function fetchPostComments(postId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Add random failure (30% chance of error)
      if (Math.random() < 0.3) {
        reject(new Error(`Failed to fetch comments for post ${postId}`));
        return;
      }
      
      const comments = [
        {
          commentId: 1,
          postId: postId,
          username: 'alice_dev',
          comment: 'Great post! Very informative.'
        },
        {
          commentId: 2,
          postId: postId,
          username: 'bob_coder',
          comment: 'Thanks for sharing this!'
        },
        {
          commentId: 3,
          postId: postId,
          username: 'charlie_tech',
          comment: 'This helped me understand the concept better.'
        }
      ];
      resolve(comments);
    }, 2000);
  });
}

// ============================================
// Part 3: Sequential vs Parallel Fetching
// ============================================

/**
 * Fetches all data sequentially (one after another)
 * @param {number} userId - The ID of the user
 * @returns {Promise} Promise that resolves with all data
 */
async function fetchDataSequentially(userId) {
  console.log('Starting sequential fetch...');
  const startTime = Date.now();
  
  try {
    // Step 1: Fetch user profile
    const user = await fetchUserProfile(userId);
    console.log('User profile retrieved');
    
    // Step 2: Fetch user's posts
    const posts = await fetchUserPosts(userId);
    console.log('Posts retrieved');
    
    // Step 3: Fetch comments for each post one by one
    const postsWithComments = [];
    for (let post of posts) {
      try {
        const comments = await fetchPostComments(post.postId);
        console.log(`Comments retrieved for post ${post.postId}`);
        postsWithComments.push({ ...post, comments });
      } catch (error) {
        console.warn(`Failed to fetch comments for post ${post.postId}:`, error.message);
        postsWithComments.push({ ...post, comments: [], error: error.message });
      }
    }
    
    const endTime = Date.now();
    const timeTaken = endTime - startTime;
    console.log(`Sequential fetch took ${timeTaken}ms`);
    
    return {
      user,
      posts: postsWithComments,
      timeTaken,
      method: 'Sequential'
    };
    
  } catch (error) {
    console.error('Error in sequential fetch:', error.message);
    throw error;
  }
}

/**
 * Fetches all data in parallel where possible
 * @param {number} userId - The ID of the user
 * @returns {Promise} Promise that resolves with all data
 */
async function fetchDataInParallel(userId) {
  console.log('Starting parallel fetch...');
  const startTime = Date.now();
  
  try {
    // Step 1 & 2: Fetch user and posts simultaneously
    const [user, posts] = await Promise.all([
      fetchUserProfile(userId),
      fetchUserPosts(userId)
    ]);
    console.log('User and posts retrieved simultaneously');
    
    // Step 3: Fetch all comments for all posts in parallel
    const commentPromises = posts.map(post => 
      fetchPostComments(post.postId)
        .then(comments => ({ ...post, comments }))
        .catch(error => {
          console.warn(`Failed to fetch comments for post ${post.postId}:`, error.message);
          return { ...post, comments: [], error: error.message };
        })
    );
    
    const postsWithComments = await Promise.all(commentPromises);
    console.log('All comments retrieved');
    
    const endTime = Date.now();
    const timeTaken = endTime - startTime;
    console.log(`Parallel fetch took ${timeTaken}ms`);
    
    return {
      user,
      posts: postsWithComments,
      timeTaken,
      method: 'Parallel'
    };
    
  } catch (error) {
    console.error('Error in parallel fetch:', error.message);
    throw error;
  }
}

// ============================================
// Part 5: Master Function
// ============================================

/**
 * Master function that fetches all user content
 * @param {number} userId - The ID of the user
 * @returns {Promise} Promise that resolves with complete user content
 */
async function getUserContent(userId) {
  console.log('=== Fetching all user content ===');
  
  try {
    // Step 1: Fetch user profile
    const user = await fetchUserProfile(userId);
    console.log('Step 1: User profile retrieved -', user.name);
    
    // Step 2: Fetch user's posts
    const posts = await fetchUserPosts(userId);
    console.log('Step 2: Posts retrieved -', posts.length, 'posts');
    
    // Step 3: Fetch comments for all posts
    const commentPromises = posts.map(post => 
      fetchPostComments(post.postId)
        .then(comments => ({ ...post, comments }))
        .catch(error => ({ ...post, comments: [], error: error.message }))
    );
    
    const postsWithComments = await Promise.all(commentPromises);
    console.log('Step 3: Comments retrieved');
    
    // Step 4: Combine all data into one object
    const allContent = {
      user,
      posts: postsWithComments,
      totalPosts: posts.length,
      totalComments: postsWithComments.reduce((sum, post) => sum + post.comments.length, 0)
    };
    
    return allContent;
    
  } catch (error) {
    console.error('Failed to fetch user content:', error.message);
    throw error;
  }
}

// ============================================
// Part 6: Display Functions
// ============================================

/**
 * Displays results in the HTML output div
 * @param {Object} data - The data to display
 * @param {HTMLElement} container - The container element
 */
function displayResults(data, container) {
  // Clear the container
  container.innerHTML = '';
  
  // Display timing information
  if (data.timeTaken) {
    const timingDiv = document.createElement('div');
    timingDiv.className = 'timing';
    timingDiv.textContent = `${data.method} Fetch completed in ${data.timeTaken}ms`;
    container.appendChild(timingDiv);
  }
  
  // Display user information
  const userDiv = document.createElement('div');
  userDiv.className = 'user-info';
  userDiv.innerHTML = `
    <h3>User Information</h3>
    <p><strong>Name:</strong> ${data.user.name}</p>
    <p><strong>Email:</strong> ${data.user.email}</p>
    <p><strong>Username:</strong> ${data.user.username}</p>
  `;
  container.appendChild(userDiv);
  
  // Display posts with comments
  const postsTitle = document.createElement('h3');
  postsTitle.textContent = 'Posts and Comments';
  container.appendChild(postsTitle);
  
  data.posts.forEach((post, index) => {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    
    let postHTML = `
      <div class="post-title">Post ${index + 1}: ${post.title}</div>
      <p>${post.content}</p>
    `;
    
    if (post.error) {
      postHTML += `
        <div class="error">
          <strong>Error loading comments:</strong> ${post.error}
        </div>
      `;
    } else if (post.comments && post.comments.length > 0) {
      postHTML += '<h4>Comments:</h4>';
      post.comments.forEach(comment => {
        postHTML += `
          <div class="comment">
            <span class="comment-author">${comment.username}:</span>
            <p>${comment.comment}</p>
          </div>
        `;
      });
    } else {
      postHTML += '<p><em>No comments yet</em></p>';
    }
    
    postDiv.innerHTML = postHTML;
    container.appendChild(postDiv);
  });
}

/**
 * Shows a loading message in the output div
 * @param {HTMLElement} container - The container element
 */
function showLoading(container) {
  container.innerHTML = '<div class="loading">Loading data, please wait...</div>';
}

/**
 * Shows an error message in the output div
 * @param {HTMLElement} container - The container element
 * @param {string} message - The error message
 */
function showError(container, message) {
  container.innerHTML = `
    <div class="error">
      <strong>Error:</strong> ${message}
    </div>
  `;
}

// ============================================
// Event Listeners
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  const sequentialBtn = document.getElementById('sequentialBtn');
  const parallelBtn = document.getElementById('parallelBtn');
  const output = document.getElementById('output');
  
  // Sequential fetch button handler
  sequentialBtn.addEventListener('click', async () => {
    console.clear();
    showLoading(output);
    
    // Disable buttons while fetching
    sequentialBtn.disabled = true;
    parallelBtn.disabled = true;
    
    try {
      const data = await fetchDataSequentially(1);
      displayResults(data, output);
    } catch (error) {
      showError(output, error.message);
    } finally {
      // Re-enable buttons
      sequentialBtn.disabled = false;
      parallelBtn.disabled = false;
    }
  });
  
  // Parallel fetch button handler
  parallelBtn.addEventListener('click', async () => {
    console.clear();
    showLoading(output);
    
    // Disable buttons while fetching
    sequentialBtn.disabled = true;
    parallelBtn.disabled = true;
    
    try {
      const data = await fetchDataInParallel(1);
      displayResults(data, output);
    } catch (error) {
      showError(output, error.message);
    } finally {
      // Re-enable buttons
      sequentialBtn.disabled = false;
      parallelBtn.disabled = false;
    }
  });
});
