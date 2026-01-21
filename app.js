const endpoint = "http://localhost:3000";
let movies = [];
const searchInput = document.getElementById("searchInput");

const getAllMovies =()=>{
    axios.get(endpoint +"/movies").then((res)=>{
        if(res.status === 200 && res.statusText === "OK"){
            movies = res.data;
            showAllMovies(movies);
        }
    }).catch((err)=>{
        getToast(err.message, "error")
    })
}

const getToast =(message, type = "success")=>{
    Toastify({
  text: message,
  duration: 3000,
  destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: type === "success" ? "green" : "red",
  },
  onClick: function(){} // Callback after click
}).showToast();
}

const showAllMovies = (movies)=>{
    const moviesContainer = document.getElementById("moviesContaier");
    moviesContainer.innerHTML="";
    movies.forEach((movie)=>{
        moviesContainer.innerHTML +=`
        <div class="movie">
            <h1>${movie.title}</h1>
            <p>${movie.genre}</p>
            <button>Edit</button>
            <button onClick = "deleteMovie('${movie.id}')">Delete</button>
        </div>
        `
    })

}
const deleteMovie = (id)=>{
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    axios.delete(endpoint + `/movies/${id}`).then((res)=>{
        if(res.status === 200 && res.statusText === "OK"){
            getToast("Movie deleted successfully");
            getAllMovies();
        }
    }).catch((err)=>{
        getToast(err.message, "error")
    })
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});

searchInput.oninput=(e)=>{
    const filteredData = movies.filter((m)=>{
        m.title.toLowerCase().includes(e.target.value.toLowerCase()) || 
        m.genre.toLowerCase().includes(e.target.value.toLowerCase())
    })
    showAllMovies(filteredData);
}
}
getAllMovies();