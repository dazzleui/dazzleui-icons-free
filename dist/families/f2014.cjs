const {createElement}=require("react");
const {LinearBusinessBullseyeArrow}=require("../icons/LinearBusinessBullseyeArrow.cjs");
const styles={linear:LinearBusinessBullseyeArrow};
function BullseyeArrow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BullseyeArrow=BullseyeArrow;
