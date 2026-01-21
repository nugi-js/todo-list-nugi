function addTask() {
  var task = document.getElementById("task").value;

  if (task === "") {
    alert("Input masih kosong 😅");
    return;
  }

  var li = document.createElement("li");
  li.innerText = task;

  document.getElementById("list").appendChild(li);
  document.getElementById("task").value = "";
}