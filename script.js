function addStudent() {
  const name = document.getElementById("name").value;
  const roll = document.getElementById("roll").value;

  const row = `<tr>
    <td>${name}</td>
    <td>${roll}</td>
  </tr>`;

  document.getElementById("tableBody").innerHTML += row;

  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";
}
