const {createElement}=require("react");
const {LinearMoneyMoneyBillStack}=require("../icons/LinearMoneyMoneyBillStack.cjs");
const styles={linear:LinearMoneyMoneyBillStack};
function MoneyBillStack({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoneyBillStack=MoneyBillStack;
