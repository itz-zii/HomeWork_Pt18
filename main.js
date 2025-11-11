const arr = [1, 2, 3, 4, 5, 6];

const squares = arr.map((num) => num ** 2);
console.log("Bình phương:", squares);

const evenNumbers = arr.filter((num) => num % 2 === 0);
console.log("Số chẵn:", evenNumbers);

const oddSquares = arr.map((num) => num ** 2).filter((num) => num % 2 !== 0);
console.log("Bình phương & lẻ:", oddSquares);

const names = ["   hoang ", "AN", "  f8   ", "Education"];

const cleanedNames = names.map((name) => name.trim().toLowerCase());
console.log("Đã chuẩn hóa:", cleanedNames);

const capitalizedNames = cleanedNames.map(
  (name) => name.charAt(0).toUpperCase() + name.slice(1)
);
console.log("Viết hoa chữ cái đầu:", capitalizedNames);

const nums = [3, 7, 2, 9, 12, 15, 18];

const greaterThan10 = nums.filter((num) => num >= 10);
console.log(">=10:", greaterThan10);

const divisibleBy3 = greaterThan10.filter((num) => num % 3 === 0);
console.log("Chia hết cho 3:", divisibleBy3);

const doubledOdds = nums.map((num) => num * 2).filter((num) => num % 2 !== 0);
console.log("Gấp đôi & lẻ:", doubledOdds);

const words = ["javascript", "php", "css", "html", "python", "java"];

const longWords = words.filter((word) => word.length >= 5);
console.log("Độ dài >=5:", longWords);

const upperWords = words.map((word) => word.toUpperCase());
console.log("Viết hoa:", upperWords);

const reversedWords = words.map((word) => word.split("").reverse().join(""));
console.log("Viết ngược:", reversedWords);

const myArr1 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

const rowSums = myArr1.map((row) => row.reduce((a, b) => a + b, 0));
console.log("Tổng từng hàng:", rowSums);

const colSums = myArr1[0].map((_, colIndex) =>
  myArr1.reduce((sum, row) => sum + row[colIndex], 0)
);
console.log("Tổng từng cột:", colSums);

const rowsGreaterThan10 = myArr1.filter(
  (row) => row.reduce((a, b) => a + b, 0) > 10
);
console.log("Hàng có tổng >10:", rowsGreaterThan10);

const myArr2 = [
  ["hello", "world"],
  ["javascript", "php"],
  ["css", "html"],
];

const upperCaseWords = myArr2.map((row) =>
  row.map((word) => word.toUpperCase())
);
console.log("Viết hoa:", upperCaseWords);

const wordsLongerThan4 = myArr2.flat().filter((word) => word.length > 4);
console.log("Từ dài >4:", wordsLongerThan4);

const flattened = myArr2.flat();
console.log("Mảng 1 chiều:", flattened);

const myArr3 = [
  [2, 4, 6],
  [8, 10, 12],
  [14, 16, 18],
];

const mainDiagonal = myArr3.map((row, i) => row[i]);
console.log("Đường chéo chính:", mainDiagonal);

const secondaryDiagonal = myArr3.map((row, i) => row[row.length - 1 - i]);
console.log("Đường chéo phụ:", secondaryDiagonal);

const mainSum = mainDiagonal.reduce((a, b) => a + b, 0);
const secondarySum = secondaryDiagonal.reduce((a, b) => a + b, 0);
console.log("Tổng chéo chính:", mainSum);
console.log("Tổng chéo phụ:", secondarySum);
const scores = [
  [8, 9, 7],
  [6, 5, 7],
  [10, 9, 8],
];

const averages = scores.map(
  (student) => student.reduce((a, b) => a + b, 0) / student.length
);
console.log("Điểm TB:", averages);

const goodStudents = averages.filter((avg) => avg >= 8);
console.log("HS điểm TB >=8:", goodStudents);

const increasedScores = scores.map((student) =>
  student.map((score) => (score < 10 ? score + 1 : score))
);
console.log("Tăng điểm:", increasedScores);
