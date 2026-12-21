const {createElement}=require("react");
const {LinearMoneyCreditCardArrowRight}=require("../icons/LinearMoneyCreditCardArrowRight.cjs");
const styles={linear:LinearMoneyCreditCardArrowRight};
function CreditCardArrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CreditCardArrowRight=CreditCardArrowRight;
