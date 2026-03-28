function extractText() {
    return document.body.innerText.slice(0,5000);
}

// function highlightRisks(risks) {
//   const walker = document.createTreeWalker(
//     document.body,
//     NodeFilter.SHOW_TEXT,
//     null,
//     false
//   );

//   let node;
//   while ((node = walker.nextNode())) {

    
//     if (
//       node.parentNode.tagName === "SCRIPT" ||
//       node.parentNode.tagName === "STYLE"
//     ) {
//       continue;
//     }

//     let text = node.nodeValue;

//     risks.forEach(word => {
//       const regex = new RegExp(`\\b(${word})\\b`, "gi");

//       if (regex.test(text)) {
//         const span = document.createElement("span");
//         span.innerHTML = text.replace(
//           regex,
//           `<mark style="background: yellow; color: red;">$1</mark>`
//         );

//         node.parentNode.replaceChild(span, node);
//       }
//     });
//   }
// }

// function highlightWords(words) {
//   let bodyText = document.body.innerHTML;

//   words.forEach(word => {
//     let regex = new RegExp(`(${word})`, "gi");
//     bodyText = bodyText.replace(
//       regex,
//       `<span style="background-color: yellow; color: black;">$1</span>`
//     );
//   });

//   document.body.innerHTML = bodyText;
// }

// chrome.runtime.onMessage.addListener((req, sender, sendResponse) =>{
//     if (req.action === "analyze") {
//         const text = extractText();
//         fetch("http://localhost:5000/analyze", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({ text })
//         })
//         .then(res => res.json())
//         .then(data => {
//             highlightRisks(data.risks);
//             sendResponse(data);
//         });
//         return true;
//     }
// });


function highlightRisks(risks) {
  // modifying the DOM while traversing can break the TreeWalker, 
  
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    null,
    false
  );

  let nodes = [];
  let node;
  
  // storing valid text nodes in an array so that we can modify the DOM after traversal                                                                 
  
  while ((node = walker.nextNode())) {
    const parent = node.parentNode.tagName;
    if (parent !== "SCRIPT" && parent !== "STYLE" && parent !== "NOSCRIPT" && parent !== "TEXTAREA") {
      nodes.push(node);
    }
  }

  // Checking each text node for risk words and replacing them with highlighted versions if found 
  nodes.forEach(textNode => {
    let html = textNode.nodeValue;
    let hasMatch = false;

    // Checking for each risk word
    risks.forEach(word => {
      
      const regex = new RegExp(`\\b(${word})\\b`, "gi");
      if (regex.test(html)) {
        html = html.replace(regex, `<mark style="background: yellow; color: red; font-weight: bold;">$1</mark>`);
        hasMatch = true;
      }
    });

    // replacing the original text node with the new HTML if any risk word was found
    if (hasMatch) {
      const span = document.createElement("span");
      span.innerHTML = html;
      textNode.parentNode.replaceChild(span, textNode);
    }
  });
}

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
    if (req.action === "analyze") {
        const text = extractText();

        // FIX 1: Check karo ki text empty toh nahi hai backend ko bhejney se pehle
        if (!text || text.trim() === "") {
            console.error("Error: No text extracted from the page.");
            sendResponse({ error: "No text found to analyze." });
            return true;
        }

        fetch("http://localhost:5000/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            // Explicitly key-value define kar rahe hain yahan
            body: JSON.stringify({ text: text }) 
        })
        .then(res => {
            // FIX 2: Check karo ki HTTP response success (200 OK) hai ya nahi
            if (!res.ok) {
                throw new Error(`API Error: ${res.status} ${res.statusText}`);
            }
            return res.json();
        })
        .then(data => {
            // FIX 3: Make sure data aur data.risks dono exist karte hain
            if (data && data.risks) {
                highlightRisks(data.risks);
            } else {
                console.warn("API ne risks array return nahi kiya:", data);
            }
            sendResponse(data);
        })
        .catch(err => {
            // FIX 4: Catch block zaruri hai taaki port hang na ho
            console.error("Fetch Request Failed:", err);
            sendResponse({ error: "Backend server issue", details: err.message });
        });

        // Yeh 'return true' bilkul sahi likha tha tumne, asynchronous sendResponse ke liye zaruri hai
        return true; 
    }
});
