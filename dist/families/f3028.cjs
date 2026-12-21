const {createElement}=require("react");
const {LinearMoneyCreditCardArrowRightAlt}=require("../icons/LinearMoneyCreditCardArrowRightAlt.cjs");
const styles={linear:LinearMoneyCreditCardArrowRightAlt};
function CreditCardArrowRightAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CreditCardArrowRightAlt=CreditCardArrowRightAlt;
