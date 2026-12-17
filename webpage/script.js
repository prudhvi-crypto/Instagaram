
function likePost(button) {
    if (button.innerHTML === "♡") {
        button.innerHTML = "❤️";
    } else {
        button.innerHTML = "♡";
    }
}

function addComment() {
    const input = document.getElementById("commentInput");
    const commentsList = document.getElementById("commentsList");

    const comment = input.value.trim();

    if (comment === "") {
        alert("Please enter a comment");
        return;
    }

    const newComment = document.createElement("p");

    newComment.textContent = comment;

    commentsList.appendChild(newComment);

    input.value = "";
}
