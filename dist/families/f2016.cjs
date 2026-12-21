const {createElement}=require("react");
const {LinearBusinessCreditCardScan}=require("../icons/LinearBusinessCreditCardScan.cjs");
const styles={linear:LinearBusinessCreditCardScan};
function CreditCardScan({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CreditCardScan=CreditCardScan;
