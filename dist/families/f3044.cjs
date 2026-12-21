const {createElement}=require("react");
const {LinearMoneyMoneyCheckDollar}=require("../icons/LinearMoneyMoneyCheckDollar.cjs");
const styles={linear:LinearMoneyMoneyCheckDollar};
function MoneyCheckDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoneyCheckDollar=MoneyCheckDollar;
