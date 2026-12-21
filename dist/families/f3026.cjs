const {createElement}=require("react");
const {LinearMoneyCreditCardAlt1}=require("../icons/LinearMoneyCreditCardAlt1.cjs");
const styles={linear:LinearMoneyCreditCardAlt1};
function CreditCardAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CreditCardAlt1=CreditCardAlt1;
