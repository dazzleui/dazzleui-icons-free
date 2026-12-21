const {createElement}=require("react");
const {LinearMoneyCreditCardMinus}=require("../icons/LinearMoneyCreditCardMinus.cjs");
const styles={linear:LinearMoneyCreditCardMinus};
function CreditCardMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CreditCardMinus=CreditCardMinus;
