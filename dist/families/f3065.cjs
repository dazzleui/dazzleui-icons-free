const {createElement}=require("react");
const {LinearMoneyWalletPlus}=require("../icons/LinearMoneyWalletPlus.cjs");
const styles={linear:LinearMoneyWalletPlus};
function WalletPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WalletPlus=WalletPlus;
