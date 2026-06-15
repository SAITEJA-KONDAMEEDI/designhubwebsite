let currentUser = "You";

function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    document.getElementById(sectionId).classList.add("active");
}

function loadProfile() {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        currentUser = profile.name || "John Doe";
        document.getElementById("profileName").value = profile.name || "John Doe";
        document.getElementById("profileEmail").value = profile.email || "john@example.com";
        document.getElementById("profileDesignation").value = profile.designation || "Junior Designer";
        document.getElementById("profileBio").value = profile.bio || "Passionate about UI/UX design";
        
        if (profile.profilePicture) {
            document.getElementById("profileAvatarDisplay").innerHTML = "<img src='" + profile.profilePicture + "' style='width:100%; height:100%; border-radius:50%; object-fit:cover;'>";
            document.getElementById("navAvatar").innerHTML = "<img src='" + profile.profilePicture + "' style='width:40px; height:40px; border-radius:50%; object-fit:cover;'>";
        } else {
            const emoji = profile.avatar || "👨‍💼";
            document.getElementById("profileAvatarDisplay").textContent = emoji;
            document.getElementById("navAvatar").textContent = emoji;
        }
        updateOnlineUsersList();
    } else {
        currentUser = "John Doe";
        document.getElementById("profileAvatarDisplay").textContent = "👨‍💼";
        document.getElementById("navAvatar").textContent = "👤";
        updateOnlineUsersList();
    }
}

function updateOnlineUsersList() {
    const userDesignation = document.getElementById("profileDesignation").value || "Junior Designer";
    const userListItem = document.getElementById("currentUserItem");
    userListItem.textContent = currentUser + " (" + userDesignation + ")";
    const count = document.querySelectorAll(".user-list .user-item.online").length;
    document.querySelector(".online-users h3").textContent = "👥 Online (" + count + ")";
}

function handleProfilePictureChange(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const imageData = e.target.result;
            document.getElementById("profileAvatarDisplay").innerHTML = "<img src='" + imageData + "' style='width:100%; height:100%; border-radius:50%; object-fit:cover;'>";
            document.getElementById("navAvatar").innerHTML = "<img src='" + imageData + "' style='width:40px; height:40px; border-radius:50%; object-fit:cover;'>";
            
            const savedProfile = localStorage.getItem("userProfile");
            const profile = savedProfile ? JSON.parse(savedProfile) : { name: currentUser };
            profile.profilePicture = imageData;
            localStorage.setItem("userProfile", JSON.stringify(profile));
            
            alert("Profile picture updated!");
        };
        reader.readAsDataURL(file);
    }
}

function saveProfile() {
    const name = document.getElementById("profileName").value;
    const email = document.getElementById("profileEmail").value;
    const designation = document.getElementById("profileDesignation").value;
    const bio = document.getElementById("profileBio").value;

    if (!name.trim()) {
        alert("Please enter your name!");
        return;
    }

    currentUser = name;
    
    const savedProfile = localStorage.getItem("userProfile");
    const profile = savedProfile ? JSON.parse(savedProfile) : {};
    
    profile.name = name;
    profile.email = email;
    profile.designation = designation;
    profile.bio = bio;

    localStorage.setItem("userProfile", JSON.stringify(profile));
    updateOnlineUsersList();
    alert("Profile saved successfully! Your name is now visible in the chat.");
}

function createPost() {
    const postText = document.getElementById("postText").value;
    if (!postText.trim()) return;
    
    const feedPosts = document.getElementById("feedPosts");
    const newPost = document.createElement("div");
    newPost.className = "post";
    const savedProfile = localStorage.getItem("userProfile");
    const profile = savedProfile ? JSON.parse(savedProfile) : { name: "You", designation: "Designer" };
    const authorText = profile.name + " (" + profile.designation + ")";
    
    newPost.innerHTML = "<div class=\"post-header\"><span class=\"author\">" + authorText + "</span><span class=\"time\">just now</span></div><p class=\"post-content\">" + postText + "</p><div class=\"post-actions\"><button class=\"action-btn\">👍 Like (0)</button><button class=\"action-btn\">�� Comment (0)</button><button class=\"action-btn\">↗️ Share</button></div>";
    feedPosts.prepend(newPost);
    document.getElementById("postText").value = "";
    alert("Post shared successfully!");
}

function selectChat(user) {
    document.querySelectorAll(".message-item").forEach(m => m.classList.remove("active"));
    event.target.closest(".message-item").classList.add("active");
    
    const userNames = {
        "sarah": "Sarah (Senior Designer)",
        "mike": "Mike (Junior Designer)",
        "lisa": "Lisa (Senior Designer)"
    };
    
    document.getElementById("chatUserName").textContent = userNames[user] || "User";
}

function sendMessage() {
    const messageInput = document.getElementById("messageInput");
    const message = messageInput.value;
    if (!message.trim()) return;
    
    const chatMessages = document.getElementById("chatMessages");
    const newMessage = document.createElement("div");
    newMessage.className = "message sent";
    newMessage.innerHTML = "<p><strong>" + currentUser + ":</strong> " + message + "</p><span class=\"timestamp\">just now</span>";
    chatMessages.appendChild(newMessage);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    messageInput.value = "";
}

function handleFileUpload(event) {
    const files = event.target.files;
    for (let file of files) {
        const filesList = document.getElementById("filesList");
        const newFile = document.createElement("div");
        newFile.className = "file-item";
        const icon = file.type.startsWith("image/") ? "🖼️" : "📄";
        newFile.innerHTML = "<span>" + icon + "</span><div><p>" + file.name + "</p><small>" + currentUser + " • " + (file.size / 1024 / 1024).toFixed(2) + " MB • just now</small></div><button onclick=\"downloadFile('" + file.name + "')\">⬇️ Download</button>";
        filesList.appendChild(newFile);
    }
    alert("Files uploaded successfully!");
}

function downloadFile(fileName) {
    alert("Downloading: " + fileName);
}

function startScreenShare() {
    alert("Screen sharing started! Now showing your screen to participants.");
}

function stopScreenShare() {
    alert("Screen sharing stopped.");
}

function sendReaction(emoji) {
    alert("Sent reaction: " + emoji);
}

function sendScreenshareChat() {
    const input = document.getElementById("screenshareChatInput");
    const message = input.value;
    if (!message.trim()) return;

    const chat = document.getElementById("screenshareChatMessages");
    const newMsg = document.createElement("div");
    newMsg.className = "msg";
    newMsg.textContent = currentUser + ": " + message;
    chat.appendChild(newMsg);
    input.value = "";
}

function logout() {
    if (confirm("Are you sure you want to logout?")) {
        alert("Logged out successfully!");
        location.reload();
    }
}

window.onload = function() {
    loadProfile();
};
