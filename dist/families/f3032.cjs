const {createElement}=require("react");
const {LinearMoneyCreditCard}=require("../icons/LinearMoneyCreditCard.cjs");
const styles={linear:LinearMoneyCreditCard};
function CreditCard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CreditCard=CreditCard;
