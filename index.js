const express = require("express");
const app = express();

app.use(express.json());

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data;

    let oddNumbers = [];
    let evenNumbers = [];
    let alphabets = [];
    let specialChars = [];

    let sum = 0;
    let alphaString = "";

    data.forEach((item) => {
      if (!isNaN(item)) {
        let num = parseInt(item);
        sum += num;

        if (num % 2 === 0) {
          evenNumbers.push(item.toString());
        } else {
          oddNumbers.push(item.toString());
        }
      }

      else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        alphaString += item;
      }

      else {
        specialChars.push(item);
      }
    });
    let reversed = alphaString.split("").reverse();
    let concatString = "";

    reversed.forEach((ch, i) => {
      concatString += i % 2 === 0
        ? ch.toUpperCase()
        : ch.toLowerCase();
    });

    res.json({
      is_success: true,
      user_id: "brinda_27062026", 
      email: "brinda1161.be23@chitkarauniversity.edu.in",
      roll_number: "2311981161",
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialChars,
      sum: sum.toString(),
      concat_string: concatString
    });

  } catch (error) {
    res.status(500).json({
      is_success: false,
      message: error.message
    });
  }
});

app.get("/health", (req, res) => {
  res.json({
    is_success: true,
    message: "API is healthy"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});