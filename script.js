let listMovie=[];

// khai bao
let inputNameMovie=document.getElementById("name-of-movie");
let textareaDescription=document.getElementById("description")
let movieEmpty=document.getElementById("cart-empty")
let containerCardMovie=document.getElementsByClassName("container-card")[0]
let addMovie=document.getElementById("add-movie")
let totalMovie=document.getElementById("total-movie")
let clearBtn=document.getElementById("clear-all")
let updateBtn=document.getElementById("update-movie")
let cancelUpdateBtn=document.getElementById("cancel")

// lay ngay truy cap
const date=()=>{
    let now=new Date()
    let hours=now.getHours()
    let minute=now.getMinutes()
    let second=now.getSeconds()
    let day=now.getDate()
    let month=now.getMonth()+1
    let year=now.getFullYear()

    let dateOfAdd=`${hours}:${minute}:${second} ${day}/${month}/${year}`
    return dateOfAdd
}
listMovie=JSON.parse(localStorage.getItem("movieWishlist")) || listMovie

// cap nhat so phim
const statistical=()=>{
    totalMovie.innerText=listMovie.length
}

// render
const renderMovies=()=>{
    containerCardMovie.innerHTML=""
    if(listMovie.length!=0){
        movieEmpty.style.display="none"
    }else{
        movieEmpty.style.display="block"
    }

    listMovie.forEach((movie)=>{
        let cardMovie=document.createElement("article")
        cardMovie.classList.add("card")
        cardMovie.innerHTML=`
        <div ondblclick="updateMovie(${movie.id})">
            <div class="content">
                🎥
                <h3>${movie.title}</h3>
                <p class="description-movie">${movie.description}</p>
                <small>Lưu lúc: ${movie.time}</small>
            </div>
            <div class="btn"><button class="btn-remove-movie" onclick="deleteMovie(event, ${movie.id})">x</button></div>
        </div>
        `
        containerCardMovie.appendChild(cardMovie)
    })
}
statistical()
renderMovies()


// add

const addMovieIntoList=()=>{

    let validTitle=true
    if(inputNameMovie.value.trim()==""){
        alert("Title of movie empty")
        validTitle=false
    }
    let validDescription=true;
    if(textareaDescription.value.trim()==""){
        alert("Description of movie empty")
        validDescription=false
    }
    if(validTitle==true && validDescription==true){
        let newMovie={
            id: Date.now(),
            title:inputNameMovie.value.trim(),
            description: textareaDescription.value.trim(),
            time:`${date()}`
        }
        listMovie.push(newMovie)
    }
    localStorage.setItem("movieWishlist",JSON.stringify(listMovie))
    inputNameMovie.value=""
    textareaDescription.value=""
}

addMovie.addEventListener("click",(e)=>{
    e.preventDefault()
    addMovieIntoList()
    statistical()
    renderMovies()
})
// xóa tất cả
clearBtn.addEventListener("click",(e)=>{
    e.preventDefault()
    if(confirm(`Bạn có chắc muốn xóa toàn bộ phim không? Tác vụ không thể hoàn tác`)){
        listMovie=[]
        localStorage.setItem("movieWishlist",JSON.stringify(listMovie))
        statistical()
        renderMovies()
    }else{
        alert("Đã hủy xóa toàn bộ phim")
    }
})

// tim index tai vi tri an
const findIndexById=(id)=>{
    let indexSearch=listMovie.findIndex((movie)=>{
        return movie.id===id
    })
    return indexSearch
}


// xóa theo id
const deleteMovie=(e, idDelete)=>{
    e.stopPropagation()
    let index =findIndexById(idDelete)
    if(confirm(`Bạn có chắc muốn xóa phim ${listMovie[index].title} không? Tác vụ không thể hoàn tác`)){
        alert(`Đã xóa "${listMovie[index].title}"`)
        listMovie.splice(index,1)
        localStorage.setItem("movieWishlist",JSON.stringify(listMovie))
        statistical()
        renderMovies()
    }
}


// cập nhật
let indexUpdate=-1
const updateMovie=(idUpdate)=>{
    let index =findIndexById(idUpdate)
    indexUpdate=index
    addMovie.style.display="none"
    clearBtn.style.display="none"
    updateBtn.style.display="inline"
    cancelUpdateBtn.style.display="inline"
    inputNameMovie.value=listMovie[indexUpdate].title
    textareaDescription.value=listMovie[indexUpdate].description
}

updateBtn.addEventListener("click",(e)=>{
    e.preventDefault()
    listMovie[indexUpdate].title=inputNameMovie.value
    listMovie[indexUpdate].description=textareaDescription.value
    listMovie[indexUpdate].time=`${date()}`
    localStorage.setItem("movieWishlist",JSON.stringify(listMovie))
    inputNameMovie.value=""
    textareaDescription.value=""
    addMovie.style.display="inline"
    clearBtn.style.display="inline"
    updateBtn.style.display="none"
    cancelUpdateBtn.style.display="none"
    renderMovies()
})

cancelUpdateBtn.addEventListener("click",(e)=>{
    e.preventDefault()
    inputNameMovie.value=""
    textareaDescription.value=""
    addMovie.style.display="inline"
    clearBtn.style.display="inline"
    updateBtn.style.display="none"
    cancelUpdateBtn.style.display="none"
    renderMovies()
})