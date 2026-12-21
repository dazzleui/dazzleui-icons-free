const {createElement}=require("react");
const {LinearMoneyEuroSign}=require("../icons/LinearMoneyEuroSign.cjs");
const styles={linear:LinearMoneyEuroSign};
function EuroSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.EuroSign=EuroSign;
