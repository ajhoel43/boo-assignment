module.exports = {
  randomValue: (array) => {
		return array[Math.floor(Math.random() * array.length)];
	},
	randomNumber: (min, max) => {
		return Math.round(Math.random() * (max - min) + min);
	}

}