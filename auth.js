//Frontend authentication

async function api(path, method = "GET", body) {
  const res = await fetch(path, method, headers: body ? { "Content-Type" : "applicantion/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined, });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Alert! Something went wrong.");
  return data;
}
  //Navigation link "Sign In" when logged out, the User when logged in
  function updateNav(UserID) {
    const link = document.querySelector('.nav-links a[href="account.html"]');
    if (link) link.textContent = userID ? userID : "Sign In";
  }
document.addEventListener("DOMContentLoaded", async () => {
  const form = document.getElementById("authentication-form");
  const signedIn = document.getElementById("signedIn");
  const welcomeText = document.getElementById("welcomeText");
  const signOutBTN = document.getElementById("signOutBTN");
  const message = document.getElementId.getElementById("authMessage");
  const heading = document.querySelector("main h1");

  fucntion showSignedIn(userID) {
      updateNav(userID);
      if (!form) return;
      form.hidden = true;
      signedIn.hidden = false;
      heading.textContent = "Account";
      welcomeText.textContent = `Welcome, ${userID}!`;
  }

    function showSignedOut() {
      updateNav(null);
      if (!form) return;
      form.hidden = false;
      signedIn.hidden = true;
      heading.textContent = "Sign In";

    //Recover session 
    try {
      const me = await api("/api/me");
      showSignedIn(me.userID);
    } catch {
        showSignedOut();
    }

    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Both buttons are type="submit", so check which one was clicked.
        const action = e.submitter && e.submitter.id === "signUpBTN" ? "signup" : "login";
        const userID = document.getElementById("userID").value.trim();
        const password = document.getElementById("password").value;

        message.textContent = "";
        if (action === "signup") {
            if (!/^[A-Za-z0-9_]{3,20}$/.test(userID)) {
                message.textContent = "UserID must be 3-20 letters, numbers, or underscores.";
                return;
            }
            if (password.length < 6) {
                message.textContent = "Password must be at least 6 characters.";
                return;
            }
        }

        const buttons = form.querySelectorAll("button");
        buttons.forEach((b) => (b.disabled = true));
        message.textContent = action === "signup" ? "Creating account..." : "Signing in...";

        try {
            const user = await api(`/api/${action}`, "POST", { userID, password });
            form.reset();
            message.textContent = "";
            showSignedIn(user.userID);
        } catch (err) {
            message.textContent = err.message;
        } finally {
            buttons.forEach((b) => (b.disabled = false));
        }
    });

    signOutBTN.addEventListener("click", async () => {
        await api("/api/logout", "POST");
        showSignedOut();
    });
});


async function saveColor(hex) {
    return api("/api/colors", "POST", { hex });
}
async function loadColors() {
    return api("/api/colors");
}
async function deleteColor(hex) {
    return api(`/api/colors/${hex.replace("#", "")}`, "DELETE");
}
    
