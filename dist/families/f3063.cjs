const {createElement}=require("react");
const {LinearMoneyWalletArrowRight}=require("../icons/LinearMoneyWalletArrowRight.cjs");
const styles={linear:LinearMoneyWalletArrowRight};
function WalletArrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WalletArrowRight=WalletArrowRight;
