const {createElement}=require("react");
const {LinearMoneyMoneyInsert}=require("../icons/LinearMoneyMoneyInsert.cjs");
const styles={linear:LinearMoneyMoneyInsert};
function MoneyInsert({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoneyInsert=MoneyInsert;
