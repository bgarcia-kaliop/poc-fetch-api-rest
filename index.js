const button = document.getElementById("fetchButton");

button.addEventListener("click", fetchData);

async function fetchData() {
  const headers = {
    "Content-Type": "application/json",
    "X-Api-Key":
      "dc96489192c8e3eff177ded78db833fa9daf904aa9e2c0263c7d6f3c881daf49b42f31dc57307420bc3ab5567f04dc4d35ab2aebffb51f30bcf7df15a8a3b111",
    "X-App-Version": "0.7",
  };

  const payload = {
    prompt: "Hello World",
  };

  try {
    const response = await fetch(
      "https://qs2c0w1wql.execute-api.eu-west-1.amazonaws.com/dev/prompt",
      {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      },
    );
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
