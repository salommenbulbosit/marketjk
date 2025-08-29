const mainCard = document.querySelector('.mainCard')

const input = document.getElementById('input')





//https://jsonplaceholder.typicode.com/users

// fetch bu malumotlarni olish uchun qo'nnalinadi

// const fetchApi = async () => {
//     try {
//         const users = await fetch('')
//         users(Response)
//         console.log("users:", users )
//     } catch (error) {
//         console.log("error fetching", error)
//     }
// }


// const bosit = users.forEach((data) => {
//     console.log("data:", data)
// })



fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())
.then(data => {
renderList(data)
console.log(data)

input.addEventListener('input', (e) => {
    mainCard.innerHTML = ''
    console.log(e.target.value);
    let qwerty = e.target.value.toLowerCase();

    const filtred = data.filter(data => 
        data.name.toLowerCase().includes(qwerty)
    );

    console.log(filtred);

    renderList(filtred)
});
}
)



function renderList(item) {

  item.forEach(product => {

    const div = document.createElement('div')
    div.classList.add('card')
    div.innerHTML =
    `
 <div class="card bg-base-content w-96 shadow-sm">
  <figure class="px-10 pt-10">
    <img
      src="image.png"
      alt="Shoes"
      class="rounded-xl" />
  </figure>
  <div class="card-body items-center text-center text-base-100">
    <h2 class="card-title">${product.name}</h2>
    <p>${product.email}</p>
    <p>${product.address.zipcode}</p>
    <p>${product.address.street}, ${product.address.city}</p>
    <div class="card-actions">
    </div>
  </div>
</div>
    `
    mainCard.append(div)
  });
}




const themeToggle = document.querySelector(".swap input");

themeToggle.addEventListener("change", () => {
  if (themeToggle.checked) {
  
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    
    document.documentElement.setAttribute("data-theme", "dark");
  }
});