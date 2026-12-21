const {createElement}=require("react");
const {LinearMoneyMoneyWithdrawal}=require("../icons/LinearMoneyMoneyWithdrawal.cjs");
const styles={linear:LinearMoneyMoneyWithdrawal};
function MoneyWithdrawal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoneyWithdrawal=MoneyWithdrawal;
