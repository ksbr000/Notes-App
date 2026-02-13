const closeButton = document.getElementById("closeButton");
const modalContainer = document.querySelector(".modal-container");
const overlay = document.querySelector(".overlay");
const noteContainer = document.querySelector(".notes-container");
const tagBoxes = document.querySelectorAll(".tag");
const SaveBtn = document.querySelector(".note-save");
const toolBar = document.querySelector(".tool-bar");



//=========================================================== S A V E ==========================================================================
function saveNote(localTitle, localContent, localTagType, localDateTime)
{
    const title = document.querySelector(".modal-title-container").querySelector("input").value;
    const content = document.querySelector(".modal-content-container").querySelector("textarea").value;
    let selectedTag = checkActive();
    const date = getDateTime();           
    const noteDiv = document.createElement("div");
    console.log(selectedTag, "local: ", localTagType);
    if(localTagType != undefined)
        selectedTag = localTagType.toLowerCase();
    noteDiv.className = "note";
    noteDiv.classList.add("match");
    noteDiv.innerHTML = `
            <h2>${localTitle || title}</h2> 
            <p class="note-content">${localContent || content}</p>
            <div class="typeDate">
                <div class="type-${selectedTag}">
                    <img src="${selectedTag}.svg" alt="">
                    <p>${capitalise(selectedTag)}</p>
                </div>
                <p>${localDateTime || date}</p>
            </div>
            <img src="delete.svg" alt="delete button">`
    noteDiv.querySelectorAll("img")[1].addEventListener("click", (event) => 
    {
        deleteNote(event);
    })
    noteContainer.appendChild(noteDiv);
    console.log(selectedTag);
    closeModal();
    saveToLocal();
}

// Date and time =========================
function getDateTime()
{
    const date = Intl.DateTimeFormat("en-GB", {
        day:"2-digit",
        month:"2-digit",
        year:"numeric",
        hour:"2-digit",
        minute:"2-digit",
    }).format(new Date()).replaceAll("/", "-");
    return date;
}


function closeModal()
{
    modalContainer.style.display = "none";
    overlay.style.display = "none";
    modalContainer.querySelector("input").value = "";
    modalContainer.querySelector("textarea").value = "";
}

function addNote()
{
    modalContainer.style.display = "flex";
    overlay.style.display = "block";
}


function deleteNote(event)
{
    event.target.closest(".note").remove();
    saveToLocal();
}


// Event Listeners

overlay.addEventListener( "click", () =>
    {
    closeModal();
}
);
closeButton.addEventListener("click", () => 
{
    closeModal();
});

SaveBtn.addEventListener("click", () =>
{
    saveNote();
})

toolBar.querySelector("#filter").addEventListener("click", () => 
{
    const filterName = getFilterName();
    filterByType(filterName);

})



//=================== tags function (changing tags state on click)=======================
function radioButton(event)
{
    const tagDiv = event.target.closest(".tag");
    // console.log(tagDiv);
    tagDiv.classList.add("active");
    const tagDivId = tagDiv.id;
    const tagImg = tagDiv.querySelectorAll("img")[1];
    const tagImg2 = tagDiv.querySelectorAll("img")[0];
    tagImg.style.display = "block";
    tagImg2.style.display = "none";
    // console.log(tagImg);
    tagBoxes.forEach(tag => 
    {
        if(tag.id != tagDivId)
        {
            tag.classList.remove("active");
            tag.querySelectorAll("img")[1].style.display = "none";
            tag.querySelectorAll("img")[0].style.display = "block";
        }
    }
    );
}



// =========== tag selection ========================

tagBoxes.forEach(tag => 
{
    tag.addEventListener("click", (event) => 
    {
        radioButton(event);
    });
}
);

//======================================== active tag retrieval ====================
function checkActive()
{
    let result;
    tagBoxes.forEach(tag => 
    {
        if(tag.classList.contains("active"))
        {
            let s = tag.id;
            s =  s.split("").reverse().join("").slice(3);
            s =  s.split("").reverse().join("");            
            result = s;
        }}
    );
    return result;
}

function capitalise(str)
{
 let s = str.charAt(0).toUpperCase()+str.slice(1);
 return s;
}


//================================================== S E A R C H I N G ============================================================ 
// search and filter combined
toolBar.addEventListener("keydown", () => 
{
    const allNotes = document.querySelectorAll(".note");
    allNotes.forEach(note => 
    {
        console.log(toolBar.querySelector("input").value);
    
        if(getFilterName().toLowerCase() == "all notes")
        {

            console.log(getFilterName()," filter name");
            if(!note.querySelector("h2").textContent.toLowerCase().startsWith(toolBar.querySelector("input").value.toLowerCase()))
             {
            note.classList.remove("match");
             }    
        }
        else
        {
            if(note.querySelector("h2").textContent.toLowerCase().startsWith(toolBar.querySelector("input").value.toLowerCase()) && getFilterName().toLowerCase() == note.querySelectorAll("p")[1].textContent.toLowerCase())
             {
                if(!note.classList.contains("match"))
                    note.classList.add("match");

             }   
             else
                note.classList.remove("match");
            
        }
    }
    )
     if(toolBar.querySelector("input").value.length == 0 && getFilterName().toLowerCase() == "all notes")
     {
        console.log("show all hit");
        showAll();
     }
     else if(toolBar.querySelector("input").value.length == 0 && getFilterName().toLowerCase() != "all notes")
     {
        filterByType(getFilterName());
     }
    })


//====================== get filter name ====================
function getFilterName()
{
    let result;
    toolBar.querySelectorAll(".option").forEach(option => 
    {
        if(option.selected == true)
            result = option.value;
    }
    )
    return result;
}

// ================================ search by filter ============================
function filterByType(filterName)
{
    hideAll();
    console.log(filterName);
    if(filterName.toLowerCase() == "all notes")
        showAll();
    else{
    const allNotes = document.querySelectorAll(".note").forEach(note =>
    {
        if(note.querySelectorAll("p")[1].textContent.toLowerCase() == filterName.toLowerCase())
            if(!note.classList.contains("match"))
                note.classList.add("match");
    }
    );
    }

}
function hideAll()
{
    const allNotes = noteContainer.querySelectorAll(".note");
    allNotes.forEach(note =>
    {
        if(note.classList.contains("match"))
            note.classList.remove("match");
    }
    )
}


function showAll()
{
    const allNotes = noteContainer.querySelectorAll(".note");
    allNotes.forEach(note => 
    {
        if(!note.classList.contains("match"))
            note.classList.add("match");
    }
    )
}





//==================== Saving to Local ===========================
function saveToLocal()
{
    const notes = [];
    document.querySelectorAll(".note").forEach(note => 
    {
        const noteArray = [];
        noteArray.push(note.querySelector("h2").textContent);
        noteArray.push(note.querySelector(".note-content").textContent);
        noteArray.push(note.querySelectorAll("p")[1].textContent);
        noteArray.push(note.querySelectorAll("p")[2].textContent);
        notes.push(noteArray);
    }
    )
    localStorage.setItem("notes", JSON.stringify(notes));
    console.log(localStorage.getItem("notes"));
}

window.addEventListener("DOMContentLoaded", () =>
{
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(note => 
    {
        saveNote(note[0], note[1], note[2], note[3]);
    }
    )
})