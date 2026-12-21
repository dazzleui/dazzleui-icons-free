const {createElement}=require("react");
const {LinearMoneyMoneyBill}=require("../icons/LinearMoneyMoneyBill.cjs");
const styles={linear:LinearMoneyMoneyBill};
function MoneyBill({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoneyBill=MoneyBill;
