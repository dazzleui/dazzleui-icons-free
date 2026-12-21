const {createElement}=require("react");
const {LinearBusinessReceiptAlt3}=require("../icons/LinearBusinessReceiptAlt3.cjs");
const styles={linear:LinearBusinessReceiptAlt3};
function ReceiptAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ReceiptAlt3=ReceiptAlt3;
