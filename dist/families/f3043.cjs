const {createElement}=require("react");
const {LinearMoneyMoneyCheckDollarPen}=require("../icons/LinearMoneyMoneyCheckDollarPen.cjs");
const styles={linear:LinearMoneyMoneyCheckDollarPen};
function MoneyCheckDollarPen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoneyCheckDollarPen=MoneyCheckDollarPen;
