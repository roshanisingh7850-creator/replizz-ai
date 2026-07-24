(function () {
    const onLoad = function () {
        const scriptTag = document.querySelector('script[data-agent-id]');
        const agentId = scriptTag?.getAttribute("data-agent-id");

        if (!agentId) return;

        let iframe = document.querySelector(`iframe[data-agent-id="${agentId}"]`);
        if (!iframe) {
            iframe = document.createElement("iframe");
            iframe.src = `https://replizz-ai.vercel.app/agent/${agentId}`;
            iframe.setAttribute("data-agent-id", agentId);
            iframe.style.position = "fixed";
            iframe.style.bottom = "0px";
            iframe.style.right = "0px";
            iframe.style.width = "80px";
            iframe.style.height = "80px";
            iframe.style.border = "none";
            iframe.style.zIndex = "9999";
            iframe.style.transition = "all 0.3s ease";
            document.body.appendChild(iframe);
        }

        window.addEventListener("message", (event) => {
            if (!event.data || !event.data.type) return;

            if (event.data.type === "openChat") {
                iframe.style.width = "350px";
                iframe.style.height = "500px";
            }

            if (event.data.type === "closeChat") {
                iframe.style.width = "80px";
                iframe.style.height = "80px";
            }
        });
    };

    if (document.readyState === "complete") {
        onLoad();
    } else {
        window.addEventListener("load", onLoad);
    }
})();
