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



    
