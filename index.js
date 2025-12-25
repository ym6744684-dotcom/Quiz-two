const navbarToggler=document.querySelector('.navbar-toggler')
const nav = document.querySelector("nav");
const sidebar = document.querySelector('.sidebar');
const btnClose=document.querySelector('.btn-close')
const inputElement=document.querySelector(".search-input")
const contentSection=document.querySelector('.content-section')
const loader = document.querySelector('.loader');

const nameInput=document.querySelector('.input-name')
const emailInput=document.querySelector('.input-email')
const phoneInput=document.querySelector('.input-phone')
const ageInput=document.querySelector('.input-age')
const passwordInput=document.querySelector('.input-password')
const repasswordInput=document.querySelector('#repassword')

//^ Error message elements
const errorName = document.querySelector('.errorName');
const errorEmail = document.querySelector('.errorEmail');
const errortel = document.querySelector('.errortel');
const errorage = document.querySelector('.errorage');
const errorPassword = document.getElementById('passwordHelpBlock');
const errorRepassword = document.getElementById('passwordHelpBlock5');


//^ sidebar button 

navbarToggler.addEventListener('click',function(){
    sidebar.classList.replace('d-none','d-block')
    nav.classList.toggle('open');
    sidebar.classList.toggle('open');
    btnClose.classList.replace('d-none', 'd-block');
    navbarToggler.classList.replace('d-block','d-none')
})

btnClose.addEventListener('click',function(){
    sidebar.classList.replace('d-block','d-none')
    navbarToggler.classList.replace('d-none','d-block')
    btnClose.classList.replace('d-block','d-none')
    nav.classList.remove('open');
    sidebar.classList.remove('open');

})

//^LOADING FUNCTION
function showLoader() {
    loader.classList.remove('d-none');
    contentSection.innerHTML = ''; 
}

function hideLoader() {
    loader.classList.add('d-none');
}

//^ api calling

const API_KEY = 'eba8b9a7199efdcb0ca1f96879b83c44';

async function getApi(endpoint='trending/all/day'){
    showLoader(); 
    try {
        let response = await fetch(`https://api.themoviedb.org/3/${endpoint}?api_key=${API_KEY}`);
        let API = await response.json();
        displayData(API);
    } catch (error) {
        console.error('Error:', error);
        contentSection.innerHTML = `<p class="text-center text-white fs-4">Failed to load 😢</p>`;
    } finally {
        hideLoader();
    }
    // console.log(API)
}
getApi('trending/all/day')


async function searchMovies(query) {
    if (!query.trim()) {
        getApi('trending/all/day'); 
        return;
    }
    showLoader();
    try{
        let URL=await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
        let API=await URL.json();
        displayData(API)
    }catch{
        console.error('Error:', error);
    }finally {
        hideLoader();
    }
    
}
function fetchCategory(endpoint) {
    getApi(endpoint);
}

let inpFun;
inputElement.addEventListener("input",function(){
    clearTimeout(inpFun);
    inpFun= setTimeout( ()=>{
        searchMovies(this.value);
    },800)
})

function displayData(data){
    const {results}=data
    if (!results || results.length === 0) {
        contentSection.innerHTML = `<p class="text-center text-white fs-4">No movies found 😢</p>`;
        return;
    }
    let content='';
    for (let i = 0; i < results.length; i++) {

        //^ constructing API_RESULTS
        const item = results[i];
        const Title= item.title || item.name;
        const image=item.poster_path? `https://image.tmdb.org/t/p/original${item.poster_path}` 
            : 'https://via.placeholder.com/500x750?text=No+Image';;
        const Overview=item.overview
        const Date=item.release_date|| item.first_air_date
        const rate = item.vote_average? item.vote_average.toFixed(1): "N/A";
        console.log(item)

        //^ stars
        const stars=Math.round((rate/10)*5);
        let starsHTml='';
        for (let s=0 ;s<5 ;s++){
            starsHTml+=s<stars ?`<i class="fa-solid fa-star text-warning"></i>`:`<i class="fa-regular fa-star text-muted"></i>`;

        }
        content +=`
                    <div class="image-container position-relative">
                    <img src=${image} alt="img">
                    <div class="layer text-white position-absolute top-0 left-0 w-100 h-100 bg-opacity-50 pt-5 ps-5">
                        <h5 class="text-center mx-5 mb-4">${Title}</h5>
                        <p class='fs-6 overview animate__animated animate__flipInX'>${Overview}</p>
                        <p class='fs-6 Date'> Release data : ${Date}</p>
                        <div class="stars mb-2 ">${starsHTml}</div>
                        <h6 class="rate border rounded-circle fs-6">${rate}</h6>
                    </div>
                    </div>`
    }
    contentSection.innerHTML=`<div class='row row-cols-md-2 row-cols-sm-1 row-cols-lg-3 g-3'>
    ${content}
    </div>`
    addFlipAnimation();

    //^ Get all nav links
const navLinks = document.querySelectorAll('.sidebar .nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {

        if (this.getAttribute('href') === '#content') {
            return;
        }
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        const category = this.textContent.trim().toLowerCase();
        
        switch(category) {
            case 'now playing':
                fetchCategory('movie/now_playing');
                break;
            case 'popular':
                fetchCategory('movie/popular');
                break;
            case 'top rated':
                fetchCategory('movie/top_rated');
                break;
            case 'trending':
                fetchCategory('trending/all/day');
                break;
            case 'upcoming':
                fetchCategory('movie/upcoming');
                break;
            default:
                fetchCategory('trending/all/day');
        }
    });
});

}
// Load default (Now Playing) on page load
fetchCategory('movie/now_playing');



