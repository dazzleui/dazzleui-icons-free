const {createElement}=require("react");
const {LinearMoneyCirclePercentage}=require("../icons/LinearMoneyCirclePercentage.cjs");
const styles={linear:LinearMoneyCirclePercentage};
function CirclePercentage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CirclePercentage=CirclePercentage;
