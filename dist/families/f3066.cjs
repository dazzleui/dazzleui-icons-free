const {createElement}=require("react");
const {LinearMoneyWallet}=require("../icons/LinearMoneyWallet.cjs");
const styles={linear:LinearMoneyWallet};
function Wallet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Wallet=Wallet;
