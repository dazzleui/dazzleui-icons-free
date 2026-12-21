const {createElement}=require("react");
const {LinearMoneyWalletAlt}=require("../icons/LinearMoneyWalletAlt.cjs");
const styles={linear:LinearMoneyWalletAlt};
function WalletAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WalletAlt=WalletAlt;
