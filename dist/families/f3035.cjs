const {createElement}=require("react");
const {LinearMoneyDollarSign}=require("../icons/LinearMoneyDollarSign.cjs");
const styles={linear:LinearMoneyDollarSign};
function DollarSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DollarSign=DollarSign;
