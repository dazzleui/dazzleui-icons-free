const {createElement}=require("react");
const {LinearMoneyMoneyCheck}=require("../icons/LinearMoneyMoneyCheck.cjs");
const styles={linear:LinearMoneyMoneyCheck};
function MoneyCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoneyCheck=MoneyCheck;