//^ ANIMATION ON HOVER
function addFlipAnimation() {
    const imageContainers = document.querySelectorAll('.image-container');
    
    imageContainers.forEach(container => {
        const overview = container.querySelector('.overview');
        
        container.addEventListener('mouseenter', function() {
            // Add animation classes
            overview.classList.add('animate__animated', 'animate__flipInX');
        });
        
        container.addEventListener('mouseleave', function() {
            // Remove animation classes
            overview.classList.remove('animate__animated', 'animate__flipInX');
        });
    });
}



//^ regex contact 

var regexPatterns = {
    nameRegex:/^[A-Z][a-z]{2,}(?:\s[A-Z][a-z]{2,})*$/,
    emailRegex:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phoneRegex:/^01[0-9]{9}$/,
    ageRegex: /^(1[6-9]|[2-9][0-9])$/,
    passwordRegex:/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
}

function regex(pattern,inputField){
    if(pattern.test(inputField.value)){
        inputField.classList.add("is-valid");
        inputField.classList.remove("is-invalid");
        inputField.nextElementSibling.classList.replace("d-block","d-none");
        return true;
    }
    else{
        inputField.classList.add("is-invalid");
        inputField.classList.remove("is-valid");
        inputField.nextElementSibling.classList.replace("d-none","d-block");
        return false;
    }
}

//& Get stored data from localStorage
    var inputArray=JSON.parse(localStorage.getItem("inputArray")) || [];

    document.addEventListener("input",function(e){
    if(e.target === nameInput){
        regex(regexPatterns.nameRegex,nameInput);
    }
    else if(e.target === emailInput){
        regex(regexPatterns.emailRegex,emailInput);
    }   
    else if(e.target === passwordInput){
        regex(regexPatterns.passwordRegex,passwordInput);
    }else if(e.target === phoneInput){
        regex(regexPatterns.phoneRegex,phoneInput);
    }
    else if(e.target === ageInput){
        regex(regexPatterns.ageRegex,ageInput);
    }
})

repasswordInput.addEventListener("input", () => {
    const password = passwordInput.value.trim();
    const rePassword = repasswordInput.value.trim();

    if (rePassword) {
        if (rePassword === password) {
            repasswordInput.classList.add("is-valid");
            repasswordInput.classList.remove("is-invalid");
            errorRepassword.classList.add("d-none");
        } else {
            repasswordInput.classList.add("is-invalid");
            repasswordInput.classList.remove("is-valid");
            errorRepassword.classList.remove("d-none");
        }
    } else {
        repasswordInput.classList.remove("is-valid", "is-invalid");
        errorRepassword.classList.add("d-none");
    }
});

//* Submit button handler
document.querySelector('.btn-outline-light').addEventListener('click', input);

function localStorageFunction() {
    localStorage.setItem("inputArray", JSON.stringify(inputArray));
}

function input(){
    if(regex(regexPatterns.nameRegex,nameInput)
    & regex(regexPatterns.emailRegex,emailInput)
    & regex(regexPatterns.passwordRegex,passwordInput)
    & regex(regexPatterns.ageRegex,ageInput)
    & regex(regexPatterns.phoneRegex,phoneInput)
    &passwordInput.value === repasswordInput.value && repasswordInput.value !== ''){
    
        var inputs={
            name:nameInput.value,
            email:emailInput.value,
            phone:phoneInput.value,
            age:ageInput.value,
            password:passwordInput.value,
            rePassword:repasswordInput.value,
    }

    //^ push to array
    inputArray.push(inputs);
    
    //^ store in local storage
    localStorageFunction();
    
    //^ reset form
    resetSignup();
}}


    function resetSignup(){
    emailInput.value = "";
    passwordInput.value = "";
    nameInput.value = "";
    ageInput.value = "";
    phoneInput.value="";
    passwordInput.value = "";
    repasswordInput.value = "";

    [nameInput, emailInput, passwordInput,ageInput,phoneInput,repasswordInput].forEach(function(input){
        input.classList.remove("is-valid", "is-invalid");
    });
    
    [errorName, errorEmail, errortel, errorage, errorPassword, errorRepassword].forEach(function(error){
        error.classList.replace("d-block","d-none");
        error.classList.add("d-none"); 
    });

}
