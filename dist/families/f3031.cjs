const {createElement}=require("react");
const {LinearMoneyCreditCardPlus}=require("../icons/LinearMoneyCreditCardPlus.cjs");
const styles={linear:LinearMoneyCreditCardPlus};
function CreditCardPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CreditCardPlus=CreditCardPlus;
