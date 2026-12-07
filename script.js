console.log('Hello world!');

const button = document.getElementById('button');
const table = document.getElementById('table');
const html_count = document.getElementsByClassName('count');

function rollDice() {
  // Reset the HTML data table after every dice roll.
  for (let i = 0; i <= 5; i++) {
    html_count[i].innerHTML = 0;
  }

  // Define important variables.
  const worps_array = [];
  const count = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

  // Generate 8 random dice faces 
  for (let n = 0; n <= 7; n++) {
    const worp = Math.floor(Math.random() * 6) + 1;
    console.log(worp);

    // save them in array.
    worps_array.push(worp);

    // Processing the number of duplicate faces.
    count[worp] = count[worp] + 1;
    html_count[worp - 1].innerHTML = count[worp];
  }

  console.log(worps_array);
  console.table(count);
}
button.addEventListener("click", rollDice);
