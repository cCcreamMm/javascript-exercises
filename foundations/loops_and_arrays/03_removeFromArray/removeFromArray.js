const removeFromArray = function(array, ...toRemove) {
    return array.filter(function(item){
        return !toRemove.includes(item)
    })
};

// Do not edit below this line
module.exports = removeFromArray;
