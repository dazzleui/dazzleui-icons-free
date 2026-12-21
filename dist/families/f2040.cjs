const {createElement}=require("react");
const {LinearBusinessReceiptAlt2}=require("../icons/LinearBusinessReceiptAlt2.cjs");
const styles={linear:LinearBusinessReceiptAlt2};
function ReceiptAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ReceiptAlt2=ReceiptAlt2;
