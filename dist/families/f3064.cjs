const {createElement}=require("react");
const {LinearMoneyWalletMinus}=require("../icons/LinearMoneyWalletMinus.cjs");
const styles={linear:LinearMoneyWalletMinus};
function WalletMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WalletMinus=WalletMinus;
