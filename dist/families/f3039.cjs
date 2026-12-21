const {createElement}=require("react");
const {LinearMoneyGold}=require("../icons/LinearMoneyGold.cjs");
const styles={linear:LinearMoneyGold};
function Gold({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Gold=Gold;
