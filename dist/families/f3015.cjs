const {createElement}=require("react");
const {LinearMoneyCircleDollarToSlot}=require("../icons/LinearMoneyCircleDollarToSlot.cjs");
const styles={linear:LinearMoneyCircleDollarToSlot};
function CircleDollarToSlot({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleDollarToSlot=CircleDollarToSlot;
