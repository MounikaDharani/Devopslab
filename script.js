let leaveRequests =
JSON.parse(localStorage.getItem("leaveData")) || [];

// Display existing data when page loads
displayData();

document.getElementById("leaveForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let empId = document.getElementById("empId").value;
    let empName = document.getElementById("empName").value;
    let leaveType = document.getElementById("leaveType").value;
    let fromDate = document.getElementById("fromDate").value;
    let toDate = document.getElementById("toDate").value;

    // Validation
    if(
        empId==="" ||
        empName==="" ||
        leaveType==="" ||
        fromDate==="" ||
        toDate==="")
    {
        alert("Please fill all fields");
        return;
    }

    let leave = {

        id: empId,
        name: empName,
        type: leaveType,
        from: fromDate,
        to: toDate

    };

    leaveRequests.push(leave);

    localStorage.setItem(
        "leaveData",
        JSON.stringify(leaveRequests)
    );

    displayData();

    document.getElementById("leaveForm").reset();

});


function displayData(){

    let table =
    document.getElementById("leaveTable");

    table.innerHTML="";

    leaveRequests.forEach((leave,index)=>{

        table.innerHTML += `

        <tr>

        <td>${leave.id}</td>

        <td>${leave.name}</td>

        <td>${leave.type}</td>

        <td>${leave.from}</td>

        <td>${leave.to}</td>

        <td>

        <button class="deleteBtn"
        onclick="deleteLeave(${index})">

        Delete

        </button>

        </td>

        </tr>

        `;

    });

}


// Delete/Cancel leave request
function deleteLeave(index){

    let confirmDelete =
    confirm("Delete this leave request?");

    if(confirmDelete){

        leaveRequests.splice(index,1);

        localStorage.setItem(
            "leaveData",
            JSON.stringify(leaveRequests)
        );

        displayData();
    }

}