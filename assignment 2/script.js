
const list = document.querySelector("#list");


function EventData(event) {
    event.preventDefault(); // Stop page reload

    console.log(event.target);
    let evenObject = {
        title: event.target.Eventname.value,
        date: event.target.EventDate.value,
        category: event.target.Category.value,
        description: event.target.textarea.value
    };

    
    let eachcard = document.createElement("div");
    eachcard.classList.add("eachcard");

    
    eachcard.innerHTML = `
        <p><strong>${evenObject.title}</strong></p>  
        <p>${evenObject.date}</p>
        <p><em>${evenObject.category}</em></p>
        <p>${evenObject.description}</p>
        <span class="crossbtn" style="cursor:pointer; color:red;">&#10005;</span>
    `;

    
    eachcard.querySelector(".crossbtn").addEventListener("click", () => {
        eachcard.remove();
    });

    list.append(eachcard);
    event.target.reset(); 
}