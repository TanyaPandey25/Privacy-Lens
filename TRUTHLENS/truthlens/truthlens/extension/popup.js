document.addEventListener("DOMContentLoaded", function () {

  const btn = document.getElementById("btn");

  btn.addEventListener("click", () => {

    document.getElementById("summary").innerText = "Analyzing...";
    
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {

      chrome.tabs.sendMessage(
        tabs[0].id,
        { action: "analyze" },
        function (response) {

          if (chrome.runtime.lastError) {
            console.log("ERROR:", chrome.runtime.lastError.message);
            document.getElementById("summary").innerText = "Error: refresh page";
            return;
          }

          if (!response) {
            document.getElementById("summary").innerText = "No response";
            return;
          }

          document.getElementById("summary").innerText = response.summary || "";
          document.getElementById("score").innerText = response.score || "";

          let risksList = document.getElementById("risks");
          risksList.innerHTML = "";
          (response.risks || []).forEach(r => {
            let li = document.createElement("li");
            li.innerText = r;
            risksList.appendChild(li);
          });

          let tipsList = document.getElementById("tips");
          tipsList.innerHTML = "";
          (response.tips || []).forEach(t => {
            let li = document.createElement("li");
            li.innerText = t;
            tipsList.appendChild(li);
          });

        }
      );

    });

  });

});