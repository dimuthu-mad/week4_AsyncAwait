const flipcoin = () => {
  return new Promise((resolve, reject) => {
    const outcome = Math.random() > 0.5;
    outcome ? resolve("You Win!") : reject("You lose!");
  });
};

const coinFlipResult = async () => {
  try {
    const result = await flipcoin();
    fetchAdvice(5);
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};

coinFlipResult();

const fetchAdvice = async (id) => {
  try {
    const response = await fetch(`https://api.adviceslip.com/advice/${id}`);
    const data = await response.json();
    console.log(data.slip.advice);
  } catch (error) {
    console.log(error);
  }
};

// fetchAdvice(5);
