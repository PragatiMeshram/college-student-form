const cl =console.log;

   // select HTML

const stdForm = document.getElementById('stdForm');
const nameControl = document.getElementById('stdName');
const emailControl = document.getElementById('stdEmail');
const contactControl = document.getElementById('stdContact');
const acadmicYearControl = document.getElementById('stdYear');
const departmentControl = document.getElementById('stdDepartment');
const feesControl = document.getElementById('stdFees');
const submitbtn = document.getElementById('submitbtn');
const updatebtn = document.getElementById('updatebtn');

// array of object

let stdsArr = [
    {
        stdId:1,
        stdName : "Mina Kumar",
        stdEmail :  "mk@gmail.com",
        stdContact : "2456789430",
        stdDepartment : "Electronics Engineering",
        stdYear : "Second year",
        stdFees : "completed"
    },
    
    {
        stdId:2,
        stdName : "Nita Singh",
        stdEmail :  "ns@gmail.com",
        stdContact : "8739882260",
        stdDepartment : "Information Technology",
        stdYear : "Final Year",
        stdFees : "pending"
    },

    {
        stdId:3,
        stdName : "Mahesh Konde",
        stdEmail :  "mk@gmail.com",
        stdContact : "4567897643",
        stdDepartment : "Electrical Engineering",
        stdYear : "Third Year",
        stdFees : "pending"
    },

    {
        stdId:4,
        stdName : "Lokesh Thakur",
        stdEmail :  "ltn@gmail.com",
        stdContact : "7856424890",
        stdDepartment : "Computer Engineering",
        stdYear : "Second Year",
        stdFees : "pending"
    },

    {
        stdId:5,
        stdName : "Neena Yadav",
        stdEmail :  "ny@gmail.com",
        stdContact : "344556677",
        stdDepartment : "Information Technology",
        stdYear : "First Year",
        stdFees : "completed"
    }

];

// Read function

function createTable(arr){
    let result = " ";
    arr.forEach((std,i)=>{
        result += `<tr id="${std.stdId}">
        <td>${i+1}</td>
        <td>${std.stdName}</td>
        <td>${std.stdEmail}</td>
        <td>${std.stdContact}</td>
        <td>${std.stdDepartment}</td>
        <td>${std.stdFees}</td>
        <td>${std.stdYear}</td>
        
        <td>
           <button class="btn btn-sm btn-outline-info" data-id="${std.stdId}" onclick="onEdit(this)">
           <i class="fa-solid fa-user-pen"></i>
           </button>
        </td>

        <td>
           <button class="btn btn-sm btn-outline-danger" data-id="${std.stdId}" onclick="onRemove(this)">
           <i class="fa-solid fa-cloud-arrow-up"></i>
           </button>
        </td>
    </tr> `
    })

    student.innerHTML = result;
}
createTable(stdsArr);

// create function

function onstudentAdd(eve){
    eve.preventDefault();

    let stdObj = {
        stdName : nameControl.value,
        stdEmail :  emailControl.value,
        stdContact : contactControl.value,
        stdDepartment : departmentControl.value,
        stdFees : feesControl.value,
        stdYear : acadmicYearControl.value,
        stdId : crypto.randomUUID()

    }
    cl(stdObj)
    
    stdsArr.push(stdObj);
    createTable(stdsArr)
    stdForm.reset();

//    swal.fire({
//     title:`New student added`,
//     icon:"success",
//     timer:3000,
//     showConfirmButton: false
//    })
}  

// Edit function

function onEdit(ele){
    let Edit_ID = ele.getAttribute("data-id")
    cl(Edit_ID)

    let Edit_Obj = stdsArr.find(e=>{
        return e.stdId == Edit_ID
    })
        console.log(Edit_Obj)

        nameControl.value=Edit_Obj.stdName,
        emailControl.value=Edit_Obj.stdEmail,
        contactControl.value=Edit_Obj.stdContact,
        departmentControl.value=Edit_Obj.stdDepartment,
        feesControl.value=Edit_Obj.stdFees,
        acadmicYearControl.value=Edit_Obj.stdYear

        stdForm.setAttribute('edit-id',Edit_ID);
        submitbtn.classList.add('d-none');
        updateBtn.classList.remove('d-none');
    }

    // update function

    function onstdUpdate(){
        let update_ID=stdForm.getAttribute('edit-id');
        let update_Obj={
            stdId:update_ID,
            stdName:nameControl.value,
            stdEmail:emailControl.value,
            stdContact:contactControl.value,
            stdDepartment:departmentControl.value,
            stdFees:feesControl.value,
            stdYear:acadmicYearControl.value,

        }

        let getIndex=stdsArr.findIndex(e=>{
            return e.stdId == update_ID
        })
        stdsArr[getIndex]=update_Obj;
        stdForm.reset()
        submitbtn.classList.remove('d-none')
        updateBtn.classList.add('d-none')
        stdForm.removeAttribute('edit-id')
        cl(update_Obj)

        createTable(stdsArr)

        // swal.fire({
        //     title:"Student Updated!!",
        //     icon:"success",
        //     timer:2000,
        //     showConfirmButton:false
        // })
    }

    //remove function

    function onRemove(ele){
        let getconfirm=confirm('are you sure?');

        if(getconfirm){
            let REMOVE_ID = ele.getAtrribute('data-id');

            let removeIndex = stdsArr.findIndex(e=> e.stdId==REMOVE_ID)
            stdsArr.splice(removeIndex,1);
            cl(studentArr)
            createTable(stdsArr)
        }
        // swal.fire({
        //     title:"Employee Deleted!"
        //     icon:"success",
        //     timer:3000,
        //     showConfirmButton:false
        // })
        
    }
    

  stdForm.addEventListener('submit',onstudentAdd);
  updateBtn.addEventListener('click',onstdUpdate);

  