const {createElement}=require("react");
const {LinearMoneyCreditCardAlt}=require("../icons/LinearMoneyCreditCardAlt.cjs");
const styles={linear:LinearMoneyCreditCardAlt};
function CreditCardAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CreditCardAlt=CreditCardAlt;
