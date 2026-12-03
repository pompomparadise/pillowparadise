type="module">
    import { playhtml } from "https://unpkg.com/playhtml@latest";

    // Each person here has a presence on this element: a value everyone can
    // see, gone when they leave. Yours starts at `defaultPresence`, and
    // `everyone` lists each person (name, color, isMe) with theirs.
    const online = playhtml.register("online", {
      defaultPresence: { color: "#4a6a3e" },
      update: ({ element, everyone }) => {
        element.querySelector(".dots").replaceChildren(
          ...everyone.map((person) => {
            const dot = document.createElement("span");
            dot.className = person.isMe ? "dot me" : "dot";
            dot.style.background = person.presence.color;
            return dot;
          }),
        );
        const people = everyone.length === 1 ? "person" : "people";
        element.querySelector(".count").textContent =
          `${everyone.length} ${people} here`;
      },
    });

    document.getElementById("my-color").addEventListener("input", (event) => {
      online.setMyPresence({ color: event.target.value });
    });

    await playhtml.init({ developmentMode: true });



    onst adjectives = ["Groovy", "Sleepy", "Cheeky", "Zany", "Quiet"];
    const animals = ["Duck", "Cobra", "Whale", "Goat", "Pigeon"];
    const username = `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${
      animals[Math.floor(Math.random() * animals.length)]
    }`;

    const chatLog = document.getElementById("chatLog");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");

    function formatTime(date = new Date()) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    function appendMessage({ sender, text, timestamp }) {
      const isNearBottom =
        chatLog.scrollHeight - chatLog.scrollTop - chatLog.clientHeight < 50;

      const row = document.createElement("div");

      const meta = document.createElement("span");
      meta.className = "chat-meta";
      meta.textContent = `[${timestamp}] `;

      const nameEl = document.createElement("span");
      nameEl.className = "chat-sender";
      nameEl.textContent = `${sender}: `;

      const bodyEl = document.createElement("span");
      bodyEl.textContent = text;

      row.append(meta, nameEl, bodyEl);
      chatLog.appendChild(row);

      if (isNearBottom) {
        chatLog.scrollTop = chatLog.scrollHeight;
      }
    }

    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;

      appendMessage({
        sender: `${username} (you)`,
        text,
        timestamp: formatTime(),
      });

      chatInput.value = "";
    });
