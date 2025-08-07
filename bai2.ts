let result: number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
let sum: number = 0;
for (let i = 0; i < result.length; i++) {
    sum = sum + result[i]!;
}
console.log("Tổng điểm trung bình của các sinh viên là: " + sum / result.length);