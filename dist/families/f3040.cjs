const {createElement}=require("react");
const {LinearMoneyLiraSign}=require("../icons/LinearMoneyLiraSign.cjs");
const styles={linear:LinearMoneyLiraSign};
function LiraSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LiraSign=LiraSign;
