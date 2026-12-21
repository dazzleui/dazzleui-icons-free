const {createElement}=require("react");
const {LinearBusinessReceiptAlt}=require("../icons/LinearBusinessReceiptAlt.cjs");
const styles={linear:LinearBusinessReceiptAlt};
function ReceiptAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ReceiptAlt=ReceiptAlt;
