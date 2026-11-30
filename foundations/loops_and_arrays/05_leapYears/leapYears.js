const leapYears = function(year) {
    const leapYearDivisibleByFour = year % 4 === 0;
    const leapYearDivisibleByHundred = year % 100 === 0;
    const leapYearDivisibleByFourHundred = year % 400 === 0;

    if (leapYearDivisibleByFour && (!leapYearDivisibleByHundred || leapYearDivisibleByFourHundred)
    ){
        return true;
    } else {
        return false;
    }

};

// Do not edit below this line
module.exports = leapYears;
