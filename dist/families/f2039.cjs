const {createElement}=require("react");
const {LinearBusinessReceiptAlt1}=require("../icons/LinearBusinessReceiptAlt1.cjs");
const styles={linear:LinearBusinessReceiptAlt1};
function ReceiptAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ReceiptAlt1=ReceiptAlt1;
