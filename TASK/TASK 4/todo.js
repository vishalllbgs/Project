    function addTask() {
      const input = document.getElementById("taskInput");
      const task = input.value.trim();
      if (task === "") return;

      const li = document.createElement("li");
      li.innerHTML = `${task}
        <span>
          <button onclick="markDone(this)">✔</button>
          <button onclick="removeTask(this)">✖</button>
        </span>`;
      document.getElementById("taskList").appendChild(li);
      input.value = "";
    }

    function markDone(btn) {
      btn.parentElement.parentElement.classList.toggle("done");
    }

    function removeTask(btn) {
      btn.parentElement.parentElement.remove();
    }