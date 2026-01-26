const POST_API = "http://localhost:3000/posts";
const COMMENT_API = "http://localhost:3000/comments";

let selectedPostId = null;

/* ================= POSTS ================= */

async function GetData() {
    let res = await fetch(POST_API);
    let posts = await res.json();

    let body = document.getElementById("body-table");
    body.innerHTML = "";

    posts.forEach(post => {
        body.innerHTML += convertPostToHTML(post);
    });
}

function convertPostToHTML(post) {
    let className = post.isDeleted ? "deleted" : "";

    return `
        <tr class="${className}">
            <td>${post.id}</td>
            <td>${post.title}</td>
            <td>${post.views}</td>
            <td>
                <button class="btn-edit" onclick="Edit('${post.id}')">Edit</button>
                <button class="btn-delete" onclick="SoftDelete('${post.id}')">Delete</button>
                <button onclick="loadComments('${post.id}')">Comments</button>
            </td>
        </tr>
    `;
}

async function Save() {
    let id = document.getElementById("id_txt").value;
    let title = document.getElementById("title_txt").value;
    let views = document.getElementById("views_txt").value;

    if (id) {
        await fetch(`${POST_API}/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, views })
        });
    } else {
        let res = await fetch(POST_API);
        let posts = await res.json();
        let maxId = posts.length
            ? Math.max(...posts.map(p => Number(p.id)))
            : 0;

        await fetch(POST_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id: (maxId + 1).toString(),
                title,
                views,
                isDeleted: false
            })
        });
    }

    ClearForm();
    GetData();
}

async function Edit(id) {
    let res = await fetch(`${POST_API}/${id}`);
    let post = await res.json();

    document.getElementById("id_txt").value = post.id;
    document.getElementById("title_txt").value = post.title;
    document.getElementById("views_txt").value = post.views;
}

async function SoftDelete(id) {
    await fetch(`${POST_API}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isDeleted: true })
    });

    GetData();
}

function ClearForm() {
    document.getElementById("id_txt").value = "";
    document.getElementById("title_txt").value = "";
    document.getElementById("views_txt").value = "";
}

/* ================= COMMENTS ================= */

async function loadComments(postId) {
    selectedPostId = postId;
    document.getElementById("currentPost").innerText = postId;

    let res = await fetch(`${COMMENT_API}?postId=${postId}`);
    let comments = await res.json();

    let ul = document.getElementById("commentList");
    ul.innerHTML = "";

    comments.forEach(c => {
        let style = c.isDeleted
            ? "text-decoration:line-through;opacity:0.5"
            : "";

        ul.innerHTML += `
            <li style="${style}">
                ${c.text}
                <button class="btn-delete" onclick="deleteComment('${c.id}')">
                    Delete
                </button>
            </li>
        `;
    });
}

async function addComment() {
    let text = document.getElementById("commentText").value;
    if (!selectedPostId || !text) return;

    let res = await fetch(COMMENT_API);
    let comments = await res.json();
    let maxId = comments.length
        ? Math.max(...comments.map(c => Number(c.id)))
        : 0;

    await fetch(COMMENT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: (maxId + 1).toString(),
            text,
            postId: selectedPostId,
            isDeleted: false
        })
    });

    document.getElementById("commentText").value = "";
    loadComments(selectedPostId);
}

async function deleteComment(id) {
    await fetch(`${COMMENT_API}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isDeleted: true })
    });

    loadComments(selectedPostId);
}

/* ================= INIT ================= */

GetData();
