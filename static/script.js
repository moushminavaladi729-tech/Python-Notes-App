const noteInput = document.getElementById("noteInput");
const notesContainer = document.getElementById("notesContainer");
const noteCount = document.getElementById("noteCount");
const statusText = document.getElementById("status");
const saveBtn = document.getElementById("saveBtn");

// Load notes from Python backend
async function loadNotes() {
    try {
        const response = await fetch("/api/notes");
        if (!response.ok) throw new Error("Unable to load notes");

        const notes = await response.json();

        notesContainer.innerHTML = "";
        noteCount.textContent = `${notes.length} Notes`;

        if (notes.length === 0) {
            notesContainer.innerHTML =
                '<p class="empty">No notes yet. Create your first note!</p>';
            return;
        }

        notes.forEach(note => {
            const card = document.createElement("div");
            card.className = "note-card";

            const content = document.createElement("p");
            content.textContent = note.content;

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteNote(note.id));

            card.appendChild(content);
            card.appendChild(deleteButton);
            notesContainer.appendChild(card);
        });
    } catch (error) {
        notesContainer.textContent = "Could not load notes. Please refresh.";
    }
}

// Save note
async function saveNote() {
    const content = noteInput.value.trim();

    if (!content) {
        statusText.textContent = "Please write something first!";
        statusText.style.color = "red";
        return;
    }

    saveBtn.disabled = true;

    try {
        const response = await fetch("/api/notes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ content: content })
        });

        const result = await response.json();

        if (!response.ok) throw new Error(result.error || "Save failed");

        noteInput.value = "";
        statusText.textContent = "✓ Note saved successfully!";
        statusText.style.color = "green";

        await loadNotes();

    } catch (error) {
        statusText.textContent = error.message;
        statusText.style.color = "red";
    } finally {
        saveBtn.disabled = false;
    }
}

// Delete note
async function deleteNote(id) {
    if (!confirm("Are you sure you want to delete this note?")) return;

    try {
        const response = await fetch(`/api/notes/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error("Delete failed");

        statusText.textContent = "Note deleted successfully!";
        statusText.style.color = "green";

        await loadNotes();

    } catch (error) {
        statusText.textContent = error.message;
        statusText.style.color = "red";
    }
}

// Load notes when page opens
loadNotes();